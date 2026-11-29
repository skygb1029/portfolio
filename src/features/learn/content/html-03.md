## 先定義什麼是有效值

報名表需要 Email 和至少一個名額。HTML 的 `required`、`type` 與 `min` 讓瀏覽器維護 `validity`。把約束集中在標記，可以讓驗證程式和閱讀欄位的人看到相同規則。

## 讓使用者知道下一步

打開起始檔的 `index.html`，替 Email 和名額欄位加上約束與說明。這裡選擇自行呈現訊息，表單加入 `novalidate`，而 `form.js` 仍然讀取瀏覽器判斷的 `validity`。

```html
<label for="email">聯絡 Email</label>
<input id="email" name="email" type="email" required aria-describedby="email-error">
<p id="email-error"></p>
```

送出後，先更新欄位旁的文字與 `aria-invalid`，再把焦點移到第一個錯誤欄位。錯誤訊息應說明如何修正。例如「請填寫有效的 Email」，避免只顯示「格式錯誤」。有效欄位要清除舊訊息與錯誤屬性。

## 用鍵盤驗證並檢查資料邊界

依序測試空表單、`abc`、合法 Email 與數量 `0`，最後輸入數量 `1`。使用 Tab 和 Enter 做同樣的流程，確認焦點有明顯的外框。網站正式收資料時，伺服器仍需獨立驗證，因為 HTML 約束只作用在瀏覽器。

參考 [HTML Constraint Validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)。
