## 從層疊找到真正生效的規則

元素可能同時符合多條 CSS。針對同來源、同重要性與同層的候選規則，先比選擇器權重，權重相同時以出現較晚的規則優先。打開 DevTools 的 Styles 面板，看哪條宣告被劃掉，並用 Computed 核對最後的值。

## 寬度量的是哪一層

盒模型由內容、內距、邊框和外距組成。預設 `content-box` 的 width 指內容寬度。左右內距各 16 px 再加左右邊框各 1 px 時，內容寬 260 px 的外框會是 294 px。換成 `border-box`，內容、內距和邊框的合計保持 260 px。

```css
.card {
  box-sizing: border-box;
  width: 260px;
  padding: 16px;
  border: 1px solid #53628f;
  color: #23365a;
}

.card.featured {
  color: #35248c;
}
```

先移除 `box-sizing` 再量一次外框，然後重新啟用。若希望卡片連更窄的容器也能放得下，可補 `max-width: 100%`。

## 常見錯誤與除錯

`margin` 在邊框之外，兩種 box-sizing 都不會把它算入宣告寬度。遇到卡片溢出，除了外框寬度，也檢查長字串、圖片和容器本身的大小。遇到顏色未改變，確認 DevTools 選到正確的元素，再比對權重及來源順序。

可比對 [MDN The box model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model)。
