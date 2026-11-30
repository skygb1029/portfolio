## 先選定誰應該拿到焦點

對話框會中斷原本的任務。將具名的 `dialog` 和觸發器保留在文件裡。若動作可能帶來資料損失，初始焦點放在取消。長內容的初始焦點可給有 `tabindex="-1"` 的標題。

## 開啟和關閉用同一套事件

在練習的 `app.js` 保存觸發器，再呼叫 `showModal()`。對話框的 `aria-labelledby` 連到標題。預設 Escape 會觸發取消流程，`close` 統一處理焦點返回。

```js
let opener
function openDialog(event) {
  opener = event.currentTarget
  dialog.showModal()
}
dialog.addEventListener('close', () => {
  if (opener?.isConnected) opener.focus()
})
```

表單若只需要回傳選擇，可用 `method="dialog"`。需要送出資料時，先驗證並完成既有流程，再關閉對話框。做兩個觸發器可驗證返回目標沒有被硬編碼。

## 用鍵盤找出焦點問題

按 Tab 和 Shift+Tab，背景表單不應取得焦點。先用 Escape，再用取消按鈕各測一次。觸發器若在關閉前被移除，替焦點找一個仍可操作且有意義的去處，例如清單標題或下一個項目。

參考 [WAI 模態對話框模式](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)。
