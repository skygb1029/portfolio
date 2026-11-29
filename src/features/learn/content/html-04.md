## 同一張圖提供兩種解析度

商品比較頁把主圖顯示為流動寬度。圖片有兩份相同內容，實際寬度是 320 與 640 像素。瀏覽器依顯示尺寸與螢幕像素密度自行選擇。

## 讓 sizes 描述版面

把以下標記放入練習的 `index.html`。在較寬視窗，示範欄位最大約 576px。

```html
<img src="catalog-320.jpg"
  srcset="catalog-320.jpg 320w, catalog-640.jpg 640w"
  sizes="(max-width: 620px) calc(100vw - 36px), 576px"
  width="640" height="360" alt="選物商品型錄畫面">
```

寬高屬性先保留版面比例。用 DevTools 的 `currentSrc` 或 Network 看瀏覽器選了哪個來源。瀏覽器可能沿用已快取的大圖，或依裝置設定挑較高解析度。比較時請停用快取並重新整理。線上示範加了一條 `picture` 的 `source`，讓 320px 以下的預覽可固定觀察小圖。需要不同構圖時，也可以用 `picture` 和不同的 `source`。

## 讓比較表在手機上維持欄列關係

`caption` 告訴讀者表格的用途。用 `scope="col"` 標記欄表頭，並以 `scope="row"` 標記每筆商品名稱。在窄螢幕讓表格容器捲動，避免改寫每格的語意。縮到 360px，確認可以進入捲動區，不會讓外層頁面一起溢出。

參考 [HTML Responsive Images](https://html.spec.whatwg.org/multipage/images.html) 與 [WAI Table Tutorials](https://www.w3.org/WAI/tutorials/tables/)。
