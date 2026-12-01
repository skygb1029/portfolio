import type { VercelRequest, VercelResponse } from '@vercel/node'
import { analyzeCustomerMessage } from './customerService.js'
import { readJsonBody, sendNodeJson } from '../http.js'
import { getSupabaseAdmin } from '../supabase/server.js'

export async function handleCustomerService(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  if (req.method !== 'POST') {
    sendNodeJson(res, { error: 'Method not allowed' }, 405)
    return
  }

  const body = (req.body ?? await readJsonBody<unknown>(req).catch(() => null)) as { input?: unknown } | null
  const input = body?.input
  if (typeof input !== 'string' || !input.trim()) {
    sendNodeJson(res, { error: '請提供 input' }, 400)
    return
  }

  const result = analyzeCustomerMessage(input)
  const sb = getSupabaseAdmin()
  if (sb) {
    await sb.from('analytics_events').insert({
      event: 'demo_customer_service',
      product: 'sales-assistant',
      source: 'demo',
      meta: { intent: result.intent },
    })
  }

  sendNodeJson(res, {
    reply: result.reply,
    intent: result.intent,
    suggestedActions: result.suggestedActions,
    confidence: result.confidence,
    input: result.input,
  })
}
