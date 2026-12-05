import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { siteConfig } from '@/config/site'
import { hiddenProductSlugs, publicProductLandings } from '@/data/productLandings'
import { trackPage } from '@/composables/useAnalytics'
import { portfolioLearnPage, publicPages } from '@/data/seoPages'
import { applyPortfolioSeo } from '@/utils/portfolioSeo'
import { stockProductRoutes } from '@/products/stock/routes'
import { parentingProductRoutes } from '@/products/parenting/routes'
import { frontendWorks, hasInlineDemo, workPaths } from '@/data/frontendWorks'
import { blogPosts } from '@/data/blog'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: '認識前端｜JR JIM' },
    },
    {
      path: '/portfolio',
      name: 'portfolio',
      component: () => import('@/views/PortfolioView.vue'),
      meta: { title: '作品集總覽｜JR JIM' },
    },
    {
      path: '/learn',
      component: () => import('@/features/learn/LearnShell.vue'),
      meta: { title: '前端教學｜JR JIM', learnRoute: true },
      children: [
        { path: '', component: () => import('@/features/learn/LearnCatalog.vue') },
        { path: 'ai-frontend', component: () => import('@/features/learn/AiFrontendWorkshop.vue') },
        { path: 'roadmap', component: () => import('@/features/learn/LearnRoadmap.vue') },
        { path: 'projects/:slug', component: () => import('@/features/learn/LearnProject.vue') },
        { path: ':topic', component: () => import('@/features/learn/LearnCatalog.vue') },
        { path: ':topic/:lesson', component: () => import('@/features/learn/LearnLesson.vue') },
        { path: ':pathMatch(.*)*', component: () => import('@/features/learn/LearnMissing.vue') },
      ],
    },
    {
      path: '/interview-practice',
      component: () => import('@/views/InterviewPracticeView.vue'),
      meta: { title: `前端面試練習 | ${siteConfig.name}` },
    },
    {
      path: '/interview-practice/labs',
      component: () => import('@/views/InterviewLabsView.vue'),
      meta: { title: '面試實作室｜JR JIM' },
    },
    {
      path: '/articles/:id?',
      component: () => import('@/views/ArticlesView.vue'),
      props: true,
      meta: { title: `相關筆記 | ${siteConfig.name}` },
    },
    {
      path: '/products',
      component: () => import('@/views/ProductsView.vue'),
      meta: { title: `AI 產品 | ${siteConfig.name}` },
    },
    {
      path: '/privacy',
      component: () => import('@/views/AnalyticsPrivacyView.vue'),
      meta: { title: 'GA4 報表隱私權政策｜JR JIM' },
    },
    {
      path: '/contact',
      component: () => import('@/views/ContactView.vue'),
      meta: { title: `聯絡合作 | ${siteConfig.name}` },
    },
    {
      path: '/resume',
      name: 'resume',
      component: () => import('@/views/ResumeView.vue'),
      meta: { title: `關於與履歷 | ${siteConfig.name}` },
    },
    ...publicProductLandings.map((p) => ({
      path: `/product/${p.slug}`,
      name: `product-${p.slug}`,
      component: () => import('@/views/ProductLandingView.vue'),
      props: { slug: p.slug },
      meta: { title: `${p.title} | ${siteConfig.brand}` },
    })),
    ...stockProductRoutes,
    ...parentingProductRoutes,
    {
      path: '/works',
      name: 'frontend-works',
      component: () => import('@/views/FrontendWorksView.vue'),
      meta: { title: `前端作品 | ${siteConfig.name}` },
    },
    ...frontendWorks.flatMap((work) => [
      {
        path: workPaths(work.slug).case,
        name: `work-${work.slug}`,
        component: () => import('@/views/FrontendWorkView.vue'),
        props: { slug: work.slug },
        meta: { title: `${work.title} | ${siteConfig.name}` },
      },
      ...(hasInlineDemo(work.slug) ? [{
        path: workPaths(work.slug).demo,
        name: `work-demo-${work.slug}`,
        component: () => import('@/views/FrontendWorkView.vue'),
        props: { slug: work.slug, demo: true },
        meta: { title: `${work.title} Demo | ${siteConfig.name}` },
      }] : []),
    ]),
    {
      path: '/demo',
      name: 'demo',
      redirect: '/app/stock',
    },
    {
      path: '/admin/waitlist',
      name: 'admin-waitlist',
      component: () => import('@/views/AdminWaitlistView.vue'),
      meta: { title: `Waitlist Admin | ${siteConfig.brand}` },
    },
    {
      path: '/admin/analytics',
      name: 'admin-analytics',
      component: () => import('@/views/AdminAnalyticsView.vue'),
      meta: { title: 'Portfolio 流量報表' },
    },
    {
        path: '/admin/learning-analytics',
        name: 'admin-learning-analytics',
        component: () => import('@/views/AdminLearningAnalyticsView.vue'),
        meta: { title: '前端教學學習統計｜JR JIM' },
      },
      {
      path: '/admin/ops',
      name: 'admin-ops',
      component: () => import('@/views/AdminOpsView.vue'),
      meta: { title: `Product Ops | ${siteConfig.brand}` },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (/^\/learn(?:\/|$)/.test(to.path)) {
      if (savedPosition) return savedPosition
      if (to.path === from.path && to.hash === from.hash) return false
    }
    if (to.hash) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return { el: to.hash, behavior: reducedMotion ? 'instant' : 'smooth', top: 80 }
    }
    return { top: 0 }
  },
})

const legacySections: Record<string, string> = {
  '#career': '/portfolio#career',
  '#skills': '/portfolio#skills',
  '#testimonials': '/portfolio#testimonials',
  '#enterprise': '/portfolio#enterprise',
  '#about': '/resume',
  '#contact': '/contact',
  '#blog': '/articles',
  '#ai-products': '/products',
  '#interview-practice': '/interview-practice',
  '#github': '/resume#resume-github',
  '#product-hub': '/products',
  '#metrics': '/products',
}
router.beforeEach(to => {
  const slug = to.path.match(/^\/(?:product|articles)\/([^/]+)\/?$/)?.[1]
  if (to.name === 'app-parenting' || (slug && hiddenProductSlugs.has(slug))) {
    return { path: '/product/stock-secretary', replace: true }
  }
  const target = to.path === '/' ? legacySections[to.hash] : undefined
  if (target) return { ...router.resolve(target), query: to.query, replace: true }
})

router.afterEach(async (to, from, failure) => {
  if (failure) return
  const learningPage = to.meta.learnRoute
    ? (await import('@/features/learn/catalog')).learnPages.find(page => page.path === to.path)
    : undefined
  if (router.currentRoute.value !== to) return
  const post = to.path.startsWith('/articles/') ? blogPosts.find(item => item.id === to.params.id) : undefined
  const title = post ? `${post.title} | ${siteConfig.name}` : (to.meta.title as string) ?? siteConfig.brand
  const page = learningPage ? portfolioLearnPage(learningPage) : publicPages.find(item => item.path === to.path)
  document.title = page?.title ?? title
  applyPortfolioSeo(to.path, page)
  if (page && (!from.matched.length || to.path !== from.path)) trackPage(to.path, document.title)
})

export default router
