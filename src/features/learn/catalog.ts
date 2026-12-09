import { nextLessons } from './nextLessons.ts'
import { intermediateLessons } from './intermediateLessons.ts'
import { intermediateProject } from './intermediateProject.ts'
import { advancedLessons } from './advancedLessons.ts'
import { advancedProject } from './advancedProject.ts'

export const learnTopics = {
  html: { label: 'HTML', symbol: '</>', description: '從語意結構、連結與圖片開始，完成可使用的網頁表單。' },
  css: { label: 'CSS', symbol: '#', description: '理解層疊與盒模型，再用 Flexbox 和 Grid 處理不同尺寸的版面。' },
  javascript: { label: 'JavaScript', symbol: 'JS', description: '用函式整理資料，再用 DOM 和事件讓頁面依操作更新。' },
  sass: { label: 'Sass', symbol: 'SCSS', description: '編譯 SCSS、共用設計值，並檢查巢狀規則產生的選擇器。' },
  typescript: { label: 'TypeScript', symbol: 'TS', description: '為資料加上型別，用聯集和守衛處理不同狀態。' },
  vue: { label: 'Vue', symbol: 'VUE', description: '用單檔元件、響應式資料與父子事件完成篩選清單。' },
  react: { label: 'React', symbol: 'RE', description: '用 JSX、函式元件與受控欄位完成相同的篩選清單。' },
} as const

export const learnLevels = {
  beginner: '初階',
  intermediate: '中階',
  advanced: '高階',
} as const

export type LearnTopic = keyof typeof learnTopics
export type LearnLevel = keyof typeof learnLevels

export interface Lesson {
  id: string
  topic: LearnTopic
  slug: string
  level: LearnLevel
  title: string
  summary: string
  minutes: number
  prerequisites: readonly string[]
  goals: readonly string[]
  keywords: readonly string[]
  demo: string
  demoForms?: boolean
  starter: string
  starterFormat?: 'zip'
  tools?: string
  verifiedOn?: string
  practiceTopic?: string
  exercise: {
    task: string
    checks: readonly string[]
    hints: readonly [string, string]
    solution: string
    quiz: {
      question: string
      options: readonly string[]
      correct: number
      feedback: string
    }
  }
}

