import assert from 'node:assert/strict'
import { test } from 'node:test'
import { filterInChunks, filterSync } from './filter.js'

const rows = [{ id: 1, name: 'North' }, { id: 1, name: 'North second' }, { id: 2, name: 'South' }]
test('保留順序與重複值，支援空資料和大小寫', async () => {
  assert.deepEqual(await filterInChunks([], 'north'), [])
  assert.deepEqual(await filterInChunks(rows, ' NORTH ', { chunkSize: 1 }), rows.slice(0, 2))
  assert.deepEqual(await filterInChunks(rows, '', { chunkSize: 1 }), filterSync(rows, ''))
})
test('分段開始後可取消並拒絕部分回傳', async () => {
  const controller = new AbortController()
  const result = filterInChunks(rows, 'north', { chunkSize: 1, signal: controller.signal })
  controller.abort()
  await assert.rejects(result, { name: 'AbortError' })
})
