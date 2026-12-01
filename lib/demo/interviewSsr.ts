import type { VercelRequest, VercelResponse } from '@vercel/node'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'

function readCoffee() {
  return { name: '冰拿鐵', price: 120 }
}

function readPackaging() {
  return 10
}

export async function interviewSsrResponse(mode: unknown) {
  if (mode === 'client') return { data: readCoffee() }
  if (mode !== 'shared' && mode !== 'composed' && mode !== 'raw') return null

  const coffee = readCoffee()
  const item = mode === 'composed'
    ? { name: coffee.name + '（含提袋）', price: coffee.price + readPackaging() }
    : coffee
  const html = await renderToString(h('article', [
    h('h3', item.name),
    h('p', '小計 NT$' + item.price),
    h('button', { type: 'button' }, '加一杯'),
  ]))
  return { html, payload: mode === 'raw' ? null : item, serverReads: mode === 'composed' ? 2 : 1 }
}

export async function handleInterviewSsr(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const demo = await interviewSsrResponse(req.query.mode)
  return demo ? res.status(200).json(demo) : res.status(400).json({ error: 'Unknown scenario' })
}
