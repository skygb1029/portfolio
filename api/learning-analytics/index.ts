import type { VercelRequest, VercelResponse } from '@vercel/node'
import { readJsonBody } from '../../lib/http.js'
import {
  canReadLearningReport, getLearningReport, learningEventNames, parseLearningPeriod, parseLearningSignal,
  recordLearningSignal, type LearningRow, type LearningStore,
} from '../../lib/learningAnalytics.js'
import { getSupabaseAdmin } from '../../lib/supabase/server.js'

const columns = 'id,event,product,source,created_at'

function productionStore(): LearningStore | null {
  const db = getSupabaseAdmin()
  if (!db) return null
  return {
    async find(id) {
      const { data, error } = await db.from('analytics_events').select(columns).eq('id', id).maybeSingle<LearningRow>()
      if (error) throw error
      return data
    },
    async insert(row) {
      const { error } = await db.from('analytics_events').upsert(row, { onConflict: 'id', ignoreDuplicates: true })
      if (error) throw error
    },
    async *list(from, through) {
      const batchSize = 500
      let cursor = ''
      while (true) {
        let query = db.from('analytics_events').select(columns).in('event', learningEventNames)
          .gte('created_at', from).lte('created_at', through).order('id').limit(batchSize)
        if (cursor) query = query.gt('id', cursor)
        const { data, error } = await query.returns<LearningRow[]>()
        if (error) throw error
        yield* data
        if (data.length < batchSize) return
        cursor = data[data.length - 1]!.id
      }
    },
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  function respond(status: number, data?: object) {
    res.statusCode = status
    res.setHeader('Cache-Control', 'no-store')
    if (data) res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(data ? JSON.stringify(data) : undefined)
  }

  try {
    if (req.method === 'POST') {
      if (req.headers['sec-fetch-site'] === 'cross-site' || req.headers['sec-fetch-site'] === 'same-site') {
        return respond(403, { error: 'Same-origin requests only' })
      }
      const type = req.headers['content-type']?.split(';')[0]?.trim().toLowerCase()
      if (type !== 'application/json') return respond(415, { error: 'JSON required' })
      if (Number(req.headers['content-length']) > 512) return respond(413, { error: 'Payload too large' })
      const input: unknown = req.body ?? await readJsonBody(req).catch(() => null)
      const signal = parseLearningSignal(input)
      if (!signal) return respond(400, { error: 'Invalid learning event' })
      const store = productionStore()
      if (!store) return respond(503, { error: 'Learning storage not configured' })
      if (!await recordLearningSignal(store, signal)) return respond(409, { error: 'Learning visit is unavailable' })
      return respond(204)
    }
    if (req.method === 'GET') {
      if (!await canReadLearningReport(req.headers.authorization)) return respond(401, { error: 'Unauthorized' })
      const days = parseLearningPeriod(new URL(req.url ?? '/', 'http://localhost').searchParams.get('days'))
      if (!days) return respond(400, { error: 'Invalid report period' })
      const store = productionStore()
      if (!store) return respond(503, { error: 'Learning storage not configured' })
      return respond(200, await getLearningReport(store, days))
    }
    res.setHeader('Allow', 'GET, POST')
    return respond(405, { error: 'Method not allowed' })
  } catch {
    return respond(503, { error: 'Learning storage unavailable' })
  }
}
