import { workPaths, type WorkSlug } from './frontendWorks'
import { advancedProject } from '../features/learn/advancedProject'

export const featuredWorkSlugs = new Set<WorkSlug>(['iboxpost', 'patient-journey'])

export const featuredCases = [
  {
    title: 'IBoxPost',
    capability: '跨系統整合',
    description: '我負責會員登入、寄件表單與物流查詢，也擔任客戶、後端與第三方的技術窗口。',
    verify: '改選縣市、修正欄位，再用新單號查到寄件狀態。',
    path: workPaths('iboxpost').case,
    image: '/case-previews/iboxpost.jpg',
    demo: workPaths('iboxpost').demo,
    demoLabel: '開始寄件導覽',
  },
  {
    title: 'Patient Journey',
    capability: '複雜介面設計',
    description: '我把治療時間軸、檢驗趨勢和四格影像整合到一個病患工作台。',
    verify: '用合成資料切換單格影像，觀察其他三格維持原本的選擇。',
    path: workPaths('patient-journey').case,
    image: '/case-previews/patient-journey.jpg',
    demo: workPaths('patient-journey').demo,
    demoLabel: '試操作四格影像',
  },
  {
    title: advancedProject.title,
    capability: '效能量測與回歸測試',
    description: '在固定 3,600 筆合成資料上，只建立當頁需要的列，並核對重構前後的報表與鍵盤操作。',
    verify: '自己重跑量測，對照兩版的 DOM 列數和操作結果。',
    path: '/learn/projects/' + advancedProject.slug,
    metric: { from: '3,600', to: '25', label: '同一畫面的 DOM 列數' },
    demo: '/learn/projects/' + advancedProject.slug + '#project-demo',
    demoLabel: '重跑前後量測',
  },
] as const
