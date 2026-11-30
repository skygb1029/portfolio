import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildAfter, buildBefore, conversion, defaultFilters, getPage, makeFixture, sortOptions } from './analytics.ts'

test('固定資料可重現且三項 KPI 與獨立加總相符', () => {
  const rows = makeFixture()
  assert.equal(rows.length, 3600)
  assert.deepEqual(rows, makeFixture())
  const { metrics } = buildAfter(rows, defaultFilters)
  assert.equal(metrics.orders, rows.reduce((total, row) => total + row.orders, 0))
  assert.equal(metrics.visits, rows.reduce((total, row) => total + row.visits, 0))
  assert.equal(metrics.revenue, rows.reduce((total, row) => total + row.revenue, 0))
  assert.equal(new Set(rows.map(row => row.id)).size, 3600)
})

test('不同區域、搜尋與排序的前後版深度相等', () => {
  const rows = makeFixture()
  for (const region of ['', '北區', '中區', '南區']) {
    for (const search of ['', 'APP', '不存在']) {
      for (const sort of sortOptions) {
        const filters = { region, search, sort }
        assert.deepEqual(buildBefore(rows, filters), buildAfter(rows, filters), JSON.stringify(filters))
      }
    }
  }
})

test('空資料、分頁界線及平均轉換率', () => {
  const empty = buildAfter(makeFixture(0), defaultFilters)
  assert.deepEqual(empty, { rows: [], metrics: { orders: 0, visits: 0, revenue: 0 } })
  assert.equal(conversion(empty.metrics), '0.00%')
  assert.equal(conversion({ orders: 1, visits: 8, revenue: 100 }), '12.50%')
  assert.equal(getPage(empty.rows, 5).page, 1)
  assert.deepEqual(getPage(makeFixture(26), 99), { page: 2, totalPages: 2, first: 25, end: 50 })
  assert.equal(getPage(makeFixture(26), 0).page, 1)
})

test('排序相同值使用 ID 決定先後，計算不改動原始資料', () => {
  const rows = [ { ...makeFixture(1)[0], id: 12 }, { ...makeFixture(1)[0], id: 2 } ]
  const sorting = { ...defaultFilters, sort: 'orders' }
  assert.deepEqual(buildAfter(rows, sorting).rows.map(row => row.id), [2, 12])
  assert.deepEqual(buildBefore(rows, sorting).rows.map(row => row.id), [2, 12])
  assert.deepEqual(rows.map(row => row.id), [12, 2])
})
