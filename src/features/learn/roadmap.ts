import { findLesson, learnProjects, lessons, type LearnLevel, type LearnTopic } from './catalog'

export const roadmapUrl = '/learn/roadmap'
export type FrameworkPath = 'vue' | 'react'

const sharedTopics = ['html', 'css', 'javascript', 'typescript', 'sass'] as const
type RoadmapStage = {
  id: string
  title: string
  level: LearnLevel
  description: string
  check: string
  topics: readonly (LearnTopic | 'framework')[]
  project?: LearnLevel
}

export const roadmapStages: readonly RoadmapStage[] = [
  {
    id: 'foundations', title: '網頁基礎', level: 'beginner', topics: ['html', 'css', 'javascript'],
    description: '用 HTML 整理內容與表單，CSS 負責版面，JavaScript 負責資料與互動。',
    check: '能用鍵盤操作作品頁，並從資料產生清單、結果數與空狀態。',
  },
  {
    id: 'css-types', title: '型別與樣式工具', level: 'beginner', topics: ['typescript', 'sass'],
    description: '用 TypeScript 定義資料和函式，用 Sass 管理樣式。兩個主題可以並行。',
    check: '能從未知輸入縮小型別，並把 SCSS 編譯成瀏覽器可讀取的 CSS。',
  },
  {
    id: 'components', title: '元件與狀態', level: 'beginner', topics: ['framework'], project: 'beginner',
    description: '選 Vue 或 React，練習元件、列表、表單和資料流。初階專題可在完成網頁基礎後先做。',
    check: '能從一份資料和搜尋條件推導列表，並解釋狀態放在哪裡。',
  },
  {
    id: 'application', title: '資料請求與應用程式', level: 'intermediate', topics: [...sharedTopics, 'framework'], project: 'intermediate',
    description: '加入可及的表單、可重用樣式、非同步請求、資料驗證及跨頁狀態。',
    check: '能驗收載入、空資料、失敗、重試與快速操作時的結果。',
  },
  {
    id: 'quality', title: '效能與維護', level: 'advanced', topics: [...sharedTopics, 'framework'], project: 'advanced',
    description: '練習鍵盤與語意審查、渲染追蹤、效能量測、錯誤邊界及回歸測試。',
    check: '能重現問題，用相同資料量測修改前後，並留下可重跑的測試。',
  },
]

export function resolveRoadmap(framework: FrameworkPath) {
  return roadmapStages.map(stage => ({
    ...stage,
    lessons: stage.topics.flatMap(topic =>
      lessons.filter(lesson => lesson.level === stage.level && lesson.topic === (topic === 'framework' ? framework : topic))),
    project: learnProjects.find(project => project.level === stage.project),
  }))
}

export const roadmapProjects = [
  {
    level: 'beginner', title: '作品卡片頁',
    steps: '下載起始檔，做出卡片排版、搜尋與清除功能。用手機與鍵盤走完主流程。',
    evidence: '交付網頁、操作說明和兩種寬度的畫面。',
  },
  {
    level: 'intermediate', title: '可篩選的商品型錄',
    steps: '加入分類與查詢網址，驗收載入、空結果、錯誤、重試及舊請求取消。',
    evidence: '交付可分享的篩選網址、操作說明和關鍵測試。',
  },
  {
    level: 'advanced', title: '分析資訊看板重構',
    steps: '用固定資料量測基準，調整渲染和列表邊界，再重跑相同的測試與量測。',
    evidence: '交付前後數據、測試結果和可重現步驟。',
  },
] as const

export const roadmapQuestions = [
  {
    question: '第一次開始，需要先裝前端框架嗎？',
    answer: '可以先用編輯器、瀏覽器和開發者工具打開 HTML。先確認頁面結構、樣式和事件各有分工，再安裝下載練習所需的工具鏈。每份 ZIP 都附啟動指令。',
    lesson: 'html-01',
  },
  {
    question: '版面跑掉或點擊沒反應，先查什麼？',
    answer: '先記下重現步驟與視窗寬度。用 Elements 看實際套用的樣式，再用 Console 檢查錯誤，確認事件、狀態與畫面輸出在哪一段斷掉。',
    lesson: 'javascript-02',
  },
  {
    question: 'Vue 和 React 要同時學嗎？',
    answer: '可以先完成一條框架支線，用同一個搜尋表單練熟元件、資料流和錯誤狀態。之後再用另一個框架重做同一規格，比較兩種寫法。',
  },
  {
    question: '什麼時候可以進到下一階？',
    answer: '能從起始檔完成本階段專題，通過頁面的驗收清單，並口頭解釋一個取捨後，就可以往下。卡住時回到對應課程的範例與課後題。',
  },
  {
    question: '我只能照著範例抄，怎麼改成自己完成？',
    answer: '先把參考解法收起來，從空白或起始檔完成一個最小需求，再換一組資料或新增一個邊界案例。最後用課後面試題說明自己為何這樣做。',
    lesson: 'javascript-01',
  },
] as const

export const getRoadmapQuestionLesson = (entry: typeof roadmapQuestions[number]) =>
  'lesson' in entry ? findLesson(entry.lesson) : undefined

export const roadmapReferences = [
  { label: 'MDN 前端課綱', url: 'https://developer.mozilla.org/en-US/curriculum/' },
  { label: 'Vue 官方教學', url: 'https://vuejs.org/guide/introduction.html' },
  { label: 'React 官方教學', url: 'https://react.dev/learn' },
] as const
