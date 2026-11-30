## 先確認是哪個元素被推開

延遲到達的媒體若沒有佔位，後方標題在載入後會向下移動。固定同一個視窗與內容重播，才能比較差異。

## 讓流動媒體先佔到位置

替媒體容器設定相同比例。若是圖片，寬高屬性也可以在樣式與檔案載入前提供固有比例。框內元素用樣式配合裁切或縮放。

```css
.media-slot { width: 100%; }
.media-slot.reserved { aspect-ratio: 2 / 1; }
.media-slot .content { width: 100%; aspect-ratio: 2 / 1; }
```

範例在載入前讀取說明文字的 `getBoundingClientRect().top`，更新內容後再讀一次。這是標記元素的像素差。實際 CLS 還會計算位移影響和時序，應另外用 Performance 面板或實際站點量測。

## 用同一種測試重播兩版

按不預留和預留兩個按鈕，記下位移量。切到窄螢幕再各跑一次，確認比例縮放。若預留後仍有位移，檢查實際內容的尺寸、預留框的 border-box 及其他影響下方位置的字型切換。

參考 [Layout Instability API](https://wicg.github.io/layout-instability/)。
