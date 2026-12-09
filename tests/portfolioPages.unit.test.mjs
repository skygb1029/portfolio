import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pageNumber, pageWindow } from '../src/utils/portfolioPages.ts'

test('URL page normalizes empty, repeated, noninteger, and overly large values', () => {
 for(const value of [undefined, null, ['2','3'], '2.5', '-5', 'NaN', '0']) assert.equal(pageNumber(value,6),1)
 assert.equal(pageNumber('3',6),3)
 assert.equal(pageNumber('999999999999',6),6)
 assert.equal(pageNumber('2',0),1)
})
test('pager window stays bounded and includes the selected page', () => {
 assert.deepEqual(pageWindow(1,2),[1,2])
 assert.deepEqual(pageWindow(1,20),[1,2,3,4,5])
 assert.deepEqual(pageWindow(11,20),[9,10,11,12,13])
 assert.deepEqual(pageWindow(20,20),[16,17,18,19,20])
})
