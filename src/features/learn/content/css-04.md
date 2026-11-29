## 先替用途命名

將主題的背景、文字、強調色命名成用途 token。元件引用同一組名稱，主題切換只需更新祖先的 data-theme。文字與背景要分開測量對比，包含鍵盤焦點邊框。

## 在瀏覽器套用主題與動效偏好

從練習的 `style.css` 加入變數。明暗切換按鈕會改寫 `body.dataset.theme`，元件只需要引用 `var()`。

```css
body { --surface: #fff; --text: #1d2850; }
body[data-theme="dark"] { --surface: #202943; --text: #f0f3ff; }
.card { background: var(--surface); color: var(--text); }

@media (prefers-reduced-motion: no-preference) {
  .card { transition: transform 160ms ease; }
  .card:hover { transform: translateY(-2px); }
}
```

動態用來回饋互動，主題切換和操作本身仍需要清楚的文字及可見焦點。

## 驗收三組情境

切換明暗兩次，確認文字、卡片、焦點框一致。用 DevTools 模擬 reduced motion，檢查 Computed 的 transition 與 transform。保留必要的狀態改變，避免透過整頁移動才能讀到結果。

參考 [CSS Custom Properties](https://www.w3.org/TR/css-variables-1/) 與 [Media Queries Level 5](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion)。
