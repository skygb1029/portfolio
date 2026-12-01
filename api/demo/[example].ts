import type { VercelRequest, VercelResponse } from '@vercel/node'
import { handleCustomerService } from '../../lib/demo/customerServiceHandler.js'
import { handleInterviewSsr } from '../../lib/demo/interviewSsr.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const pathname = (req.url ?? '').split('?')[0]?.replace(/\/$/, '')
  if (pathname === '/api/demo/interview-ssr') return handleInterviewSsr(req, res)
  if (pathname === '/api/demo/customer-service') return handleCustomerService(req, res)
  return res.status(404).json({ error: 'Demo not found' })
}
