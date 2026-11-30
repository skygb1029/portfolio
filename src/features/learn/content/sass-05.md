## 先畫出下游可以依賴的介面

只公開已承諾維護的變數與 mixin。保留內部常數的變更空間。遷移以小範圍元件開始，先記下舊樣式的可見色彩、邊框和狀態。

## 以單一入口提供設定

在 `_tokens.scss` 給強調色 `!default`，用 `_index.scss` 轉交公開的成員。下游的 `lesson-5.scss` 只載入入口。

```scss
// _index.scss
@forward 'tokens' show $accent;
@forward 'panel' show panel;

// lesson-5.scss
@use 'index' as kit with ($accent: #246651);
.module-panel { @include kit.panel; }
```

設定要在第一次載入模組時完成。若入口同時 forward 和 use 同一模組，先用 forward 讓下游設定先套用。從 DevTools 比較舊版及新版本可見樣式。

## 遷移後逐步刪掉相容層

從舊介面移除一個使用點前，先跑視覺檢查與鍵盤操作。以 README 記錄公開成員、更名及變更理由。既有顏色先維持相同，品牌調整可以用另一個提交對照。

參考 [Sass 控制可見性](https://sass-lang.com/documentation/at-rules/forward/#controlling-visibility)。
