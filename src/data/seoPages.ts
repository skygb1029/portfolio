import { blogPosts } from './blog'
import { noteDetails } from './noteDetails'
import { frontendWorks } from './frontendWorks'
import { publicProductLandings } from './productLandings'

export const portfolioOrigin = 'https://jrjim-portfolio.vercel.app'
const commonImage = '/case-previews/iboxpost.jpg'

export type PortfolioPage = {
  path: string
  title: string
  description: string
  image: string
  article: boolean
}

export function portfolioLearnPage(page: Omit<PortfolioPage, 'image' | 'article'> & { article?: boolean }): PortfolioPage {
  return { ...page, title: page.title + '｜JR JIM', image: commonImage, article: page.article ?? false }
}

export const publicPages = [
  { path: '/', title: '認識前端｜從點一杯咖啡開始｜JR JIM', description: '零基礎前端入門。用咖啡點餐理解 HTML、CSS、JavaScript、前後端與 App 的關係，接續前端教學、實作與作品案例。', image: '/learn-assets/intro/iced-latte.webp' },
  { path: '/portfolio', title: '資深前端工程作品集｜JR JIM', description: '約 7 年前端經驗，主力 Vue 與 TypeScript。查看富邦即時客服、醫療 AI 語音互動與 Vue 看板效能案例。' },
  { path: '/works', title: '前端作品案例｜JR JIM', description: '從 IBoxPost 寄件整合、Patient Journey 醫療影像到分析看板效能重構，查看 JR JIM 的技術決策與可操作案例。' },
  { path: '/products', title: 'AI 產品｜JR JIM', description: '體驗 AI 股票秘書，並查看發文間與 AI IG 客服的實作、測試進度及目前開放範圍。' },
  { path: '/articles', title: '相關筆記｜JR JIM', description: '閱讀 Vue 3、LINE Bot、AI 產品與前端系統整合的實作筆記，包含 Live2D 和 WebSocket。' },
  { path: '/interview-practice', title: '前端面試練習｜JR JIM', description: '依難度複習 Vue、Nuxt、JavaScript、CSS、網站效能與面談。每題附短答與教學，另有 SSR 逐題口說演練和兩種 MP3 版本。' },
  { path: '/interview-practice/labs', title: '面試實作室｜JR JIM', description: '把前端筆試題變成可操作的 JavaScript、CSS、Vue 與 SSR 實驗。執行測資、檢查結果並看參考程式。' },
  { path: '/resume', title: '關於與履歷｜JR JIM', description: 'JR JIM 的工作經歷、前端技術、跨團隊整合經驗及代表專案。' },
  { path: '/privacy', title: 'GA4 報表隱私權政策｜JR JIM', description: '了解 Portfolio 流量報表如何存取與處理 Google Analytics 資料，以及如何撤銷授權。' },
  { path: '/contact', title: '聯絡合作｜JR JIM', description: '洽詢企業前端系統、管理後台、資料視覺化、前端重構與 API 整合。' },
  ...frontendWorks.map(work => ({ path: '/works/' + work.slug, title: work.title + '｜前端作品｜JR JIM', description: work.summary + ' 查看負責的前端功能、專案心得及操作入口。', image: '/case-previews/' + work.slug + '.jpg' })),
  ...publicProductLandings.map(product => ({ path: '/product/' + product.slug, title: product.title + '｜JR JIM', description: product.tagline + ' 查看產品功能、操作流程、常見問題與使用方式。' })),
  ...blogPosts.map(post => {
    const detail = noteDetails[post.id]
    const image = detail ? detail.image ?? '/article-images/' + post.id + '-flow.jpg' : commonImage
    return { path: '/articles/' + post.id, title: post.title + '｜JR JIM', description: post.excerpt, article: true, image }
  }),
].map(page => ({ image: commonImage, article: false, ...page }))
