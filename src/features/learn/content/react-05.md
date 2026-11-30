## 先知道成本在哪個階段

列表變慢可能來自資料轉換、React render、提交或瀏覽器排版。先用同一組資料與使用者動作重現。開發時用 React DevTools Profiler 査看哪些元件更新，記下 actualDuration 和提交次數的區別。

## 只掛載目前要用到的列

本課用固定分頁直接比較 DOM 成本。兩版呈現一樣的畫面。原版同時掛載所有列，最佳化版只掛載此頁。

```jsx
const pageSize = 40
const visibleRows = rows.slice(page * pageSize, (page + 1) * pageSize)
return visibleRows.map(row => <ReportRow key={row.id} row={row} />)
```

分頁與捲動式虛擬列表是不同的 UI 方案。本例維持之前的分頁鍵盤行為。需要連續捲動時，再處理高度測量及焦點。

## 同時驗證內容與成本

切換頁碼並比較首尾列。畫面上的 DOM 計數是結構證據。若比較 actualDuration，請在相同的開發或 profiling build 中執行。一般 production build 的 Profiler 功能預設關閉。

參考 [React Profiler](https://react.dev/reference/react/Profiler)。
