const events = document.querySelector('#events')
const statusLine = document.querySelector('#timing')
let timer
let version = 0
function reset() {
  version++
  clearTimeout(timer)
  events.replaceChildren()
  statusLine.textContent = ''
}
function log(value) {
  const item = document.createElement('li')
  item.textContent = value
  events.append(item)
}
document.querySelector('#order').addEventListener('click', () => {
  reset()
  const current = version
  timer = setTimeout(() => log('計時器'), 20)
  Promise.resolve().then(() => { if (current === version) log('微任務') })
  log('同步')
})
document.querySelector('#block').addEventListener('click', () => {
  reset()
  const start = performance.now()
  while (performance.now() - start < 65) {
    // 固定約 65ms，讓 Performance 面板捕捉可重現的同步工作。
  }
  statusLine.textContent = '同步工作：' + Math.round(performance.now() - start) + ' ms'
})
document.querySelector('#reset').addEventListener('click', reset)
