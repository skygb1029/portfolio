import { formatField, isField, numericFields } from './contract.ts'

const select = document.querySelector<HTMLSelectElement>('#field')
const output = document.querySelector('#output')
const chart = document.querySelector('#chart')
if (select && output && chart) {
  const show = () => {
    const key = select.value
    if (!isField(key)) return
    output.textContent = formatField(key)
    chart.textContent = numericFields.some(field => field === key) ? '可用於數值圖表' : '可用於分類標籤'
  }
  select.addEventListener('change', show)
  show()
}
