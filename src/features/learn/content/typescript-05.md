## 讓資料欄位與顯示規則一起變

看板同時有貨幣、筆數及區域。欄位型別變動時讓格式化函式接受編譯檢查。資料取得與驗證留在模組邊界，畫面只取已核對過的資料。

## 建立格式化與數字欄位契約

在 `contract.ts` 定義兩個工具。`-?` 移除映射結果的可選性。取其值的聯集後，`never` 會消失。

```ts
type FormatterMap<T> = { [K in keyof T]: (value: T[K]) => string }
type NumericKeys<T> = {
  [K in keyof T]-?: T[K] extends number ? K : never
}[keyof T]
```

用 `satisfies` 確認物件覆蓋所有欄位。展示欄位名取自外部網址時仍要以實際白名單解析。

## 測試正反案例

切換三種欄位並檢查格式。將文字欄放入圖表欄位清單，`pnpm check` 應出錯。再移除一個格式化函式，看看型別錯誤是否具體指向缺少的鍵。最後還原修改。

參考 [TypeScript Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) 與 [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)。
