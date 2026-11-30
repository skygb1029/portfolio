import { Component, useState } from 'react'
import { validateReport } from './report.js'

class ReportBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return <div className="card"><p role="alert">報表渲染失敗</p><button type="button" onClick={this.props.onRestore}>恢復報表</button></div>
  }
}

function ReportPanel({ value, broken }) {
  if (broken) throw Error('測試用渲染錯誤')
  return <article className="card"><h2>{value.label}</h2><p>NT$ {value.total.toLocaleString('zh-TW')}</p></article>
}

export default function Lesson() {
  const [mode, setMode] = useState('ok')
  const [revision, setRevision] = useState(0)
  const report = validateReport({ label: '每週營收', total: mode === 'bad-data' ? '1280' : 1280 })

  function choose(next) {
    setMode(next)
    setRevision(previous => previous + 1)
  }

  return <section>
    <h1>看板錯誤與復原</h1>
    <div className="controls">
      <button type="button" onClick={() => choose('ok')}>載入正常資料</button>
      <button type="button" onClick={() => choose('bad-data')}>載入破損資料</button>
      <button type="button" onClick={() => choose('throw')}>測試渲染錯誤</button>
    </div>
    {report.kind === 'error' ? <p role="alert">{report.message}</p> :
      <ReportBoundary key={revision} onRestore={() => choose('ok')}>
        <ReportPanel value={report.value} broken={mode === 'throw'} />
      </ReportBoundary>}
  </section>
}
