## 找出元件在不同位置的限制

同一張商品卡出現在側欄與主欄，兩個容器的寬度在同一畫面就不同。先寫出窄容器的可用版面，再讓後代依祖先的尺寸升級。

## 定義具名容器

在練習的 `style.css` 補上容器與排版規則。`cqi` 是查詢容器行內寬度的百分比單位。用 `clamp` 讓標題保有可讀的上下界。

```css
.slot { container: product / inline-size; }
.product { display: grid; gap: 1rem; }
.product h2 { font-size: clamp(1.1rem, 5cqi, 1.7rem); }

@container product (min-width: 420px) {
  .product { grid-template-columns: 1fr 2fr; }
}
```

先切 260px，再切 560px。若後代的內部內容會撐開 grid，檢查文字換行以及欄位的 min-size。

## 從窄版開始除錯

查詢樣式不生效時，先看 `container-name` 和 `container-type` 是否在欲查詢的祖先。縮到 360px，固定寬度應受外層可用空間限制。當舊環境無法執行容器查詢，基礎單欄仍可閱讀。

參考 [CSS Containment：Container Queries](https://www.w3.org/TR/css-contain-3/#container-queries)。
