## 將可重用的宣告抽為 mixin

卡片的內距取決於密度。mixin 以參數接受不同的內距，並共用圓角。編譯完成後，每個呼叫位置會有自己的 CSS 宣告。

## 讓瀏覽器能在執行期切主題

在 `lesson-4.scss` 產生兩種密度。背景和文字使用自訂屬性，按鈕切換 `data-theme` 後會取得新的值。

```scss
@mixin panel($padding) {
  padding: $padding;
  border-radius: .75rem;
  background: var(--panel);
  color: var(--ink);
}

.compact { @include panel(12px); }
.spacious { @include panel(24px); }
```

用在許多選擇器時，mixin 可能重複輸出宣告。可以把完全相同的宣告拆成既有 class 或共用規則，再用參數處理真的需要不同的部分。

## 從建置結果分辨兩層責任

切換明暗兩次以驗證執行期變數。修改 mixin 參數則必須重新建置。確認編譯後的 CSS 保留 `var(--panel)`，並在 Computed 看到兩張卡片的不同內距。

參考 [Sass @mixin](https://sass-lang.com/documentation/at-rules/mixin/) 與 [CSS 自訂屬性規格](https://www.w3.org/TR/css-variables-1/)。
