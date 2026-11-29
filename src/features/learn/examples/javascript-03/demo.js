import { loadSample } from './service.js'

const runButton = document.querySelector('#run')
const failureOption = document.querySelector('#fail')
const statusLine = document.querySelector('#status')
const list = document.querySelector('#items')

async function refresh() {
  runButton.disabled = true
  statusLine.textContent = '載入中'
  list.replaceChildren()
  try {
    const items = await loadSample(failureOption.checked)
    list.replaceChildren(...items.map(name => {
      const item = document.createElement('li')
      item.textContent = name
      return item
    }))
    statusLine.textContent = items.length + ' 項商品'
  } catch {
    statusLine.textContent = '載入失敗，可以再試一次'
  } finally {
    runButton.disabled = false
  }
}

runButton.addEventListener('click', refresh)
