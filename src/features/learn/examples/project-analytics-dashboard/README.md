# 分析資訊看板重構

使用 Node.js 24 與 pnpm 9。解壓後在資料夾執行以下指令。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm test
pnpm exec playwright install chromium
pnpm test:browser
pnpm benchmark
```

- `Lesson.vue` 是練習入口。它的兩個選項先使用重構前的策略。完成 TODO 後，兩個選項才會各自使用正確策略。
- `Reference.vue` 是完整參考。啟動後可在網址加 `?reference=1`。在執行測試前把環境變數 `ACADEMY_REFERENCE` 設成 `1`，即可驗收參考解答。PowerShell 用 `$env:ACADEMY_REFERENCE = '1'`，macOS 或 Linux 使用 `export ACADEMY_REFERENCE=1`。
- `analytics.ts` 管理資料產生、篩選、排序及狀態。`render.ts` 讓兩版使用相同列的欄位、格式與可見區間。`benchmark.ts` 控制量測順序與等價檢查。
- `benchmark.spec.js` 在正式建置後測試。結果會出現在終端，並以 JSON 附件寫入 Playwright 測試結果。若已安裝 Chrome，可用 `ACADEMY_CHROME` 指定執行檔。

## 效能比較方法

1. 使用固定公式產生 3,600 筆資料，版號 `academy-reports-v1`。全區、空白關鍵字、以營收遞減排序，再取第 1 頁（25 筆）。
2. 測試瀏覽器為 Chromium。自動化用 1280 × 900 與 4 倍 CPU 節流。兩版都在同一頁以 760px 寬的量測用表格執行。
3. 每版熱身 2 次，交錯執行 7 組配對。每次先清空舊列，再記錄資料準備、排序、建立及寫入列、強制布局的耗時。輸出所有樣本與中位數。
4. 確認兩版的 KPI、可見 ID 與順序一致，再比較實際掛載列數與時間。記錄瀏覽器版本、硬體與節流。可在專題頁面自行量測，手動結果會反映目前裝置。
5. 時間會受 CPU、垃圾回收和瀏覽器排程影響。CI 鎖定資料與 UI 功能等價和 DOM 列數，時間作為證據記錄。此測量範圍並未涵蓋繪製、網路及真實使用者 INP。

## 決策及驗收證據

重構前先篩選、排序，再多次走訪資料彙總，並一次掛載所有符合的列，只隱藏其他頁。重構後在篩選時合併彙總，排序後只建立目前頁的列。這保留了整體筆數和 KPI，並將同一畫面的 DOM 從 3,600 列降到 25 列。代價是翻頁時重新建立當前列。若日後有連續捲動需求，可評估虛擬化並補焦點測試。

`pnpm test` 檢查固定資料、正確排序、邊界及兩版報表一致。`pnpm test:browser` 檢查兩版本的可見列、DOM、鍵盤提交、分頁、窄畫面及空結果。交付時附相同條件的樣本、結果截圖及實際操作步驟。

2026-11-30 的 Windows Chrome 正式建置測試，中位數為重構前 90.4 ms、重構後 6.6 ms。固定使用 4 倍 CPU 節流。七組配對、條件與一致的報表簽章收錄在 [benchmark-sample.json](./benchmark-sample.json)。
