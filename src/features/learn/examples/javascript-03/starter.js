import { loadSample } from './service.js'

const runButton = document.querySelector('#run')
const failureOption = document.querySelector('#fail')
const statusLine = document.querySelector('#status')
const list = document.querySelector('#items')

async function refresh() {
  runButton.disabled = true
  statusLine.textContent = '載入中'
  list.replaceChildren()
  // TODO 用 await 取得商品，並在 catch 與 finally 處理失敗和恢復按鈕。
  runButton.disabled = false
}

runButton.addEventListener('click', refresh)
