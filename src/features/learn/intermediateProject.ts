import type { LearnProject } from './catalog'

export const intermediateProject: LearnProject = {
  level: 'intermediate',
  slug: 'filterable-product-catalog',
  title: '可篩選的商品型錄',
  description: '用 Vue 3 與 TypeScript 實作商品清單和詳情頁。讓篩選可分享，並處理載入、空結果、錯誤、重試及請求競態。',
  duration: '約 4–6 小時',
  steps: [
    '下載起始專案。閱讀 README 的模擬 API 契約與測試資料，啟動 Vue 範例。',
    '把搜尋文字和分類存入網址。從分享連結開啟應還原篩選，點進商品詳情後可以返回原本的清單。',
    '在資料邊界驗證 unknown。將載入、成功、空資料與失敗建模為可辨識聯集，讓重試保留目前條件。',
    '同時驗證請求取消與版本判斷。使用「比較早／晚請求」按鈕重現競態，確認晚發出的搜尋仍決定最後的畫面。',
    '執行 pnpm test，錄下兩種畫面尺寸和鍵盤操作結果。挑戰題可再加入排序、頁碼與網址同步。',
  ],
  submission: '交付可開啟的型錄、README、請求競態與重試的測試結果，以及桌面和手機截圖。請註明查詢狀態、資料驗證、商品卡片和詳情頁的分工。',
  prerequisites: ['html-03', 'css-03', 'javascript-04', 'typescript-04', 'vue-04'],
  demo: 'project-product-catalog',
  demoForms: true,
  starter: 'project-product-catalog',
  starterFormat: 'zip',
  rubric: [
    { label: '清單、詳情與可分享網址', checks: [
      { id: 'filter-url', label: '直接開啟分享網址可恢復正確的關鍵字與分類。', points: 20, required: true },
      { id: 'detail-back', label: '詳情可直接開啟，返回清單仍保留條件。', points: 15, required: true },
    ] },
    { label: '非同步行為', checks: [
      { id: 'data-states', label: '可重現載入、成功、空結果和錯誤，重試仍保留條件。', points: 15, required: true },
      { id: 'latest-response', label: '讓兩筆請求以倒序完成，較早送出的回應無法覆蓋新結果。', points: 15 },
    ] },
    { label: '型別、測試與無障礙', checks: [
      { id: 'data-tests', label: '有正常與異常資料、競態及重試的測試。', points: 10 },
      { id: 'keyboard', label: '用鍵盤完成查詢、選擇分類、開啟詳情與返回。', points: 8, required: true },
      { id: 'responsive', label: '手機版的清單與詳情均無整頁橫向溢出。', points: 7 },
    ] },
    { label: '交付證據', checks: [
      { id: 'readme', label: 'README 說明 API 契約、元件及狀態分工。', points: 6 },
      { id: 'screenshots', label: '附手機與桌面的畫面截圖。', points: 4 },
    ] },
  ],
}
