## 先定義輸出的契約

這組報表資料以名稱篩選，相同 ID 若出現兩次仍保留兩列。空查詢回傳整份資料。由測試先鎖住順序、大小寫及邊界。

## 在區塊間讓出主執行緒

抽出純函式 `matches`，一份給同步，另一份給分段。分段完成才交付結果，使用 signal 取消未完成的結果。

```js
for (let offset = 0; offset < rows.length; offset += size) {
  signal?.throwIfAborted()
  for (const item of rows.slice(offset, offset + size)) {
    if (matches(item, term)) output.push(item)
  }
  if (offset + size < rows.length) await new Promise(done => setTimeout(done, 0))
}
signal?.throwIfAborted()
```

批次越小，工作越容易讓出，但總耗時可能增加。若運算成本仍高，可測試 Worker 的序列化與溝通成本。

## 同時測正確性與響應性

執行 `node --test filter.test.mjs`，先驗空與重複資料，再比較固定清單的輸出。按分段按鈕後立刻取消，介面應只顯示已取消。瀏覽器顯示總耗時及批次數，和 Performance 面板的單次 task 耗時一起解讀。

參考 [HTML Timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers)。