export const lessons: readonly Lesson[] = [
  {
    id: 'html-01', topic: 'html', slug: 'semantic-structure', level: 'beginner',
    title: '文件骨架與語意結構', summary: '做出具有地標、標題層級與跳轉連結的作品介紹頁。', minutes: 30,
    prerequisites: [], goals: ['設定文件語言、編碼和可辨識的頁面標題', '用標題、地標和連結組織閱讀順序'],
    keywords: ['語意', '標題', '無障礙', 'semantic', 'landmark'],
    demo: 'html-structure', starter: 'html-01',
    exercise: {
      task: '下載起始檔，把既有文字改成有語意的個人作品頁，並加入可以跳到作品區的導覽。',
      checks: ['瀏覽器分頁顯示合適的標題，文件語言為 zh-Hant。', '頁面有一個 h1，作品與聯絡區使用 h2，作品區內的項目用 h3。', '用 Tab 選到導覽連結，Enter 能跳到作品區。'],
      hints: ['先找出頁首、主要內容和頁尾，再決定每一組內容的層級。', '導覽使用 nav 與 a。讓 href 的片段值與目標區塊的 id 完全相同。'],
      solution: '在 body 放 header、main、footer。頁首的 nav 用 href="#works" 指向 main 裡的 section id="works"。將頁面名稱設為 h1，再為兩個主要區塊各設一個 h2。',
      quiz: {
        question: '內容需要前往同一頁的作品區，哪個元素最適合？',
        options: ['有 href 的連結', '只有點擊樣式的 span', '設定 type="button" 的按鈕'],
        correct: 0, feedback: '導航目的地用連結。按鈕用於送出表單或切換介面等操作。',
      },
    },
  },
  {
    id: 'html-02', topic: 'html', slug: 'links-images-forms', level: 'beginner',
    title: '連結、圖片與基本表單', summary: '讓圖片可被理解、欄位可被操作，並用原生表單檢查輸入。', minutes: 35,
    prerequisites: ['html-01'], goals: ['用替代文字區分資訊圖片與裝飾圖片', '組合 label、input 及原生輸入驗證'],
    keywords: ['表單', '圖片', '替代文字', '標籤', 'label', 'form', 'alt'],
    demo: 'html-form', starter: 'html-02',
    exercise: {
      task: '補齊作品縮圖的替代文字，完成「索取作品更新」表單。先在不寫 JavaScript 的情況下測試欄位。',
      checks: ['圖片失效時，替代文字仍能說明它提供的資訊。', '點 Email 標籤能聚焦欄位，鍵盤可以依序操作。', '空白和錯誤 Email 都會被瀏覽器拒絕。'],
      hints: ['檢查輸入框有沒有 id，也檢查標籤是否與它連在一起。', '在 input 設定 type="email"、required 與 name，label 的 for 要等於 input 的 id。'],
      solution: '使用 label for="email" 配對 id="email"。input 設 type="email"、name="email"、required。放非空的替代文字描述重要圖片，純裝飾圖片使用 alt=""。',
      quiz: {
        question: '什麼作法能讓讀者點擊「Email」文字就聚焦輸入框？',
        options: ['只在 input 加 placeholder', '用 label 的 for 對應 input 的 id', '在旁邊放一個同名 span'],
        correct: 1, feedback: 'label 的 for 與欄位 id 配對後，標籤文字即可觸發對應欄位。placeholder 提供提示文字。',
      },
    },
  },
  {
    id: 'css-01', topic: 'css', slug: 'cascade-box-model', level: 'beginner',
    title: '選擇器、層疊與盒模型', summary: '用 DevTools 找出覆蓋來源，修正卡片外框超出容器的原因。', minutes: 35,
    prerequisites: ['html-01'], goals: ['解讀同層規則的權重和出現順序', '預測 content-box 與 border-box 的實際寬度'],
    keywords: ['盒模型', '寬度', '權重', '層疊', 'box model', 'specificity'],
    demo: 'css-box', starter: 'css-01', practiceTopic: 'css',
    exercise: {
      task: '找出 260 px 卡片加上內距後溢出的原因，並用瀏覽器工具確認實際外框寬度。',
      checks: ['卡片的外框寬度包含內距與邊框，總寬為 260 px。', '你能在 DevTools 指出一條失效的樣式與覆蓋它的規則。', '改變內距時，卡片外框仍保持 260 px。'],
      hints: ['先看 Box Model 或 Computed 面板，再判斷宣告寬度屬於哪一層。', '可在 .card 加上 box-sizing: border-box，並保留 width: 260px。'],
      solution: '預設 content-box 的外框等於內容寬加兩側 padding 與 border。使用 border-box 後，260 px 指內容、內距和邊框的合計。DevTools 能核對兩種模式。',
      quiz: {
        question: 'width 為 260 px，左右 padding 各 16 px、border 各 1 px。使用 border-box 時外框多寬？',
        options: ['294 px', '292 px', '260 px'], correct: 2,
        feedback: 'border-box 把 padding 和 border 算進宣告的 width，因此外框是 260 px。',
      },
    },
  },
  {
    id: 'css-02', topic: 'css', slug: 'responsive-layout', level: 'beginner',
    title: 'Flex、Grid 與小螢幕版面', summary: '排出可自動換欄的作品卡片，並檢驗超長標題和窄螢幕。', minutes: 40,
    prerequisites: ['css-01'], goals: ['用 Flexbox 對齊單一方向的工具列', '用 Grid 和可伸縮的最小欄寬排卡片'],
    keywords: ['響應式', '斷點', '換欄', 'flex', 'grid', 'rwd'],
    demo: 'css-grid', starter: 'css-02', practiceTopic: 'css',
    exercise: {
      task: '完成六張作品卡片，包含一個長標題。窄視窗需有單欄，寬視窗需有多欄，工具列可換行。',
      checks: ['用 360、768、1280 px 檢查版面，整頁沒有水平捲動。', '長標題自然換行，圖片保留比例。', '鍵盤焦點依卡片的文件順序前進。'],
      hints: ['讓工具列只處理一個排列方向，讓卡片交由 Grid。', '試用 repeat(auto-fit, minmax(min(100%, 14rem), 1fr)) 讓最小欄寬受容器限制。'],
      solution: '工具列設 display:flex 和 flex-wrap:wrap。卡片區設 display:grid 與 repeat(auto-fit, minmax(min(100%, 14rem), 1fr))，再加 gap。以三種寬度測試長字串及圖片是否溢出。',
      quiz: {
        question: '欄位最小寬度使用 min(100%, 14rem) 的目的為何？',
        options: ['將寬度固定為 14rem', '容器更窄時，欄位不會強制撐到 14rem', '將卡片高度也設定為 14rem'],
        correct: 1, feedback: 'min 回傳較小的值。當容器寬度不足 14rem，最小欄寬以容器本身為上限。',
      },
    },
  },
  {
    id: 'javascript-01', topic: 'javascript', slug: 'values-functions-lists', level: 'beginner',
    title: '變數、函式、陣列與物件', summary: '把作品清單變成可查詢的資料，維持原本陣列並檢查空結果。', minutes: 35,
    prerequisites: ['html-01'], goals: ['用物件表示作品並用陣列整理多筆資料', '用函式、filter 與 map 產生可檢查的結果'],
    keywords: ['函式', '陣列', '物件', '篩選', 'array', 'filter', 'map'],
    demo: 'js-data', starter: 'javascript-01', practiceTopic: 'js-ts',
    exercise: {
      task: '完成 findTitles(records, keyword)，回傳名稱包含關鍵字的作品標題清單。',
      checks: ['輸入 grid 和 GRID 得到相同的結果。', '空白關鍵字回傳全部標題，未知關鍵字回傳空陣列。', '反覆呼叫函式後，原陣列及其元素順序未被修改。'],
      hints: ['先制定空關鍵字和大小寫的處理方式，再比對每一筆。', '先用 trim 和 toLowerCase 整理輸入，filter 挑出作品，map 保留標題。'],
      solution: '將 keyword 整理成 k。使用 records.filter(item => item.title.toLowerCase().includes(k)).map(item => item.title)。字串 includes("") 為 true，符合本題空字串需求。',
      quiz: {
        question: '只要留下符合條件的作品物件，第一步用哪個陣列方法？',
        options: ['map', 'sort', 'filter'], correct: 2,
        feedback: 'filter 保留判斷為真的元素，map 將每個元素轉換成別的值。',
      },
    },
  },
  {
    id: 'javascript-02', topic: 'javascript', slug: 'dom-events-state', level: 'beginner',
    title: 'DOM、事件與狀態更新', summary: '接上輸入事件，讓畫面更新清單及筆數，也能恢復到原狀。', minutes: 40,
    prerequisites: ['javascript-01', 'html-02'], goals: ['用事件讀取輸入值並更新條件', '從資料重建清單，同步更新結果數和空狀態'],
    keywords: ['dom', '事件', 'event', 'render', '事件監聽', '空狀態'],
    demo: 'js-events', starter: 'javascript-02', practiceTopic: 'exercises',
    exercise: {
      task: '把上一課的查找函式用在頁面上。輸入、清除、無結果與重複查找時都需要顯示正確訊息。',
      checks: ['每次輸入後，清單和結果筆數同步更新。', '查無結果時有可讀的提示，清除後顯示全部。', '連續輸入與清除不產生重複項目。'],
      hints: ['把每次畫面更新集中在一個函式，讓它讀取目前的條件。', '用 input 事件呼叫 render，把每筆資料放入 li 的 textContent，再用 replaceChildren 取代舊清單。'],
      solution: '新增 render(keyword)，根據 filter 結果建立 li。用 replaceChildren(...items) 更新整份清單，使用結果數更新 role="status" 的提示。啟動時先呼叫一次 render。',
      quiz: {
        question: '輸入框文字每次變動就要更新清單，應監聽哪個事件？',
        options: ['click', 'input', 'load'], correct: 1,
        feedback: 'input 會在使用者輸入、貼上等變動時觸發。程式直接重設 value 後，需主動更新畫面。',
      },
    },
  },
  ...nextLessons,
  ...intermediateLessons,
  ...advancedLessons,
]

