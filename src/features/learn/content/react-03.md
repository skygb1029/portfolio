## 讓共同父元件負責跨頁狀態

清單與摘要共用目前選取。在各自元件維護會容易不同步。將選取與更新方法留在共同父元件，再使用 Context 發給讀取者。

## 路由決定目前頁，Context 傳遞選取

這份練習用 hash 讀取路由，頁面分支由 `Lesson.jsx` 管理。分類可複製並分享，選取只在目前的 Provider 內。

```jsx
const CatalogContext = createContext(null)

function App() {
  const [selected, setSelected] = useState([])
  return (
    <CatalogContext.Provider value={{ selected, setSelected }}>
      <CatalogRoutes />
    </CatalogContext.Provider>
  )
}
```

`CatalogRoutes` 依 URL 呈現列表或摘要。這次用小型路由理解分工，完整應用可把路由工作交給成熟路由器。`hashchange` 監聽要在 Effect 清理。

## 驗證跨頁和分享行為

選「桌面」，從卡片選一件，再開摘要並按瀏覽器返回。分類仍在網址，畫面和選取數應正確。另開單獨的分享網址，分類可恢復，Provider 會從預設選取開始。

參考 [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components) 與 [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context)。
