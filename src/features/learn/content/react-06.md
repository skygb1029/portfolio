## 把預期錯誤寫成資料流

API 驗證失敗可以預期，回傳錯誤分支並在畫面顯示如何恢復。React Error Boundary 用於後代渲染例外等意外狀況，無法替代事件或非同步程式中的錯誤處理。

## 為局部視圖保留恢復能力

在 `Lesson.jsx` 將報表包在近的邊界，讓篩選及控制留在外層。當使用者恢復、修正資料後，重建子樹。

```jsx
<ReportBoundary key={revision} onRestore={restore}>
  <ReportPanel value={report} />
</ReportBoundary>
```

Boundary 可用 class component 的 `getDerivedStateFromError` 顯示 fallback。`restore` 需要先移除造成錯誤的狀態，換 key 只負責重建。

## 檢查錯誤沒有擴散

測試合法資料、金額欄位錯誤、渲染例外與恢復。確認上方按鈕仍在，回復後重新顯示報表。執行下載專案中的 `pnpm test` 重現核心路徑。

參考 [React Error Boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)。
