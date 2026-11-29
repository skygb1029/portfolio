const items = ['工作桌燈', '陶瓷咖啡杯', '棉麻工具袋']
let failureArmed = false

export function armFailure() {
  failureArmed = true
}

export function requestProducts(query, signal) {
  const fail = failureArmed
  failureArmed = false
  return new Promise((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer)
      reject(new DOMException('查詢已取消', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', cancel)
      if (fail) reject(Error('模擬服務無法使用'))
      else resolve(items.filter(item => item.includes(query)))
    }, query === '杯' ? 800 : 180)
    if (signal?.aborted) cancel()
    else signal?.addEventListener('abort', cancel, { once: true })
  })
}
