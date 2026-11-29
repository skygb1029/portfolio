import { useEffect, useRef, useState } from 'react'
import { armFailure, requestProducts } from './request.js'

export default function Lesson() {
  const [draft, setDraft] = useState('')
  const [request, setRequest] = useState(null)
  const [state, setState] = useState({ kind: 'idle', items: [] })
  const [armed, setArmed] = useState(false)
  const raceTimer = useRef()

  useEffect(() => {
    if (!request) return
    const controller = new AbortController()
    const { signal } = controller
    setArmed(false)
    setState({ kind: 'loading', items: [] })
    requestProducts(request.query, signal).then(items => {
      if (!signal.aborted) setState({ kind: items.length ? 'success' : 'empty', items })
    }).catch(() => {
      if (!signal.aborted) setState({ kind: 'error', items: [] })
    })
    return () => controller.abort()
  }, [request])

  useEffect(() => () => clearTimeout(raceTimer.current), [])

  function search(query) {
    clearTimeout(raceTimer.current)
    setRequest({ query })
  }
  function runRace() {
    search('杯')
    raceTimer.current = setTimeout(() => {
      setDraft('燈')
      search('燈')
    }, 40)
  }

  const message = {
    idle: '等待操作', loading: '載入中', success: state.items.length + ' 項商品',
    empty: '沒有符合的商品', error: '載入失敗，可重試',
  }[state.kind]

  return (
    <section>
      <h1>React Effect 請求清理</h1>
      <form className="controls" onSubmit={event => { event.preventDefault(); search(draft.trim()) }}>
        <label htmlFor="query">搜尋商品</label><input id="query" type="search" value={draft} onChange={event => setDraft(event.currentTarget.value)} />
        <button>搜尋</button>
      </form>
      <div className="controls">
        <button type="button" onClick={runRace}>測試請求競態</button>
        <button type="button" onClick={() => { armFailure(); setArmed(true) }}>{armed ? '已設定下一次失敗' : '下次查詢失敗'}</button>
        {state.kind === 'error' && <button type="button" onClick={() => search(request.query)}>重試</button>}
      </div>
      <p role="status">{message}</p>
      {state.kind === 'success' && <ul>{state.items.map(item => <li key={item}>{item}</li>)}</ul>}
    </section>
  )
}
