## 列出四種可以觀察到的狀態

介面需要區分還在等回覆、回覆有資料、合法空清單與回覆失敗。如果用多個互不相關的 boolean，可能同時顯示載入和錯誤。用單一 kind 規定同一時間所在的分支。

## 為狀態容器保留資料型別

在 `lesson-3.ts` 使用 `T` 代表 success 的資料。不同頁面可用不同資料，介面仍遵守同一套狀態。

```ts
type LoadState<T> =
  | { kind: 'loading' }
  | { kind: 'success'; data: T }
  | { kind: 'empty' }
  | { kind: 'error'; message: string }

function message(state: LoadState<string[]>) {
  switch (state.kind) {
    case 'loading': return '載入中'
    case 'success': return state.data.join('、')
    case 'empty': return '沒有符合的商品'
    case 'error': return state.message
    default: {
      const exhaustive: never = state
      return exhaustive
    }
  }
}
```

資料回傳後空陣列落入 empty。若新增一種狀態，TypeScript 會要求補齊未處理的分支。

## 驗證型別和畫面

按四個按鈕核對訊息。先加入 paused 分支，執行 `pnpm check` 看哪個地方失敗，再補上對應畫面。也可將泛型改成不同資料型別，檢查成功訊息如何調整。

參考 [TypeScript Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) 與 [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)。
