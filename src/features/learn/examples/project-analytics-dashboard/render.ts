import { getPage, type Mode, type Row } from './analytics.ts'

const money = new Intl.NumberFormat('zh-TW')
export const formatAmount = (amount: number) => 'NT$ ' + money.format(amount)

export function renderRows(body: HTMLTableSectionElement, rows: readonly Row[], page: number, mode: Mode) {
  const { first, end } = getPage(rows, page)
  const records = mode === 'before' ? rows : rows.slice(first, end)
  const fragment = document.createDocumentFragment()
  for (const [offset, item] of records.entries()) {
    const row = document.createElement('tr')
    row.dataset.id = String(item.id)
    row.hidden = mode === 'before' && (offset < first || offset >= end)
    const id = document.createElement('th')
    id.scope = 'row'
    id.textContent = String(item.id)
    row.append(id)
    for (const value of [item.region, item.channel, String(item.orders), formatAmount(item.revenue)]) {
      const cell = document.createElement('td')
      cell.textContent = value
      row.append(cell)
    }
    fragment.append(row)
  }
  body.replaceChildren(fragment)
  return records.length
}

export function visibleIds(body: HTMLTableSectionElement): number[] {
  return [...body.rows].filter(row => !row.hidden).map(row => Number(row.dataset.id))
}
