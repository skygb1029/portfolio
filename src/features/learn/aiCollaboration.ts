export const briefs = [
  {
    id: 'search',
    title: '修搜尋競態',
    context: 'Vue 3／TypeScript 商品搜尋頁。使用者先查 A、再查 B；API 不保證按發送順序回應。',
    boundary: '只改搜尋狀態與對應測試，不改 API 格式、不新增套件。',
    evidence: '控制回應順序：B 還在載入時讓 A 結束，loading 不可被關掉；B 完成後只顯示 B；A 的舊錯誤不能蓋掉畫面。',
    feedback: '我重現了 A 的 finally 提前關閉 B 的 loading。請先補一個會失敗的測試，再只修更新 loading 的條件。',
  },
  {
    id: 'design',
    title: '把設計稿變成元件',
    context: '以核准的 Figma 畫面或已去識別的截圖為基準，沿用專案已有的按鈕、表單元件和設計 token。',
    boundary: '只做搜尋表單與空狀態。不擅自改設計 token 或新增元件庫；缺少手機稿或錯誤狀態就先標出來。',
    evidence: '交付 360 px 和 1280 px 實際畫面；長文案不溢出，以鍵盤可走完、焦點看得見。截圖以外再檢查操作和可及性。',
    feedback: '360 px 上長文案擠掉按鈕，但桌機正常。請先用長文案測資穩定重現，再修窄版排版；保留鍵盤順序。',
  },
  {
    id: 'api',
    title: '串 API 與錯誤狀態',
    context: '前端要串查詢 API。提供已核對的文件版本、假回應範例，以及專案現有的錯誤處理方式。',
    boundary: '只改查詢資料轉換及畫面狀態。不改後端契約或登入流程，不提供正式金鑰、個資或未遮罩的網路紀錄。',
    evidence: '用假資料分別驗證成功、空結果、逾時與重試；另用核准的測試環境驗證實際欄位。未打實際 API 不可標成串接通過。',
    feedback: '假回應測試有過，但測試環境的可空欄位回了 null。請附上已遮罩的回應形狀與契約依據，先補案例再調整顯示。',
  },
] as const

export function buildBrief(brief: (typeof briefs)[number]) {
  return [
    '先不要改程式。請讀取相關程式和專案規則，先交付一份可審核的規格、流程圖和測試清單。',
    '情境：' + brief.context, '範圍：' + brief.boundary, '驗收：' + brief.evidence,
    '先分開列已知事實、假設與待決策問題。規格確認後才做最小改動；回報修改檔案、實跑命令與結果、測試環境和未驗證項目。不要用模擬結果代替正式驗收。',
  ].join('\n\n')
}

export const practitionerNotes = [
  {
    author: 'Addy Osmani', label: '工程師 · 個人工作流',
    title: '先規格、再拆小任務',
    report: '他先和 AI 整理需求、架構與測試策略，再分成小段實作，每段測完才往下做。',
    practice: '請 AI 先交規格與 R／T 對照；人確認後，第一輪只處理一張工作單。',
    url: 'https://addyo.substack.com/p/my-llm-coding-workflow-going-into',
  },
  {
    author: 'Simon Willison', label: '開發者 · 程式協作心得',
    title: '用可執行的範例取代模糊指令',
    report: '他拿自己用過的 JavaScript 函式庫範例引導 AI，並強調要實際跑它寫的程式。',
    practice: '貼出已驗證的一段專案範例、版本和輸入輸出，要求沿用，並用可重現案例驗證新程式。',
    url: 'https://simonwillison.net/2025/Mar/11/using-llms-for-code/',
  },
  {
    author: 'Sofía Martínez', label: '產品設計師 · 個人作品集',
    title: '設計定稿之後，才交給 AI 實作',
    report: '她用 Figma MCP 輔助迭代作品集，把設計判斷留給自己，之後再用 AI 實作。',
    practice: '交付經確認的畫面、元件規則及不同螢幕狀態；用實際畫面和操作核對，別把截圖當成完整規格。',
    url: 'https://www.sofiamartinezdesign.com/en/how-i-built-this-site',
  },
  {
    author: 'iT 邦幫忙鐵人賽作者', label: '繁中 · Cursor 使用心得',
    title: '指定既有檔案作為寫法參考',
    report: '作者分享以現有檔案為範例新增功能，並提醒生成結果仍須檢查與測試。',
    practice: '明列一個參考元件與一個可修改檔案，要求沿用既有寫法，不順手重構。',
    url: 'https://ithelp.ithome.com.tw/articles/10365941',
  },
] as const
