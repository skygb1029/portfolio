## 將可共用的設計值先分離

常用的色彩和間距放在 `_tokens.scss`。可重用的宣告放在 `_tools.scss`。公開模組入口整理下游可以使用的成員，元件檔只引入這份入口。

## 宣告模組的公開入口

在 `_index.scss` 放兩個 `@forward`。接著在 `lesson-3.scss` 使用同一命名空間。底線開頭的檔案習慣當作 partial，編譯的入口仍是 lesson-3.scss。

```scss
// _index.scss
@forward 'tokens';
@forward 'tools';

// lesson-3.scss
@use 'index' as kit;

.product-heading { color: kit.$ink; }
.tag { @include kit.badge; }
```

`@forward` 將公開成員交給下游。如果目前檔案自己也要使用同一模組，需要在目前檔案加上 `@use`。使用命名空間可以看出資料從何而來。

## 編譯並檢查輸出

在 ZIP 執行 `pnpm build`，比較來源與編譯結果。試把 token 的顏色替換成深綠，確認使用同一設計值的標題與標記同步更新。若編譯報 undefined variable，先確認名稱與入口是否已公開。

參考 [Sass @use](https://sass-lang.com/documentation/at-rules/use/) 與 [Sass @forward](https://sass-lang.com/documentation/at-rules/forward/)。
