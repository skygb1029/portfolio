## 先區分缺值與格式錯誤

外部資料可能是 `null`、字串或其他值。收到 `unknown` 時，TypeScript 會要求你說明何時能使用字串方法。這讓介面有機會分別提示「請輸入作品標題」與「標題格式不正確」。

## 用 kind 表達三種結果

在 `lesson-2.ts` 實作 `parseTitle`。`typeof` 判斷後，TypeScript 會依照程式分支縮小型別。

```ts
type TitleResult =
  | { kind: 'ready'; value: string }
  | { kind: 'missing' }
  | { kind: 'invalid' }

function parseTitle(input: unknown): TitleResult {
  if (input === null) return { kind: 'missing' }
  if (typeof input !== 'string') return { kind: 'invalid' }

  const value = input.trim()
  return value ? { kind: 'ready', value } : { kind: 'missing' }
}
```

渲染訊息時先判斷 `result.kind`。只有 `ready` 分支有 `value`。用下方選單測試一般字串、空字串、空白、null 和數字，從結果分辨每個值落在哪個分支。

## 常見錯誤與除錯

若把輸入寫成 `input as string`，型別檢查會接受你提供的假設，`42` 在執行時仍沒有 `trim`。保留 `unknown` 並用實際判斷。使用 DOM 時也要確認 `querySelector` 取得元素，再存取 `value`。

參考 [TypeScript Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)。
