## 分清 HTTP、網路錯誤與取消

此練習用 `Response` 物件模擬 Fetch 協議，可在沒有網路的示範框執行。在接真實 API 時，只要替換同契約的資料函式。無論實作來源，收到 503 都要檢查 `response.ok`，取消則用 `AbortError` 與一般失敗區分。

## 讓畫面只接受最後一次請求

每次開始時更新版本，取消上一個 controller。在讀取 body 之後也要檢查版本，因為解析與寫入狀態分成不同階段。

```js
let current = 0
let controller
async function search(query) {
  const version = ++current
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller
  try {
    const response = await simulatedFetch(query, { signal })
    if (!response.ok) throw Error('HTTP ' + response.status)
    const items = await response.json()
    if (version === current) render(items)
  } catch (error) {
    if (version === current && !signal.aborted) showError(error)
  }
}
```

保存最後一次查詢條件，按重試時再次呼叫 search。讓載入、成功、空資料與失敗各自有回饋。

## 重現順序後再修

先送出 800ms 查詢，接著送出 120ms 查詢。等待超過 800ms 再看畫面是否遭舊資料蓋過。再觸發 503，檢查錯誤文案與重試時的條件。取消能省資源，版本檢查也保護未及時停止的下游工作。

參考 [Fetch 標準](https://fetch.spec.whatwg.org/) 與 [DOM AbortController](https://dom.spec.whatwg.org/#interface-abortcontroller)。
