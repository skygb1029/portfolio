import { simulatedFetch } from './service.js'

const field = document.querySelector('#query')
const status = document.querySelector('#status')
const list = document.querySelector('#items')
const retry = document.querySelector('#retry')
const armButton = document.querySelector('#arm')
let version = 0
let active
let last = ''
let failNext = false

async function search(query) {
  last = query
  const current = ++version
  // TODO 取消前一筆並傳入本次 signal。
  const signal = undefined
  const fail = failNext
  failNext = false
  armButton.textContent = '下次回應 503'
  list.replaceChildren()
  status.textContent = '載入中'
  retry.hidden = true
  try {
    const response = await simulatedFetch(query, { fail, signal })
    if (!response.ok) throw Error('HTTP ' + response.status)
    const results = await response.json()
    // TODO 只讓目前版本改變畫面。
    for (const name of results) {
      const row = document.createElement('li')
      row.textContent = name
      list.append(row)
    }
    status.textContent = results.length ? results.length + ' 項商品' : '沒有符合的商品'
  } catch (error) {
    // TODO 只讓目前版本改變畫面。
    status.textContent = '載入失敗：' + error.message
    retry.hidden = false
  }
}

document.querySelector('#filters').addEventListener('submit', event => {
  event.preventDefault()
  search(field.value.trim())
})
retry.addEventListener('click', () => search(last))
armButton.addEventListener('click', () => {
  failNext = true
  armButton.textContent = '已設定下一次失敗'
})
document.querySelector('#race').addEventListener('click', () => {
  search('杯')
  setTimeout(() => { field.value = '燈'; search('燈') }, 40)
})
