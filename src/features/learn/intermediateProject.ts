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
  submission: '交付可開啟的型錄、README、請求競態與重試的測試結果，以及桌面和手機截圖。請註明查詢狀態、資料驗證、商品卡片和詳情頁的分工。自評及格分數為 80 分。',
  prerequisites: ['html-03', 'css-03', 'javascript-04', 'typescript-04', 'vue-04'],
  demo: 'project-product-catalog',
  demoForms: true,
  starter: 'project-product-catalog',
  starterFormat: 'zip',
  rubric: [
    { label: '清單、詳情與可分享網址', points: 35, evidence: '關鍵字、分類及詳情可以從網址恢復，從詳情回清單仍保留條件。' },
    { label: '非同步行為', points: 30, evidence: '四種資料狀態皆可重現。重試保留條件，較早送出的回應無法覆蓋新結果。' },
    { label: '型別、測試與無障礙', points: 25, evidence: '測試正常與異常資料、競態與重試。用鍵盤操作控件，手機版無橫向溢出。' },
    { label: '交付證據', points: 10, evidence: 'README 說明 API 契約、元件與狀態分工，並附手機與桌面截圖。' },
  ],
}