export interface ProjectCheck {
  id: string
  label: string
  points: number
  required?: boolean
}

export interface LearnProject {
  slug: string
  title: string
  description: string
  level: LearnLevel
  duration: string
  steps: readonly string[]
  submission: string
  prerequisites: readonly string[]
  demo: string
  demoForms?: boolean
  starter: string
  starterFormat?: 'zip'
  rubric: readonly { label: string; checks: readonly ProjectCheck[] }[]
}

const beginnerProject: LearnProject = {
  slug: 'responsive-portfolio',
  title: '響應式作品列表',
  level: 'beginner',
  duration: '約 2–3 小時',
  description: '整合語意 HTML、可換欄的 CSS 與 JavaScript 搜尋，交付一頁能展示的作品清單。',
  steps: [
    '先建立有標題、主內容區與搜尋表單的 HTML 頁面，讓欄位有可點擊的標籤。',
    '準備至少六筆作品。用 CSS Grid 呈現卡片，在窄螢幕切成單欄，確認長標題能換行。',
    '用 JavaScript 接上不區分大小寫的搜尋、結果數、空狀態以及清除按鈕。',
    '走一次完整的鍵盤操作，驗證不同畫面尺寸。在 README 寫下啟動方式和測試步驟。',
  ],
  submission: '交付可開啟的專題檔案或網址、README，以及手機與桌面的畫面截圖。',
  prerequisites: ['html-02', 'css-02', 'javascript-02'],
  demo: 'project-portfolio',
  starter: 'project-portfolio',
  rubric: [
    { label: '功能正確', checks: [
      { id: 'search-and-clear', label: '搜尋、清除與空結果都能正常操作。', points: 25, required: true },
      { id: 'result-count', label: '筆數與清單一致，重複操作沒有重複卡片。', points: 15 },
    ] },
    { label: '可及性與響應式', checks: [
      { id: 'keyboard', label: '搜尋欄位有標籤，可用鍵盤走完搜尋與清除。', points: 15, required: true },
      { id: 'responsive', label: '360、768、1280 px 均可使用，長標題能換行。', points: 10 },
    ] },
    { label: '程式與測試品質', checks: [
      { id: 'separation', label: '資料、篩選函式與畫面更新分工清楚。', points: 15 },
      { id: 'tests', label: '附一筆空結果測試與一筆大小寫測試。', points: 10 },
    ] },
    { label: '交付說明', checks: [
      { id: 'readme', label: 'README 寫明啟動方式及測試步驟。', points: 6 },
      { id: 'screenshots', label: '附小螢幕與桌面的畫面截圖。', points: 4 },
    ] },
  ],
}

