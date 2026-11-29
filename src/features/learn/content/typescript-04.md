## 在傳輸邊界保留不確定性

伺服器可能送回格式更新後的資料、缺值或字串價格。先用 `unknown` 接收，再判斷資料能否轉成 UI 需要的商品陣列。

## 從陣列一路檢查每個商品

在 `lesson-4.ts` 定義 type predicate。先驗證物件存在，再核對必用欄位。價格限制也寫進同一處。

```ts
type Product = { id: string; name: string; price: number }

function isProduct(item: unknown): item is Product {
  return typeof item === 'object' && item !== null &&
    'id' in item && typeof item.id === 'string' && item.id.trim().length > 0 &&
    'name' in item && typeof item.name === 'string' && item.name.trim().length > 0 &&
    'price' in item && typeof item.price === 'number' &&
    Number.isFinite(item.price) && item.price >= 0
}

function parseProducts(payload: unknown): Product[] {
  if (!Array.isArray(payload) || !payload.every(isProduct)) throw Error('商品資料格式錯誤')
  return payload
}
```

介面可以把合法空清單顯示為「沒有符合的商品」。驗證失敗則進錯誤狀態，顯示可採取的下一步。

## 故意送入錯的資料

測試 `[]`、`null`、遺漏 name、價格為字串和負值。若 guard 自稱回傳 `item is Product`，但實際漏了條件，編譯器也可能被錯誤指引。將邊界測試當成契約的一部分。

參考 [TypeScript User-defined Type Guards](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates)。
