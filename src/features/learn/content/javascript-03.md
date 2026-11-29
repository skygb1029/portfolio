## 將資料服務抽成模組

`service.js` 負責等待及回傳合成商品，`app.js` 負責 DOM。資料模組可以在有畫面與無畫面的測試中共用。

## 讓錯誤沿著 Promise 傳遞

在 `app.js` 處理事件。`await` 讓這個函式等待結果，瀏覽器仍可以呈現載入訊息。失敗的 Promise 會使 await 擲出錯誤。

```js
import { loadSample } from './service.js'

async function refresh(fail) {
  runButton.disabled = true
  try {
    const items = await loadSample(fail)
    statusLine.textContent = items.length + ' 項商品'
  } catch {
    statusLine.textContent = '載入失敗，可以再試一次'
  } finally {
    runButton.disabled = false
  }
}
```

啟動 ZIP 的本機開發伺服器。ES Module 的 HTML 入口使用 `type="module"` 來載入。直接用 file URL 開啟時，瀏覽器可能限制檔案間載入。

## 核對錯誤與重試

先跑成功，再勾選「本次失敗」，觀察 catch 和 finally。關閉失敗後再跑一次。若 catch 沒有接到拒絕，檢查是否忘記 await 或 return，讓 Promise 提前離開控制流程。

參考 [JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) 與 [ECMAScript Async Functions](https://tc39.es/ecma262/#sec-async-function-definitions)。
