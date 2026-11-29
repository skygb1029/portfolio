import type { Lesson } from './catalog'

const verifiedOn = '2026-11-29'
const sassTools = 'Dart Sass 1.108.2'
const tsTools = 'TypeScript 6.0.3'
const vueTools = 'Vue 3.5.35'
const reactTools = 'React 19.3.1'

export const nextLessons: readonly Lesson[] = [
  {
    id: 'sass-01', topic: 'sass', slug: 'scss-variables-build', level: 'beginner',
    title: 'SCSS、變數與編譯輸出', summary: '共用卡片的設計值，再檢查編譯後的 CSS 實際套用了什麼。', minutes: 30,
    prerequisites: ['css-01'], goals: ['用 Sass 變數共用顏色與間距', '將 SCSS 編譯成瀏覽器可載入的 CSS'], keywords: ['SCSS', 'Dart Sass', '變數', '編譯', 'CSS 變數'],
    demo: 'sass-01', starter: 'sass-01', starterFormat: 'zip', tools: sassTools, verifiedOn,
    exercise: {
      task: '下載後編輯 lesson-1.scss，將卡片內距與重點色各集中成一個 SCSS 變數，再執行 pnpm build。用瀏覽器開啟 index.html，從下拉選單切換兩張卡片。',
      checks: ['dist/lesson-1.css 產生，內有可辨識的 .card 和 .badge 規則。', '只改一次重點色，重新編譯後標題與標記一起變色。', '把卡片內距改成 24px，DevTools 顯示盒模型的 padding 為 24px。'],
      hints: ['找兩個重複使用的值，先在檔案開頭命名。', '把選擇器內的固定值換成 $accent 和 $space，再執行 pnpm build。'],
      solution: '在檔案開頭宣告 $accent: #3552a1 和 $space: 24px。讓 .card 的 padding 取 $space，並把 .card h2 與 .badge 的 color 都設為 $accent。檢查編譯後的檔案，選擇器仍保留，引用的位置已換成實值。',
      quiz: { question: '瀏覽器載入 Dart Sass 編譯後的 CSS 時，$accent 會是什麼？', options: ['保留成 JavaScript 變數', '由 Sass 換成對應的 CSS 值', '由瀏覽器依螢幕尺寸決定'], correct: 1, feedback: 'Sass 於建置時解析 $accent。若要在頁面互動中切換樣式，可以用 class、CSS 自訂屬性等瀏覽器原生機制。' },
    },
  },
  {
    id: 'sass-02', topic: 'sass', slug: 'nesting-selectors', level: 'beginner',
    title: '巢狀規則與可讀的選擇器', summary: '比較後代選擇器、父選擇器與狀態類別產生的 CSS。', minutes: 35,
    prerequisites: ['sass-01', 'css-02'], goals: ['預測巢狀規則與 & 編譯後的選擇器', '用 class 與鍵盤焦點表示卡片狀態'], keywords: ['SCSS', 'nesting', '父選擇器', 'focus-visible', '巢狀'],
    demo: 'sass-02', starter: 'sass-02', starterFormat: 'zip', tools: sassTools, verifiedOn,
    exercise: {
      task: '在 .card 內整理 .title 和 .is-featured 的套用規則。再為按鈕加上可見鍵盤焦點。編譯後到頁面切換精選卡片。',
      checks: ['編譯輸出包含 .card .title、.card.is-featured 和 button:focus-visible。', '點「切換精選」只改變目標卡片，第二張維持一般樣式。', '用 Tab 聚焦按鈕時可清楚看到外框。'],
      hints: ['先在 CSS 寫出想得到的三組選擇器，再還原成 SCSS。', '.card 裡使用 .title 和 &.is-featured。button 裡使用 &:focus-visible。'],
      solution: '用 .card { .title { … } &.is-featured { … } } 將標題和狀態規則放在一起。button { &:focus-visible { outline: 3px solid #4254aa; outline-offset: 3px } } 是可聚焦樣式。若輸出變成 .card .is-featured，檢查 & 是否遺漏。',
      quiz: { question: '把 &.is-featured 放在 .card 內會得到哪個選擇器？', options: ['.card .is-featured', '.card.is-featured', '.is-featured .card'], correct: 1, feedback: '沒有空白的 &.is-featured 接在父選擇器後面，表示同一個元素要同時具有兩個 class。' },
    },
  },
  {
    id: 'typescript-01', topic: 'typescript', slug: 'types-and-functions', level: 'beginner',
    title: '型別推論、物件與函式', summary: '為作品資料建立契約，用型別檢查提早發現欄位拼錯。', minutes: 35,
    prerequisites: ['javascript-01'], goals: ['用物件型別描述清單資料', '為函式輸入與輸出加上可核對的契約'], keywords: ['TS', 'interface', '型別推論', '物件型別', '函式', 'tsc'],
    demo: 'typescript-01', starter: 'typescript-01', starterFormat: 'zip', tools: tsTools, verifiedOn, practiceTopic: 'js-ts',
    exercise: {
      task: '完成 Project 型別及 findTitles。執行 pnpm build 後開啟 index.html。最後故意把某筆資料的 title 改成數字，觀察 pnpm check。',
      checks: ['輸入 grid 和 GRID 都能找到 Grid Collection。', '空白顯示全部，未知關鍵字顯示空狀態。', '把 title 換成數字會使 pnpm check 失敗，改回字串即可通過。'],
      hints: ['每筆作品只有 id、title、category，可先寫出三個欄位的型別。', 'findTitles 應接收 readonly Project[] 及 string，回傳 string[]。使用 filter 和 map。'],
      solution: '定義 type Project = { id: string; title: string; category: string }。用 records.filter 依正規化後的 title 比對，再用 map 回傳 title，並讓查找函式回傳 string[]。在 noEmitOnError 開啟時，型別檢查失敗不會產生本次的 JS。',
      quiz: { question: '把數字指定給型別為 string 的 title，什麼工具會先指出問題？', options: ['CSS 的選擇器檢查', '瀏覽器的 HTML 驗證', 'TypeScript 型別檢查'], correct: 2, feedback: 'TypeScript 在建置階段檢查資料契約。打開編譯後的 JavaScript，可以看見型別註記已被移除。' },
    },
  },
  {
    id: 'typescript-02', topic: 'typescript', slug: 'unions-and-narrowing', level: 'beginner',
    title: '聯集、null 檢查與縮小型別', summary: '把有效、缺值和錯誤格式寫成不同分支，讓畫面有清楚的回饋。', minutes: 35,
    prerequisites: ['typescript-01'], goals: ['以 unknown 和 typeof 檢查輸入', '用可辨識聯集區分缺值、有效值和錯誤'], keywords: ['TS', 'union', 'unknown', 'null', '縮小型別', '型別守衛'],
    demo: 'typescript-02', starter: 'typescript-02', starterFormat: 'zip', tools: tsTools, verifiedOn, practiceTopic: 'js-ts',
    exercise: {
      task: '完成 parseTitle 與畫面訊息。用五筆固定測資測試：有前後空白的標題、空字串、只有空白、null 及 42。',
      checks: ['有效文字清除前後空白，再顯示作品標題。', '空白、null 和數字顯示相對應的提示。', '保留 unknown 並通過 pnpm check，顯示有效的 value 前先確認 kind。'],
      hints: ['先區分 null，再判斷 typeof。確定是字串後才呼叫 trim。', '讓成功分支回傳 { kind: "ready", value: title }。讀取 value 前先判斷 kind。'],
      solution: 'null 回傳 missing，非字串回傳 invalid。對已縮小成 string 的輸入做 trim。trim 結果為空回傳 missing，其餘回傳 ready 與 value。畫面以 switch 檢查 kind，在 ready 分支讀取 value。',
      quiz: { question: '收到 unknown 後，在哪個情況可以安全呼叫 trim？', options: ['先確認 typeof input === "string"', '直接用 input.trim()', '只確認 input 不等於 null'], correct: 0, feedback: '確認為字串後，TypeScript 才能安全縮小型別。非 null 也可能是數字、布林或物件。' },
    },
  },
  {
    id: 'vue-01', topic: 'vue', slug: 'sfc-templates', level: 'beginner',
    title: 'Vue 單檔元件、模板與指令', summary: '讀懂 Vue 單檔元件，讓模板依清單資料顯示作品及空狀態。', minutes: 35,
    prerequisites: ['javascript-01', 'javascript-02'], goals: ['辨識 script setup、template 和 style 的分工', '使用 v-for、v-if 和穩定的 key 呈現清單'], keywords: ['Vue 3', 'SFC', 'template', 'v-for', 'v-if', 'key'],
    demo: 'vue-01', starter: 'vue-01', starterFormat: 'zip', tools: vueTools, verifiedOn, practiceTopic: 'vue',
    exercise: {
      task: '在 Lesson.vue 把作品陣列渲染為列表。切換「只看精選」與「顯示空清單」，確認筆數與空狀態同步。',
      checks: ['全部模式顯示 4 筆，「只看精選」顯示 2 筆。', '切換空清單時顯示「沒有符合的作品」，不留下空的 ul。', 'v-for 的 key 使用作品 id，DevTools Console 沒有 Vue 錯誤。'],
      hints: ['先看 visibleProjects，再決定什麼時候需要 ul。', '使用 v-if="visibleProjects.length" 與 v-else。將 v-for="project in visibleProjects" 和 :key="project.id" 放在 li。'],
      solution: '在 <ul v-if="visibleProjects.length"> 內以 <li v-for="project in visibleProjects" :key="project.id"> 顯示 project.title。空清單時讓相鄰的 <p v-else> 顯示提示。',
      quiz: { question: '清單會被篩選或重新排序時，哪個值最適合做 key？', options: ['目前顯示的索引', '每次 render 產生的亂數', '可跨排序維持唯一的作品 id'], correct: 2, feedback: '穩定的 id 讓 Vue 在清單改變時維持每個節點的身分。索引可能隨排序改變。' },
    },
  },
  {
    id: 'vue-02', topic: 'vue', slug: 'reactivity-props-emits', level: 'beginner',
    title: 'Vue 響應式、props 與 emits', summary: '由父元件管理搜尋條件，讓子元件傳回輸入事件，用 computed 更新清單。', minutes: 40,
    prerequisites: ['vue-01'], goals: ['用 ref 保存條件，以 computed 產生結果', '用 props 向下傳資料，並用 emits 回報變更'], keywords: ['Vue 3', 'ref', 'computed', 'props', 'emits', '資料流', '搜尋'],
    demo: 'vue-02', starter: 'vue-02', starterFormat: 'zip', tools: vueTools, verifiedOn, practiceTopic: 'vue',
    exercise: {
      task: '接上 SearchBox.vue 和 Lesson.vue 的資料流。用下方公開的測資檢查大寫搜尋、清除及空狀態。',
      checks: ['輸入 GRID，只留下 Grid Collection，清除後回到 4 筆。', '搜尋 zzz 顯示「沒有符合的作品」。', '搜尋條件的唯一來源在父元件。子元件透過 emit 傳入新值。'],
      hints: ['SearchBox 接收的 query 只用來顯示欄位目前值。', '以 emit("update:query", nextValue) 回報，父元件用 v-model:query="query" 接住。'],
      solution: '父元件定義 query = ref("")，並用 computed 正規化 query.value 後篩選。父層用 v-model:query 將 query 傳給 SearchBox。子層綁定 :value="query"，在輸入與清除時發出 update:query。',
      quiz: { question: '搜尋結果取決於關鍵字與既有清單，應把篩選結果放在哪裡？', options: ['computed 推導', '子元件直接改 props', '另存一份清單且每次手動同步'], correct: 0, feedback: 'computed 追蹤 query 與清單的響應式依賴，讓畫面從目前狀態推導結果。' },
    },
  },
  {
    id: 'react-01', topic: 'react', slug: 'jsx-components-keys', level: 'beginner',
    title: 'React JSX、元件與列表 key', summary: '把作品資料傳入函式元件，並用 JSX 產生有穩定身分的清單。', minutes: 35,
    prerequisites: ['javascript-01', 'javascript-02'], goals: ['用 JSX 與函式元件組合畫面', '傳入 props 並使用唯一 id 產生列表 key'], keywords: ['React', 'JSX', 'props', 'key', '函式元件'],
    demo: 'react-01', starter: 'react-01', starterFormat: 'zip', tools: reactTools, verifiedOn,
    exercise: {
      task: '在 Lesson.jsx 補上 ProjectItem 和清單。使用同一份資料測試全部、精選與空清單三種狀態。',
      checks: ['全部模式顯示 4 筆，精選模式顯示 2 筆。', '空清單模式顯示「沒有符合的作品」。', '呼叫 ProjectItem 時，以 project.id 做 key，元件接收的 prop 名為 project。'],
      hints: ['把一筆作品交給 ProjectItem，再用 map 產生多個項目。', '寫成 projects.map(project => <ProjectItem key={project.id} project={project} />)。空清單以三元運算子顯示訊息。'],
      solution: '讓 ProjectItem({ project }) 回傳含標題與分類的 li。Lesson 在 visibleProjects 有內容時顯示 ul 及 map 產生的 ProjectItem；空陣列則顯示 p。key 放在 map 回傳的元件上。',
      quiz: { question: '需要在 ProjectItem 元件內讀取作品 id 時，應該從哪裡讀？', options: ['從傳入的 project.id', '從 React 的 key prop', '從畫面中的顯示索引'], correct: 0, feedback: 'key 是 React 用來識別列表位置的資訊。元件若需要 id，必須透過一般 prop 接收。' },
    },
  },
  {
    id: 'react-02', topic: 'react', slug: 'state-controlled-inputs', level: 'beginner',
    title: 'React 狀態與受控表單', summary: '用父元件的 state 控制搜尋欄位與結果，對照 Vue 的資料流。', minutes: 40,
    prerequisites: ['react-01'], goals: ['使用 useState 和事件更新查詢條件', '把狀態集中在父元件並由 render 推導結果'], keywords: ['React', 'useState', 'controlled input', 'callback', '受控元件', '搜尋'],
    demo: 'react-02', starter: 'react-02', starterFormat: 'zip', tools: reactTools, verifiedOn,
    exercise: {
      task: '在 Lesson.jsx 接上 SearchBox 的 value 與 onChange。根據同一組資料實作搜尋、筆數、空狀態與清除。',
      checks: ['輸入 GRID 只顯示 Grid Collection，清除後回到 4 筆。', '輸入 zzz 顯示空狀態。', '欄位的 value 從父層傳入，事件回呼只更新 query，不另外同步結果陣列。'],
      hints: ['搜尋條件用 useState("")，欄位用 value 顯示這個條件。', '在 onChange 讀取 event.currentTarget.value，再透過 prop 回呼回到父元件的 setQuery。'],
      solution: '父元件用 const [query, setQuery] = useState("") 並傳 <SearchBox value={query} onChange={setQuery} />。子元件以 value 顯示欄位，輸入與清除時呼叫 onChange。父元件每次 render 用 query 直接篩選陣列。',
      quiz: { question: '哪個組合是文字欄位的受控寫法？', options: ['只有 defaultValue', 'value={query} 加上會更新 query 的 onChange', '只加 placeholder'], correct: 1, feedback: 'value 來自 React state，而 onChange 讓輸入可以更新同一份 state。' },
    },
  },
]
