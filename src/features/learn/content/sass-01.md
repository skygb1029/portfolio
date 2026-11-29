## 讓設計值只改一次

作品卡片的標題和角落標記共用同一個重點色。把重複的顏色值一一修改，改版時容易遺漏。Sass 在建置階段把 `$accent` 這類變數替換成實際值，並輸出瀏覽器可載入的 CSS。SCSS 延續大部分 CSS 的寫法。

## 從來源檔到瀏覽器

把下方內容放到 ZIP 裡的 `lesson-1.scss`，再執行 `pnpm build`。

```scss
$accent: #3552a1;
$space: 24px;

.card {
  padding: $space;
}

.card h2,
.badge {
  color: $accent;
}
```

建置會產生 `dist/lesson-1.css`，而 `index.html` 的 `link` 載入這個檔案。在 DevTools 選取卡片，查看 Computed 內的內距及標題顏色。下方範例也提供實際產生的 CSS，可和來源並排比對。

## 常見錯誤與除錯

如果頁面無樣式，先確認建置指令成功，並檢查 `link` 是否指向 `dist/lesson-1.css`。直接將 `.scss` 當成 CSS 載入時，瀏覽器無法理解其中的 Sass 語法。需要在頁面執行時切換顏色，可以搭配 CSS 自訂屬性或 class。

參考 [Sass 變數](https://sass-lang.com/documentation/variables/) 與 [Dart Sass 指令](https://sass-lang.com/documentation/cli/dart-sass/)。
