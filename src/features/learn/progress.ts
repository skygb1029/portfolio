import { useEventListener } from '@vueuse/core'
import { ref } from 'vue'
import { findLesson } from './catalog'

const key = 'jrjim-learn-progress-v1'
type LessonStatus = { startedAt: string; completedAt?: string }
interface Progress {
  lastLessonId?: string
  entries: Record<string, LessonStatus>
}

const state = ref<Progress>({ entries: {} })
const unavailable = ref(false)
let initialized = false

function read(): Progress | undefined {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return { entries: {} }
    let value
    try { value = JSON.parse(raw) } catch { return { entries: {} } }
    const entries: Progress['entries'] = {}
    for (const [id, item] of Object.entries(value?.entries || {})) {
      const entry = item as Partial<LessonStatus> | null
      if (!findLesson(id) || typeof entry?.startedAt !== 'string') continue
      entries[id] = { startedAt: entry.startedAt }
      if (typeof entry.completedAt === 'string') entries[id].completedAt = entry.completedAt
    }
    const lastLessonId = typeof value?.lastLessonId === 'string' && findLesson(value.lastLessonId)
      ? value.lastLessonId : undefined
    return { lastLessonId, entries }
  } catch {
    unavailable.value = true
    return undefined
  }
}

function update(id: string, complete: boolean) {
  if (!findLesson(id)) return
  const latest = unavailable.value ? state.value : read() || state.value
  const now = new Date().toISOString()
  const entry = { ...latest.entries[id], startedAt: latest.entries[id]?.startedAt || now }
  if (complete) entry.completedAt = entry.completedAt || now
  state.value = { entries: { ...latest.entries, [id]: entry }, lastLessonId: id }
  try {
    localStorage.setItem(key, JSON.stringify(state.value))
    unavailable.value = false
  } catch {
    unavailable.value = true
  }
}

export function useLearnProgress() {
  if (!initialized) {
    initialized = true
    state.value = read() || state.value
  }
  useEventListener(window, 'storage', event => {
    if (event.key === key || event.key === null) state.value = read() || state.value
  })
  return {
    progress: state,
    storageUnavailable: unavailable,
    visit: (id: string) => update(id, false),
    complete: (id: string) => update(id, true),
  }
}
