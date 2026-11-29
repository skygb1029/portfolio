type Product = { id: string; name: string; price: number }

function isProduct(item: unknown): item is Product {
  // TODO 逐一檢查 id、name、price。
  return item !== undefined && false
}

function parseProducts(payload: unknown): Product[] {
  if (!Array.isArray(payload) || !payload.every(isProduct)) throw Error('商品資料格式錯誤')
  return payload
}

const samples: Record<string, unknown> = {
  ok: [{ id: 'cup', name: '陶瓷咖啡杯', price: 320 }],
  empty: [],
  missing: [{ id: 'cup', price: 320 }],
  wrong: [{ id: 'cup', name: '陶瓷咖啡杯', price: '320' }],
  negative: [{ id: 'cup', name: '陶瓷咖啡杯', price: -1 }],
  null: null,
}
const select = document.querySelector<HTMLSelectElement>('#payload')
const result = document.querySelector('#result')
if (select && result) {
  const validate = () => {
    try {
      const items = parseProducts(samples[select.value])
      result.textContent = items.length ? items.length + ' 項商品' : '空清單'
    } catch {
      result.textContent = '商品資料格式錯誤'
    }
  }
  select.addEventListener('change', validate)
  validate()
}
