import { ssrOralLink } from '../../data/ssrInterview'

export const introTitle = '認識前端'
export const portfolioIntroduction = '我是 Jr Jim，約 7 年前端開發經驗，主力 Vue 與 TypeScript。曾做過企業客服的即時資料整合、醫療 AI 的語音互動，以及電商與物流流程。'
export const portfolioLinks = [
  { to: '/works#featured-cases', label: '看精選工程案例' },
  { to: '/resume', label: '看履歷' },
] as const
export const introLead = '你打開網頁點咖啡，看到菜單、把冰拿鐵改成兩杯，畫面上的總價立刻更新。從你看到的畫面、點下去的按鈕，到網站給你的回饋，都是前端要照顧的事。'
export const firstLessonUrl = '/learn/html/semantic-structure'
export const lattePrice = 120
export const americanoPrice = 90

export const introChapters = {
  layers: {
    id: 'web-layers', title: '拆開一張點餐卡', label: '網頁組成',
    description: '同一張卡可以拆成三層。先把商品和按鈕放上去，再排好版面，最後讓按鈕真的能改變數量。',
  },
  order: {
    id: 'order-flow', title: '按下送出後，誰接手？', label: '送單流程',
    description: '把前端想成咖啡店櫃台：你在這裡看菜單、點餐和看回覆。後端像後場，負責核對庫存、確認價格和建立訂單。API 像點單格式，規定雙方要送什麼資料、收到什麼回覆。',
  },
  platforms: {
    id: 'web-and-app', title: '網站和 App 可以用同一套後端', label: '網站與 App',
    description: '用瀏覽器打開網址，就能操作網頁。原生 App 則安裝在手機上，使用 iOS 或 Android 的介面與裝置功能。兩邊的畫面可以各自設計，菜單、庫存和訂單可透過同一套 API 處理。',
  },
  tools: {
    id: 'tech-guide', title: '這些技術各負責哪一件事？', label: '語法與工具',
    description: '回到剛才的咖啡店。要改價格的排版、更新總價、或查庫存，會碰到不同的工具。',
  },
  exercise: {
    id: 'first-exercise', title: '換你加一項商品', label: '動手練習',
    description: '購物清單已經有一杯 NT$120 的冰拿鐵。加一杯 NT$90 的美式咖啡，再試著算出兩杯的總價。',
  },
} as const

export const webLayers = [
  {
    id: 'html', name: 'HTML', role: '結構',
    description: '定義有哪些東西。這裡有商品名稱、單價、加一杯按鈕和總價。',
    code: '<article class="order-card">\n  <h3>冰拿鐵</h3>\n  <p>單價 NT$120</p>\n  <button id="add" type="button">加一杯</button>\n  <p>總價 NT$<output id="total">120</output></p>\n</article>',
  },
  {
    id: 'css', name: '＋ CSS', role: '外觀',
    description: '決定商品怎麼排、按鈕長什麼樣，讓資訊容易閱讀。',
    code: '.order-card {\n  padding: 1rem;\n  border: 1px solid #b6c7b9;\n  border-radius: 1rem;\n  background: #edf3ea;\n}\n.order-card button {\n  padding: .5rem .75rem;\n  background: #244d3d;\n  color: white;\n}',
  },
  {
    id: 'javascript', name: '＋ JavaScript', role: '互動',
    description: '在按鈕被點擊時更新數量，再用單價算出新的總價。',
    code: 'let quantity = 1\nconst price = 120\nconst total = document.querySelector("#total")\n\ndocument.querySelector("#add").addEventListener("click", () => {\n  quantity += 1\n  total.textContent = String(price * quantity)\n})',
  },
] as const

export const orderSteps = [
  { title: '瀏覽器發出請求', detail: '送出品項和杯數' },
  { title: 'API 接收資料', detail: '讀取點單格式' },
  { title: '後端處理訂單', detail: '確認庫存、價格和訂單' },
  { title: '前端顯示結果', detail: '呈現成功或失敗' },
] as const

export const introTools = [
  { name: 'HTML', kind: '標記語言', detail: '用標籤描述標題、照片、商品價格與按鈕的結構。' },
  { name: 'CSS', kind: '樣式語言', detail: '設定字型、間距和版面。用版面規則讓菜單在手機上也讀得清楚。' },
  { name: 'JavaScript', kind: '程式語言', detail: '執行互動邏輯。按一下加號，就重新計算杯數和總價。' },
  { name: 'TypeScript', kind: '具型別的 JavaScript', detail: '在開發時檢查資料形狀，例如商品單價應該是數字。轉成 JavaScript 後在瀏覽器執行。' },
  { name: 'Sass', kind: 'CSS 預處理器', detail: '讓多個頁面共用樣式設定，例如品牌色，再編譯成 CSS。' },
  { name: 'Vue／React', kind: '介面框架與函式庫', detail: '把點餐卡寫成可重用的元件，依據數量與庫存狀態更新畫面。' },
  { name: 'Python／Node.js', kind: '伺服器常見選項', detail: 'Python 是程式語言，Node.js 是執行 JavaScript 的環境。兩者都可用來寫接單、查庫存和回傳資料的 API。' },
  { name: 'Swift／Kotlin', kind: '原生 App 常見語言', detail: 'Swift 常用於 iOS，Kotlin 常用於 Android，可用來製作原生點餐介面。' },
  { name: 'SQL', kind: '資料庫查詢語言', detail: '後端可用 SQL 查有哪些商品、庫存剩多少，或把訂單寫進資料庫。' },
] as const

export const platforms = [
  { title: '瀏覽器裡的網站', platform: 'Web', description: '透過網址進入。版面會因手機、平板或電腦的寬度調整。' },
  { title: '手機上的原生 App', platform: 'iOS／Android', description: '安裝後從手機開啟。依平台規範使用通知、相機或其他裝置功能。' },
] as const

export const introDestinations = [
  { to: '/learn/roadmap', title: '看前端學習路線', description: '從 HTML、CSS、JavaScript 到元件、串 API，再到效能與測試。' },
  { to: '/works/dayform', title: '看 DAYFORM 電商案例', description: '把剛才的商品、購物車與結帳，對照到完整的電商介面。', image: '/case-previews/dayform.jpg' },
  { to: ssrOralLink, title: '練習用一句話回答', description: '熟悉前後端分工後，用 Vue／Nuxt 的 SSR 三題練習面試口說。' },
] as const
