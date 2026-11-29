## 讓清單有一份資料契約

JavaScript 可以直接建立作品物件。團隊慢慢加入更多頁面後，容易有人將 `title` 寫成 `name`，或把文字欄位當成數字。TypeScript 可以在建置時核對資料結構，函式內的區域變數仍能從運算或賦值推論。

## 為查找函式加入型別

把以下片段放到 ZIP 裡的 `lesson-1.ts`，接到既有的表單事件。

```ts
type Project = {
  id: string
  title: string
  category: string
}

function findTitles(records: readonly Project[], keyword: string): string[] {
  const term = keyword.trim().toLowerCase()
  return records
    .filter(project => project.title.toLowerCase().includes(term))
    .map(project => project.title)
}
```

`term` 的型別可從字串方法推論。`readonly Project[]` 可防止這個函式直接修改陣列，並接受一般的 `Project[]`。下載專案後執行 `pnpm check`，再執行 `pnpm build`，開啟 `index.html` 測試輸入。預覽也附上編譯後的 JavaScript。

## 常見錯誤與除錯

在靜態資料故意放入 `title: 42`。`pnpm check` 會指出 `number` 不能指定給 `string`。改回字串後，確認能通過檢查。TypeScript 型別會在輸出時移除。來自表單、網路等外部資料仍要在執行時檢查。

參考 [TypeScript Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)。
