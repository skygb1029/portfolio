## 把遷移風險留在單一邊界

舊 API 用金額字串，新 API 用數字。先接受兩個已知版本，對外只回傳乾淨的 `ReportRow`。這讓頁面可以分批遷移。

## 正向契約加上一個負向契約

在 `contract.test.ts` 寫有效呼叫及一個程式應拒絕的呼叫。執行 `pnpm check` 會一起檢查。來源檔透過 Vite 的明確入口載入，這份測試不會進入網站。

```ts
normalize({ version: 2, reportId: 'r-1', cents: 300 })
// @ts-expect-error v2 的 cents 必須是數字
const malformed: V2Row = { version: 2, reportId: 'r-1', cents: '300' }
void malformed
```

接到 unknown 的資料先以 guard 驗證完整，再把舊的文字金額轉成安全整數。避免接受空白、無限值、負值或超過安全整數表示範圍的價格。

## 逐步退場與可逆測試

先測 v1 和 v2 會顯示同一資料，再測破損資料。暫時將 v2 金額型別改鬆，看負向測試是否失敗。完成遷移時先確認沒有舊呼叫者，才刪除舊版支援與相應測試。

參考 [TypeScript 3.9：@ts-expect-error](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html#-ts-expect-error-comments)。
