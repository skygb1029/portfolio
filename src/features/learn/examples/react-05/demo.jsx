import { useState } from 'react'
const pageSize = 40
const rows = Array.from({ length: 1200 }, (_, index) => ({
  id: index + 1,
  label: '報表列 ' + String(index + 1).padStart(4, '0'),
}))

function ReportRow({ row, shown }) {
  return <li hidden={!shown}>{row.label}</li>
}

export default function Lesson() {
  const [page, setPage] = useState(0)
  const [mode, setMode] = useState('before')
  const first = page * pageSize
  const last = first + pageSize
  const mounted = mode === 'before' ? rows : rows.slice(first, last)

  return <section>
    <h1>React 大型報表列表</h1>
    <div className="controls">
      <label htmlFor="mode">渲染方式</label>
      <select id="mode" value={mode} onChange={event => setMode(event.currentTarget.value)}>
        <option value="before">完整掛載</option><option value="after">按頁掛載</option>
      </select>
    </div>
    <p role="status">可見第 {first + 1} 至 {last} 列 · DOM {mounted.length} 列</p>
    <div className="controls">
      <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>上一頁</button>
      <button type="button" disabled={last >= rows.length} onClick={() => setPage(page + 1)}>下一頁</button>
    </div>
    <ul className="report-list" aria-label="報表列">{mounted.map((row) => <ReportRow key={row.id} row={row} shown={row.id > first && row.id <= last} />)}</ul>
  </section>
}
