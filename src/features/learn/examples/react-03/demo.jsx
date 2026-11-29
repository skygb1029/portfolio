import { createContext, useContext, useEffect, useState } from 'react'

const CatalogContext = createContext(null)
const items = [{ id: 'lamp', label: '工作桌燈', category: 'desk' }, { id: 'cup', label: '陶瓷咖啡杯', category: 'home' }]

function readRoute() {
  const [path, search] = location.hash.slice(1).split('?')
  return { summary: path === '/summary', category: new URLSearchParams(search).get('category') === 'desk' ? 'desk' : 'all' }
}

function linkTo(summary, category) {
  return '#' + (summary ? '/summary' : '/') + (category === 'desk' ? '?category=desk' : '')
}

function CatalogRoutes({ summary, category }) {
  const { selected, toggle } = useContext(CatalogContext)
  const visible = items.filter(item => category === 'all' || item.category === category)
  return (
    <section>
      <h1>{summary ? 'React 選取摘要' : 'React 分類與選取'}</h1>
      <p role="status">已選取 {selected.length} 項</p>
      {summary ? <>
        <ul>{items.filter(item => selected.includes(item.id)).map(item => <li key={item.id}>{item.label}</li>)}</ul>
        <a href={linkTo(false, category)}>返回清單</a>
      </> : <>
        <div className="controls">
          <label htmlFor="category">商品分類</label>
          <select id="category" value={category} onChange={event => { location.hash = linkTo(false, event.currentTarget.value) }}>
            <option value="all">全部</option><option value="desk">桌面</option>
          </select>
          <a href={linkTo(true, category)}>開啟摘要</a>
        </div>
        <ul>{visible.map(item => <li key={item.id}>{item.label}{' '}
          <button type="button" aria-pressed={selected.includes(item.id)} onClick={() => toggle(item.id)}>選取{item.label}</button>
        </li>)}</ul>
      </>}
    </section>
  )
}

export default function Lesson() {
  const [selected, setSelected] = useState([])
  const [route, setRoute] = useState(readRoute)
  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const toggle = id => setSelected(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
  return <CatalogContext.Provider value={{ selected, toggle }}><CatalogRoutes {...route} /></CatalogContext.Provider>
}
