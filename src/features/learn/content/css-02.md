## 用兩種版面工具分工

工具列主要沿一個方向放置輸入、按鈕或連結，使用 Flexbox。作品區需要同時對齊欄與列，使用 Grid。先從容器寬度決定安排，再測試內容長短和裝置大小。

## 做出會換欄的卡片

`auto-fit` 建立能放入容器的欄位。每欄先嘗試至少 14rem，容器更窄時，最小值改採容器本身的寬度。剩餘空間由可用欄位分配。

```css
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 1rem;
}

.card {
  min-width: 0;
  overflow-wrap: anywhere;
}

.card img {
  display: block;
  width: 100%;
  height: auto;
}
```

用 DevTools 把視窗切到 360、768、1280 px。記下欄位數量，並測試工具列在窄螢幕時是否可以自然換行。

## 常見錯誤與除錯

把欄寬設成 `minmax(14rem, 1fr)` 時，更窄的容器仍會被 14rem 撐開。另一個常見問題是拿 `order` 只調整視覺順序，造成鍵盤仍按原本文件順序移動。先讓 HTML 本身的順序合理，再安排版型。

延伸閱讀 [MDN CSS layout](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout)。
