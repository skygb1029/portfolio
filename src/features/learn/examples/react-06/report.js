export function validateReport(payload) {
  if (!payload || typeof payload.label !== 'string' || !payload.label.trim()
    || typeof payload.total !== 'number' || !Number.isFinite(payload.total) || payload.total < 0) {
    return { kind: 'error', message: '報表資料格式不正確' }
  }
  return { kind: 'success', value: payload }
}
