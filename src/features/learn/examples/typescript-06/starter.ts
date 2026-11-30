import { parseReport } from './adapter.ts'
const data: Record<string, unknown> = {
  old: { version: 1, reportId: 'r-1', cents: '300' },
  current: { version: 2, reportId: 'r-1', cents: 300 },
  bad: { version: 2, reportId: 'r-1', cents: '300' },
}
const select = document.querySelector<HTMLSelectElement>('#source')
const output = document.querySelector('#output')
if (select && output) {
  function show(source: string) {
    try {
      const row = parseReport(data[source])
      output!.textContent = row.id + ' · ' + row.cents + ' 分'
    } catch (error) {
      output!.textContent = error instanceof Error ? error.message : '資料錯誤'
    }
  }
  select.addEventListener('change', () => show(select.value))
  show(select.value)
}