export const learnProjects = [beginnerProject, intermediateProject, advancedProject] as const

export const learnTopicKeys = Object.keys(learnTopics) as LearnTopic[]
export const lessonPath = (lesson: Lesson) => `/learn/${lesson.topic}/${lesson.slug}`
export const projectPath = (project: LearnProject) => `/learn/projects/${project.slug}`
export const lessonBodyFile = (lesson: Lesson) => `${lesson.id}.md`
export const starterPath = (key: string, format = 'html') => `/learn-assets/starters/${key}.${format}`
export const demoPath = (key: string) => `/learn-assets/demos/${key}.html`
export const findLesson = (id: string) => lessons.find(lesson => lesson.id === id)

export const learnLevelGuides = [
  { level: 'beginner', readiness: '我正在學習用 HTML、CSS 和 JavaScript 做出第一個網頁。', outcome: '做出手機可用、能用鍵盤操作的互動作品頁。' },
  { level: 'intermediate', readiness: '我能自己完成響應式卡片與表單，並用鍵盤操作它們。', outcome: '做出可篩選的商品型錄，處理載入、請求失敗和重試。' },
  { level: 'advanced', readiness: '我能重現效能問題、量測基準，並撰寫回歸測試。', outcome: '重構分析看板，用量測與測試驗證改善。' },
] as const satisfies ReadonlyArray<{ level: LearnLevel; readiness: string; outcome: string }>

export function lessonsAtLevel(level: LearnLevel) {
  return lessons.filter(lesson => lesson.level === level)
}

export function lessonNeighbors(lesson: Lesson) {
  const path = lessonsAtLevel(lesson.level)
  const index = path.indexOf(lesson)
  return { previous: path[index - 1], next: path[index + 1] }
}

export const learnPages = [
  { path: '/learn/ai-frontend', title: 'AI 前端教學：圖文規格、分工與測試', description: '前端工程師的 AI 協作實戰：用圖解規劃、需求與測試對照、可複製提示詞及學習路線練習可驗收的開發。', article: true },
  { path: '/learn', title: '前端教學', description: '學習 HTML、CSS、JavaScript、Sass、TypeScript、Vue 與 React。從基礎課程、互動範例到作品專題。' },
  { path: '/learn/roadmap', title: '前端學習路線', description: '從 HTML、CSS、JavaScript 到 TypeScript、Sass 與框架。查看階段進度、實戰專題、驗收條件和學習常見問題。' },
  ...learnTopicKeys.map(topic => ({
    path: `/learn/${topic}`, title: `${learnTopics[topic].label} 教學`, description: learnTopics[topic].description,
  })),
  ...lessons.map(lesson => ({ path: lessonPath(lesson), title: lesson.title, description: lesson.summary, article: true })),
  ...learnProjects.map(project => ({ path: projectPath(project), title: project.title, description: project.description, article: true })),
]
