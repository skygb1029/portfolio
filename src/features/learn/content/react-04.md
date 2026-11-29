## 將使用者操作和同步分開

提交表單更新 query。Effect 把目前的 query 與模擬 API 同步，開始前顯示載入。重試同一 query 時，用 retryVersion 表示再試一次。

## 取消過期工作

在 `Lesson.jsx` 的 Effect 內建立 controller，回傳 cleanup。用 signal 阻止已取消的工作寫入畫面。

```jsx
useEffect(() => {
  const controller = new AbortController()
  requestProducts(query, controller.signal)
    .then(items => {
      if (!controller.signal.aborted) setItems(items)
    })
    .catch(error => {
      if (!controller.signal.aborted) setError(error.message)
    })
  return () => controller.abort()
}, [query, retryVersion])
```

如果還要驗證 JSON 或轉換資料，就在最後寫入前再次檢查是否取消。React 開發模式的額外 setup 和 cleanup 也可用來驗證資源管理是否正確。

## 測試競態與恢復

送出慢的「杯」，接著送出快的「燈」。先驗證畫面出現燈，再等超過慢請求的延遲並檢查還是燈。切換一次故障，檢查重試保留最近提交條件。使用角色、標籤和文字定位可避免測試依賴元件內部結構。

參考 [React Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)。
