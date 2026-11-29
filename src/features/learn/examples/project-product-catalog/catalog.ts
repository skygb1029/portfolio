export const categories = ['all', 'desk', 'home', 'travel'] as const
export type Category = typeof categories[number]
export type Product = { id: string; name: string; category: Exclude<Category, 'all'>; price: number; description: string }
export type Query = { q: string; category: Category }
export type CatalogRoute = { query: Query; productId?: string }
export type State =
  | { kind: 'loading' }
  | { kind: 'success'; products: Product[] }
  | { kind: 'empty' }
  | { kind: 'error'; message: string }

export const products: Product[] = [
  { id: 'desk-lamp', name: '工作桌燈', category: 'desk', price: 980, description: '金屬燈罩搭配三段亮度，適合夜間工作的桌面。' },
  { id: 'ceramic-cup', name: '陶瓷咖啡杯', category: 'home', price: 320, description: '240 ml 白釉陶杯，杯緣圓滑，適合日常咖啡。' },
  { id: 'tool-bag', name: '棉麻工具袋', category: 'travel', price: 460, description: '可捲收的棉麻袋，內部有四個收納口袋。' },
  { id: 'wire-tray', name: '桌面收線盤', category: 'desk', price: 520, description: '讓延長線和充電線遠離桌面，附固定帶。' },
  { id: 'tea-tray', name: '山毛櫸茶盤', category: 'home', price: 680, description: '有防滑結構的木製茶盤，可放兩只茶杯。' },
  { id: 'trip-notebook', name: '旅行筆記本', category: 'travel', price: 260, description: 'A6 尺寸，內頁適合書寫路線與每日行程。' },
]

export const categoryLabels: Record<Category, string> = { all: '全部', desk: '桌面', home: '生活', travel: '外出' }

export function readRoute(hash: string): CatalogRoute {
  const [path, search] = hash.slice(1).split('?')
  const params = new URLSearchParams(search)
  const category = categories.find(value => value === params.get('category')) ?? 'all'
  const productId = /^\/products\/([a-z0-9-]+)$/.exec(path ?? '')?.[1]
  return { productId, query: { q: (params.get('q') ?? '').trim().slice(0, 80), category } }
}

export function routeHref(query: Query, productId?: string): string {
  const params = new URLSearchParams()
  if (query.q.trim()) params.set('q', query.q.trim().slice(0, 80))
  if (query.category !== 'all') params.set('category', query.category)
  return '#'+ (productId ? '/products/' + productId : '/') + (params.size ? '?' + params : '')
}

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return typeof item.id === 'string' && /^[a-z0-9-]+$/.test(item.id)
    && typeof item.name === 'string' && item.name.trim().length > 0
    && categories.some(category => category !== 'all' && category === item.category)
    && typeof item.price === 'number' && Number.isFinite(item.price) && item.price >= 0
    && typeof item.description === 'string' && item.description.trim().length > 0
}

export function parseProducts(payload: unknown): Product[] {
  if (typeof payload !== 'object' || payload === null || !('products' in payload)
    || !Array.isArray(payload.products) || !payload.products.every(isProduct)
    || new Set(payload.products.map(item => item.id)).size !== payload.products.length) {
    throw Error('商品資料格式錯誤')
  }
  return payload.products
}

export type RequestOptions = { signal: AbortSignal; fail?: boolean; ignoreAbort?: boolean }
type Read = (query: Query, options: RequestOptions) => Promise<Response>

export const readProducts: Read = (query, { signal, fail, ignoreAbort }) => {
  const term = query.q.toLocaleLowerCase()
  const delay = term === '杯' ? 850 : 220
  return new Promise((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer)
      reject(new DOMException('請求已取消', 'AbortError'))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', cancel)
      const matching = products.filter(item =>
        (query.category === 'all' || item.category === query.category) &&
        (item.name + ' ' + item.description).toLocaleLowerCase().includes(term),
      )
      resolve(fail ? new Response(null, { status: 503 }) : Response.json({ products: matching }))
    }, delay)
    if (ignoreAbort) return
    if (signal.aborted) cancel()
    else signal.addEventListener('abort', cancel, { once: true })
  })
}

export function createProductLoader(read: Read, publish: (state: State) => void) {
  let version = 0
  let controller: AbortController | undefined

  function stop() {
    version++
    controller?.abort()
  }

  async function run(query: Query, options: Pick<RequestOptions, 'fail' | 'ignoreAbort'> = {}) {
    stop()
    const current = version
    controller = new AbortController()
    const { signal } = controller
    publish({ kind: 'loading' })
    try {
      const response = await read(query, { ...options, signal })
      if (!response.ok) throw Error('服務回應 HTTP ' + response.status)
      const payload: unknown = await response.json()
      const matches = parseProducts(payload)
      if (current !== version) return
      publish(matches.length ? { kind: 'success', products: matches } : { kind: 'empty' })
    } catch (error) {
      if (current === version && !signal.aborted) {
        publish({ kind: 'error', message: error instanceof Error ? error.message : '未知錯誤' })
      }
    }
  }
  return { run, stop }
}
