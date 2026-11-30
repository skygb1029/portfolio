import { filterInChunks, filterSync } from './filter.js'
const rows = Array.from({ length: 24000 }, (_, index) => ({ id: index, name: (index % 3 === 0 ? 'North' : 'South') + ' ' + index }))
const query = document.querySelector('#query')
const status = document.querySelector('#status')
const cancel = document.querySelector('#cancel')
let active
async function run(chunked) {
  active?.abort()
  const controller = new AbortController()
  active = controller
  cancel.disabled = !chunked
  const start = performance.now()
  status.textContent = '處理中'
  try {
    const result = chunked
      ? await filterInChunks(rows, query.value, { signal: controller.signal })
      : filterSync(rows, query.value)
    if (active === controller) status.textContent = '找到 ' + result.length + ' 筆 · ' + (performance.now() - start).toFixed(1) + ' ms'
  } catch (error) {
    if (active === controller) status.textContent = controller.signal.aborted ? '已取消分段' : error.message
  } finally {
    if (active === controller) cancel.disabled = true
  }
}
document.querySelector('#sync').addEventListener('click', () => run(false))
document.querySelector('#chunks').addEventListener('click', () => run(true))
cancel.addEventListener('click', () => active?.abort())
