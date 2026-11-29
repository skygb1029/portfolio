import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createProductLoader, parseProducts, products, readProducts, readRoute, routeHref } from './catalog.ts'

test('網址往返保留分類、搜尋與商品 ID', () => {
  const query = { q: '桌 燈', category: 'desk' }
  assert.deepEqual(readRoute(routeHref(query, 'desk-lamp')), { query, productId: 'desk-lamp' })
  assert.equal(readRoute('#/?category=invalid').query.category, 'all')
})

test('驗證空清單、無效欄位與重複 ID', () => {
  assert.deepEqual(parseProducts({ products: [] }), [])
  assert.deepEqual(parseProducts({ products }), products)
  assert.throws(() => parseProducts({ products: [{ ...products[0], price: '980' }] }), /格式錯誤/)
  assert.throws(() => parseProducts({ products: [products[0], products[0]] }), /格式錯誤/)
  assert.throws(() => parseProducts(null), /格式錯誤/)
})

test('模擬 HTTP 503 後，原條件可以重試', async () => {
  const states = []
  const loader = createProductLoader(readProducts, state => states.push(state))
  const query = { q: '燈', category: 'desk' }
  await loader.run(query, { fail: true })
  assert.match(states.at(-1).message, /503/)
  await loader.run(query)
  assert.deepEqual(states.map(state => state.kind), ['loading', 'error', 'loading', 'success'])
  assert.equal(states.at(-1).products[0].id, 'desk-lamp')
})

test('不能取消的慢回應不會覆蓋快回應', async () => {
  const states = []
  const loader = createProductLoader(readProducts, state => states.push(state))
  const slow = loader.run({ q: '杯', category: 'all' }, { ignoreAbort: true })
  await loader.run({ q: '燈', category: 'all' })
  await slow
  assert.deepEqual(states.map(state => state.kind), ['loading', 'loading', 'success'])
  assert.equal(states.at(-1).products[0].id, 'desk-lamp')
})
