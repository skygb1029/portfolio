const button = document.getElementById('all-details')
const items = [...document.querySelectorAll('#guide details')]
const counter = document.querySelector('#open-count')
function sync() {
  const opened = items.filter(item => item.open).length
  button.textContent = opened === items.length ? '全部收合' : '全部展開'
  counter.textContent = '已展開 ' + opened + ' 項'
}
button.addEventListener('click', () => {
  const open = !items.every(item => item.open)
  for (const item of items) item.open = open
  sync()
})
for (const item of items) item.addEventListener('toggle', sync)
sync()
// TODO 成功連接批次控制後才顯示按鈕。
