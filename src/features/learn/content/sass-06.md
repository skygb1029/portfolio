## 先確定重複來自哪裡

同一組 mixin 可改善原始碼，但每次 include 都會展開一份宣告。檢查編譯結果才能知道網頁實際收到多少 CSS。

## 合併穩定不變的宣告

`legacy.scss` 對每個選擇器各輸出一份面板規則。修改 `lesson-6.scss`，把相同屬性放在同一群組，狀態差異留下。

```scss
.panel, .notice, .summary {
  padding: 16px;
  border: 2px solid #94a6c4;
  background: white;
}
.notice { color: #8d374c; }
.summary { color: #225c49; }
```

先用 `pnpm build` 與 `node compare.mjs`。後者用同一編譯器和 expanded 模式測 UTF-8 位元組。這個數字可重現變動來源，站上的網路傳輸大小另外看壓縮和快取。

## 用實際切換回歸

線上範例可切換兩份 CSS。比較三張卡片的背景、邊框、字色與內距。若合併讓工具類別被覆蓋，應重新確認規則的層、順序及適用範圍。

參考 [Dart Sass CLI](https://sass-lang.com/documentation/cli/dart-sass/)。
