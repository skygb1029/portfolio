import { createHash, timingSafeEqual } from 'node:crypto'
import { lessons } from '../src/features/learn/catalog.js'
import {
  emptyLearningCounts, learningEvents, learningEventPrefix, learningPeriods, practiceFailures,
  type LearningEvent, type LearningPeriod, type LearningReport, type LearningSignal, type PracticeFailure,
} from '../src/features/learn/learningStats.js'

const lessonIds = new Set(lessons.map(lesson => lesson.id))
const visitPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
const dayMs = 86_400_000
export const learningEventNames = learningEvents.map(event => learningEventPrefix + event)

export type LearningRow = {
  id: string
  event: string
  product: string
  source: PracticeFailure | null
  created_at: string
}

export interface LearningStore {
  find(id: string): Promise<LearningRow | null>
  insert(row: LearningRow): Promise<void>
  list(from: string, through: string): AsyncIterable<LearningRow>
}

export function parseLearningSignal(input: unknown): LearningSignal | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const { lesson, visit, event, reason } = input as Record<string, unknown>
  if (typeof lesson !== 'string' || !lessonIds.has(lesson)) return null
  if (typeof visit !== 'string' || !visitPattern.test(visit)) return null
  if (typeof event !== 'string' || !learningEvents.includes(event as LearningEvent)) return null
  const keys = Object.keys(input)
  if (event === 'practice_failed') {
    if (keys.length !== 4 || !practiceFailures.includes(reason as PracticeFailure)) return null
    return { lesson, visit, event, reason: reason as PracticeFailure }
  }
  if (keys.length !== 3 || keys.includes('reason')) return null
  return { lesson, visit, event: event as Exclude<LearningEvent, 'practice_failed'> }
}

function eventId(signal: LearningSignal, event: LearningEvent) {
  const hash = createHash('sha256').update([learningEventPrefix, signal.lesson, signal.visit, event].join('|')).digest('hex')
  return [hash.slice(0, 8), hash.slice(8, 12), hash.slice(12, 16), hash.slice(16, 20), hash.slice(20, 32)].join('-')
}

export async function recordLearningSignal(store: LearningStore, signal: LearningSignal, now = new Date()) {
  let startedAt = now.toISOString()
  if (signal.event !== 'opened') {
    const opened = await store.find(eventId(signal, 'opened'))
    if (!opened || now.getTime() - Date.parse(opened.created_at) > dayMs) return false
    if (signal.event === 'practice_failed' && !await store.find(eventId(signal, 'practice_started'))) return false
    startedAt = opened.created_at
  }
  await store.insert({
    id: eventId(signal, signal.event),
    event: learningEventPrefix + signal.event,
    product: signal.lesson,
    source: signal.event === 'practice_failed' ? signal.reason : null,
    created_at: startedAt,
  })
  return true
}

export function parseLearningPeriod(input: string | null): LearningPeriod | undefined {
  return learningPeriods.find(days => String(days) === (input ?? '28'))
}

export async function getLearningReport(store: LearningStore, days: LearningPeriod, now = new Date()): Promise<LearningReport> {
  const from = new Date(now.getTime() - days * dayMs).toISOString()
  const through = now.toISOString()
  const byLesson: LearningReport['lessons'] = {}
  for await (const row of store.list(from, through)) {
    if (!lessonIds.has(row.product) || !row.event.startsWith(learningEventPrefix)) continue
    const event = learningEvents.find(key => row.event === learningEventPrefix + key)
    if (!event) continue
    const counts = byLesson[row.product] ??= emptyLearningCounts()
    counts[event]++
    if (event === 'practice_failed' && row.source && practiceFailures.includes(row.source)) counts.reasons[row.source]++
  }
  return { days, from, through, lessons: byLesson }
}

export async function canReadLearningReport(authorization: string | undefined, fetchPermission = fetch) {
  if (!authorization?.startsWith('Bearer ')) return false
  const token = authorization.slice(7)
  if (!token || token.length > 4096) return false

  const adminSecret = process.env.LEARNING_ANALYTICS_ADMIN_SECRET
  if (adminSecret) {
    const candidate = Buffer.from(token)
    const expected = Buffer.from(adminSecret)
    if (candidate.length === expected.length && timingSafeEqual(candidate, expected)) return true
  }
  // The OAuth client sends Google access tokens only. Never forward other server secrets.
  if (!/^ya29\.[A-Za-z0-9._~-]+$/.test(token)) return false
  const property = process.env.VITE_GA_REPORTS_PROPERTY_ID || '320722386'
  if (!/^\d+$/.test(property)) return false
  const result = await fetchPermission(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:runReport`, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ metrics: [{ name: 'eventCount' }], dateRanges: [{ startDate: 'today', endDate: 'today' }], limit: '1' }),
    signal: AbortSignal.timeout(5000),
    redirect: 'error',
    cache: 'no-store',
  }).catch(() => null)
  return result?.ok === true
}
