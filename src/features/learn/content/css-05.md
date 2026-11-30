## 為什麼高權重規則一直打架

當元件共用第三方樣式，選擇器越寫越長會讓覆寫位置難以追蹤。先依用途劃分框架、元件及工具層，讓優先權成為可讀契約。

## 先定層順序，再放規則

在 `style.css` 先宣告層順序。同一作者來源的一般宣告，後面的層優先。未分層一般宣告優先於所有分層一般宣告。

```css
@layer vendor, components, utilities;
@layer vendor { #report .notice { color: #97314e; } }
@layer components { .notice { color: #233a7a; } }
@layer utilities { .notice.is-success { color: #226043; } }
```

`!important` 的層優先順序反轉，所以遷移時要單獨盤點重要規則。未分層的優先規則不應無意間蓋過一整套策略。

## 在 DevTools 驗證覆寫

切換舊版與分層版，比較 Computed 的顏色和來源。再切工具狀態，確認改變只出現在目標元件。用一張表記錄每條規則所在層、是否 important 與適用狀態。

參考 [CSS Cascade Layers 規格](https://www.w3.org/TR/css-cascade-5/#layering)。
