## 先從結構判斷閱讀順序

在瀏覽器檢查 Accessibility tree，先找地標、標題和控件名稱。跳過重複導覽的連結指向 `main`。標題反映資訊層級，焦點順序應沿著閱讀順序。

## 原生基礎與增強各有責任

原生 `details` 在有無腳本時都能展開。批次控制屬於加值功能，腳本找到有效目標並綁定行為後才顯示它。

```html
<a href="#report">跳到主要內容</a>
<main id="report" tabindex="-1">
  <h1>季度報表說明</h1>
  <button hidden id="all-details" type="button">全部展開</button>
  <details><summary>來源</summary><p>採用固定的練習資料。</p></details>
</main>
```

批次操作讀取每項 `open`。單獨切換也要同步更新控制文案，讓按鈕說明接下來會做什麼。

## 測試同一份文件的兩種情境

啟用腳本用鍵盤操作批次開關。停用 JavaScript 後重新載入下載的專案，逐項展開內容，檢查連結、標題和控件名稱。樣式失效時也應保留合理的文件順序。

參考 [HTML details](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element) 與 [WAI Page Structure](https://www.w3.org/WAI/tutorials/page-structure/)。
