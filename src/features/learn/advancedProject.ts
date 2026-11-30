import type { LearnProject } from './catalog'

export const advancedProject: LearnProject = {
  level: 'advanced',
  slug: 'analytics-dashboard-refactor',
  title: '分析資訊看板重構',
  description: '用同一份固定資料操作重構前後的分析看板，量測彙總、DOM 更新與樣式排版，並確認報表和鍵盤操作的結果一致。',
  duration: '約 6–8 小時',
  prerequisites: ['html-06', 'css-06', 'javascript-06', 'typescript-06', 'vue-06'],
  demo: 'project-analytics-dashboard',
  starter: 'project-analytics-dashboard',
  starterFormat: 'zip',
  demoForms: true,
  steps: [
    '開啟範例，確認固定資料為 3,600 筆。兩種版本都支援分類、搜尋、排序、分頁與空結果。',
    '執行「量測前後版本」。量測會對同一組資料和條件熱身，再交錯執行 7 組配對。比較中位數與同頁面的 DOM 列數。',
    '下載專案後執行 pnpm test 和 pnpm test:browser。README 附完整設定、樣本紀錄與量測命令。',
    '先在起始檔重現基準，再把重複彙總合併成單次掃描，只建立目前頁需要的列。維持排序、空結果和 KPI 具備相同資料契約。',
    '挑戰題可試著加上排序快取或 Worker。用相同案例重跑測試，記錄哪一段工作時間或主執行緒占用改善。',
  ],
  submission: '交付可部署的看板、固定條件的前後量測記錄、回歸測試輸出、鍵盤走查及決策說明。時間在不同環境可能變動，請記錄瀏覽器、CPU 節流和量測欄位。自評以 80 分為完成標準。',
  rubric: [
    { label: '資料與功能一致', points: 40, evidence: '兩版的營收、訂單數、轉換率、排序、分頁和空結果一致。' },
    { label: '可及性與響應式', points: 25, evidence: '鍵盤可操作篩選和分頁，表格保留表頭與說明，手機可以在表格內捲動。' },
    { label: '效能與回歸測試', points: 25, evidence: '交付固定資料與環境的 7 組配對、中位數及 DOM 列數。測試鎖定資料契約與互動行為。' },
    { label: '交付說明', points: 10, evidence: 'README 包含指令、度量邊界、決策與可能的取捨。' },
  ],
}
