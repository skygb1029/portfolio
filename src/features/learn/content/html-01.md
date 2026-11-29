## 語意結構決定閱讀順序

HTML 為內容標出角色。讀者可經由地標定位主要內容，也能依標題掃讀。對作品頁來說，先列出「作品」和「聯絡」兩組資訊，再決定區塊與層級。樣式等到結構可讀後再加。

- `header` 放頁首和導覽。若頁面有多個 `nav`，可用不同的無障礙名稱區別。
- `main` 包含本頁的主要內容。這個範例只用一個可見的 `main`。
- `footer` 放頁尾資訊。內容內的小區塊可以用有標題的 `section` 組織。

## 建立最小作品頁

先由文件資訊設定分頁標題與語言。加入導覽後，試著用 Tab 尋找連結，再按 Enter。

```html
<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>小林的前端作品</title>
  </head>
  <body>
    <header>
      <h1>小林的前端作品</h1>
      <nav aria-label="頁內導覽">
        <a href="#works">查看作品</a>
      </nav>
    </header>
    <main>
      <section id="works">
        <h2>作品</h2>
        <h3>天氣卡片</h3>
        <p>用卡片呈現城市天氣。</p>
      </section>
      <section id="contact">
        <h2>聯絡</h2>
        <p>歡迎透過作品頁留言。</p>
      </section>
    </main>
    <footer>作品頁範例</footer>
  </body>
</html>
```

## 常見錯誤與除錯

用 `h3` 只因預設字級比較小，會打亂標題層級。先按內容關係放標題，再用 CSS 調整字級。若按連結後跳轉失敗，到瀏覽器的 Elements 面板確認 `href="#works"` 與 `id="works"` 一致，頁面沒有重複的 id。

參考 [MDN 語意 HTML](https://developer.mozilla.org/en-US/curriculum/core/semantic-html/)。
