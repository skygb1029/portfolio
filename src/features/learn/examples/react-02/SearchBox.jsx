export default function SearchBox({ value, onChange }) {
  return (
    <div className="controls">
      <label htmlFor="search">搜尋作品</label>
      <input id="search" type="search" value={value} placeholder="試試 GRID"
        onChange={event => onChange(event.currentTarget.value)} />
      <button type="button" onClick={() => onChange('')}>清除搜尋</button>
    </div>
  )
}
