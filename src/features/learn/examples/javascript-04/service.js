const items = ['工作桌燈', '陶瓷咖啡杯', '棉麻工具袋']

export function simulatedFetch(query, { fail = false, signal } = {}) {
  const delay = query === '杯' ? 800 : 120
  return new Promise((resolve, reject) => {
    function cancel() {
      clearTimeout(timer)
      reject(new DOMException('請求已取消', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', cancel)
      const selected = items.filter(item => item.includes(query))
      resolve(fail ? new Response(null, { status: 503 }) : Response.json(selected))
    }, delay)
    if (signal?.aborted) cancel()
    else signal?.addEventListener('abort', cancel, { once: true })
  })
}
