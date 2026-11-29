## 把輸入值當成畫面的狀態

受控欄位由 React 管理顯示值。讓父元件 `Lesson` 擁有搜尋條件，`SearchBox` 顯示 `value` 並回報更新。結果清單就能從當前的 `query` 在每次 render 推導。

## 接上 useState 與輸入回呼

在 `Lesson.jsx` 的父元件定義 `query`，暫時不需要其他 state。

```jsx
import { useState } from 'react'
import { projects } from './projects.js'
import SearchBox from './SearchBox.jsx'

export default function Lesson() {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const results = projects.filter(item => item.title.toLowerCase().includes(term))

  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <p role="status">{results.length} 項作品</p>
    </>
  )
}
```

子元件以 `value={value}` 顯示欄位內容。輸入時呼叫 `onChange(event.currentTarget.value)`，清除時呼叫 `onChange('')`。在筆數下面加上列表和空狀態。試輸入 `GRID`、`zzz`、清除，觀察結果與輸入框同步。

## 常見錯誤與除錯

只加 `value` 但沒有更新 state 的 `onChange`，會讓欄位無法依輸入更新。用 `useState('')` 避免首次渲染時的值為 `undefined`，讓欄位維持受控。Vue 在前一個主題用 `computed` 與 `emit` 完成同一資料流。兩份範例都能核對 4 筆、1 筆、空結果和清除。

參考 [React input](https://react.dev/reference/react-dom/components/input) 與 [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)。
