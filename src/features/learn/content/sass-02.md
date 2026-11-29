## 先寫出你想要的 CSS

當卡片成為精選，要讓卡片本身改變邊框。`.card.is-featured` 代表同一個元素有兩個 class。`.card .is-featured` 有一個空白，會找卡片內的後代。先決定哪個元素要變色，再選 Sass 語法。

## 用父選擇器表達狀態

在 `lesson-2.scss` 的 `.card` 內整理標題與精選樣式。按鈕用 class 切換卡片狀態，用 `:focus-visible` 表示鍵盤焦點。

```scss
.card {
  border: 2px solid #aeb8d1;

  .title {
    color: #23365f;
  }

  &.is-featured {
    border-color: #7555b0;
  }
}

button {
  &:focus-visible {
    outline: 3px solid #4254aa;
    outline-offset: 3px;
  }
}
```

編譯後會產生 `.card .title`、`.card.is-featured` 和 `button:focus-visible`。比較下方範例的 CSS 輸出，按「切換精選」後用 DevTools 檢查實際加在哪個元素。

## 常見錯誤與除錯

深層巢狀通常會產生越來越長的選擇器，元件移到其他容器後比較難維護。優先選擇能表達元件或狀態的短 class。用 Tab 進入按鈕時確認焦點外框可見，再檢查 Console 和 Elements 中的 class 是否按預期改變。

參考 [Sass 父選擇器](https://sass-lang.com/documentation/style-rules/parent-selector/)。
