const slot = document.querySelector('.media-slot')
const anchor = document.querySelector('#anchor')
const status = document.querySelector('#shift')
let timer
function run(reserve) {
  clearTimeout(timer)
  slot.classList.toggle('reserved', reserve)
  slot.replaceChildren()
  const start = anchor.getBoundingClientRect().top
  status.textContent = '內容載入中'
  timer = setTimeout(() => {
    const content = document.createElement('div')
    content.className = 'content'
    content.textContent = '延遲載入的媒體內容'
    slot.append(content)
    status.textContent = '標題位移：' + Math.round(Math.abs(anchor.getBoundingClientRect().top - start)) + ' px'
  }, 230)
}
document.querySelector('#before').addEventListener('click', () => run(false))
document.querySelector('#after').addEventListener('click', () => run(true))
