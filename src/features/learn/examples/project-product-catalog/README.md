# 可篩選的商品型錄

使用 Node.js 24 和 pnpm 9 驗證。在解壓縮資料夾執行 `pnpm install --frozen-lockfile`，再執行 `pnpm dev`。`pnpm build` 會同時檢查 Vue 型別和產出靜態網頁。`pnpm test` 驗證資料契約、網址及競態。另可用 `pnpm exec playwright install chromium` 安裝測試瀏覽器後，執行 `pnpm test:browser` 驗收完整介面。

## 開始練習

- `Lesson.vue` 留下兩個 TODO。接上網址同步與重試，讓初始範例的 UI 能完整運作。
- `ProductCard.vue` 負責呈現單一商品。`CatalogStatus.vue` 根據可辨識聯集呈現不同狀態。
- `catalog.ts` 定義商品契約、模擬 API、驗證和請求管理。先測現有行為，再嘗試替換資料服務或加入排序。
- `Reference.vue` 是完整參考解法。啟動後在根網址加 `?reference=1` 可觀察參考版本。不加參數則測試練習版本。

## 模擬 API 契約

呼叫 `readProducts({ q, category }, { signal })` 會收到 `Response`。成功狀態 200，JSON 根物件含 `products` 陣列。每筆資料含 `id`、`name`、`description`、`category` 和非負的 `price`。空陣列代表合法的空結果。模擬失敗回 503。所有資料皆為範例，請求在瀏覽器內完成，無須伺服器 API。

## 驗收

1. 搜尋「燈」，分類選「桌面」。複製連結並另開頁面，應有相同篩選。
2. 開啟工作桌燈詳情，按返回應保留搜尋與分類。另試重新整理詳情頁。
3. 搜尋不存在的商品應顯示空結果。開啟測試工具，設定下次失敗，再搜尋並重試。重試應保留已送出的條件。
4. 按「比較早／晚請求」，等超過一秒。最後仍應看到「燈」，先回傳的結果不被慢回應覆蓋。
5. 嘗試在窄螢幕全程用鍵盤完成操作。提交手機和桌面畫面及測試輸出。
