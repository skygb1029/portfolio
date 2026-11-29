## 替圖片和表單選擇原生結構

資訊圖片的 `alt` 應描述這張圖在當下提供的資訊。如果圖片只是背景紋理，就使用 `alt=""`，讓輔助技術略過。若圖片是連結的唯一內容，替代文字重點是連結目的地。

表單的標籤提供欄位名稱。`for` 與 `id` 負責配對，`name` 決定送出時的資料鍵。讓瀏覽器先用原生驗證處理必要欄位與 Email 格式。

## 做一個作品更新表單

```html
<figure>
  <img
    src="weather-card.svg"
    alt="天氣卡片範例，列出城市、氣溫和降雨機率"
    width="320"
    height="180"
  >
  <figcaption>天氣卡片的設計成果</figcaption>
</figure>

<form>
  <label for="email">Email</label>
  <input id="email" type="email" name="email" required>
  <button type="submit">檢查欄位</button>
</form>
```

先按下空白表單的按鈕，再輸入 `wrong-address`，最後輸入 `reader@example.com`。前兩種應被瀏覽器攔下。轉成實際訂閱服務時，還要由後端獨立驗證資料。課堂預覽只示範輸入檢查。

## 常見錯誤與除錯

用 `placeholder` 當欄位名稱，讀者輸入後就看不到提示原文。保留可見標籤，並用 placeholder 補充輸入範例即可。點一下標籤，若焦點沒有進輸入框，就檢查配對的 id 和 for。

可讀 [MDN 表單指南](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms)。
