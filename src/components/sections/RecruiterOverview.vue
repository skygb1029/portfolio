<script setup lang="ts">
import { trackEvent } from '@/composables/useAnalytics'

const cases = [
  {
    id: 'fubon', kind: '企業專案 · 即時資料', title: '富邦保代｜客服電話作業系統',
    problem: '客服要在同一個畫面掌握通話與業務狀態，而兩類事件來自不同系統。',
    role: '負責 Vue 3 前端整合：中華電信的 JavaScript 提供通話狀態，內部 WebSocket 傳送即時業務資料，介面依各自的事件更新。',
    evidence: '用兩條資料流說明事件來源、狀態邊界與跨系統協作。不公開客戶內部畫面。',
    to: '/resume#career-yisheng', label: '看這段工作經歷',
  },
  {
    id: 'medical-ai', kind: '企業專案 · 語音串流', title: '醫療 AI｜即時語音與 Live2D',
    problem: '開口時的音訊可能被截掉，角色也需要依語音與情緒資料更新。',
    role: '與後端釐清收音與傳送邊界，調整前端緩衝；將後端回傳的情緒分數映射到 Live2D 表情，並配合語音更新嘴型。',
    evidence: '用不同語速與停頓重測收音邊界；未公開量化延遲數據。',
    to: '/resume#resume-projects', label: '看醫療 AI 經歷',
  },
  {
    id: 'vue-dashboard', kind: '個人實作 · 效能驗證', title: 'Vue｜分析資訊看板重構',
    problem: '看板會建立所有符合條件的表格列，即使畫面只顯示一頁。',
    role: '把重複的 KPI 統計合併成單次掃描，排序後只渲染目前頁面，並比對 KPI 與可見列是否一致。',
    evidence: '受控測試：DOM 表格列 3,600 → 25；7 組配對測試中位數 90.4 → 6.6 ms。非正式環境的使用者數據。',
    to: '/learn/projects/analytics-dashboard-refactor', label: '看實作與測試方法',
  },
]
</script>

<template>
  <section class="recruiter" id="home" aria-labelledby="recruiter-title">
    <div class="hero">
    <div class="intro">
      <p class="brand">JR JIM · 工程作品集</p>
      <h1 id="recruiter-title">資深前端工程師</h1>
      <p class="pitch">約 7 年前端經驗，主力 Vue 2／3、TypeScript。做過企業客服的即時資料整合、醫療 AI 語音介面，也用可重現的測試驗證渲染效能。</p>
      <div class="actions">
        <RouterLink class="primary" to="/portfolio#recruiter-cases" @click="trackEvent('recruiter_cases_open')">看三個代表案例</RouterLink>
        <RouterLink to="/resume" @click="trackEvent('recruiter_resume_open')">看完整履歷</RouterLink>
      </div>
    </div>
    <nav class="spotlight" aria-label="依技術亮點探索案例">
      <p class="spotlight-caption">從你關心的問題開始</p>
      <RouterLink to="/portfolio#case-fubon"><span class="spotlight-index">01</span><span>兩套即時系統怎麼接？</span><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3 3l9 9m-6 0h6V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></RouterLink>
      <RouterLink to="/portfolio#case-medical-ai"><span class="spotlight-index">02</span><span>怎麼保留語音的第一個字？</span><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3 3l9 9m-6 0h6V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></RouterLink>
      <RouterLink to="/portfolio#case-vue-dashboard"><span class="spotlight-index">03</span><span>看板怎麼從 <strong>90.4 → 6.6 ms</strong>？<small>受控測試中位數</small></span><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3 3l9 9m-6 0h6V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></RouterLink>
    </nav>
    </div>
    <div id="recruiter-cases" class="cases" aria-labelledby="recruiter-cases-title">
      <h2 id="recruiter-cases-title">代表案例</h2>
      <div class="cards">
        <article v-for="item in cases" :key="item.id" :id="`case-${item.id}`" class="case">
          <p class="kind">{{ item.kind }}</p>
          <h3>{{ item.title }}</h3>
          <dl>
            <div><dt>問題</dt><dd>{{ item.problem }}</dd></div>
            <div><dt>我的貢獻</dt><dd>{{ item.role }}</dd></div>
            <div><dt>驗證或可看重點</dt><dd>{{ item.evidence }}</dd></div>
          </dl>
          <RouterLink :to="item.to" @click="trackEvent('recruiter_case_open', { project_slug: item.id })">{{ item.label }} <span aria-hidden="true">→</span></RouterLink>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.recruiter { width: min(100% - 3rem, 80rem); margin-inline: auto; padding-block: clamp(2rem, 5vw, 4.5rem) 2rem; }
.hero { display: grid; grid-template-columns: minmax(0, 1.28fr) minmax(17rem, .85fr); gap: clamp(1.5rem, 4vw, 4rem); align-items: center; }
.intro { max-width: 49rem; color: #18181b; background: #fff; }
html.dark .intro { color: #f4f4f5; background: #18181b; }
.spotlight { color: #f8f7ff; background: radial-gradient(ellipse at top right, #3c3674, #201e37 62%); border: 1px solid #4e4878; border-radius: 1rem; padding: 1rem 1.1rem .5rem; }
.spotlight-caption { color: #d7d0f5; font-weight: 700; font-size: .85rem; margin: .15rem .3rem .55rem; }
.spotlight a { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: .65rem; color: inherit; min-height: 3.25rem; border-top: 1px solid #5c5777; padding: .55rem .3rem; text-decoration: none; line-height: 1.35; font-weight: 650; }
.spotlight a:hover { text-decoration: underline; }
.spotlight-index { color: #d0bfff; font-variant-numeric: tabular-nums; font-size: .78rem; }
.spotlight small { display: block; color: #d7d0f5; font-weight: 500; font-size: .74rem; margin-top: .15rem; }
.spotlight strong { font-variant-numeric: tabular-nums; white-space: nowrap; }
.case { scroll-margin-top: 6.5rem; }
.case:target { outline: 2px solid #8277d1; outline-offset: 3px; }
.brand, .kind { margin: 0 0 .55rem; color: #46437c; font-weight: 750; font-size: .85rem; letter-spacing: .05em; }
h1 { margin: 0; line-height: 1.12; font-weight: 850; font-size: clamp(2.4rem, 7vw, 5rem); letter-spacing: -.035em; }
.pitch { margin-block: 1rem; font-size: clamp(1.05rem, 2vw, 1.25rem); line-height: 1.65; }
.actions { display: flex; flex-wrap: wrap; gap: .65rem; margin-top: 1.2rem; }
a { color: #393675; font-weight: 750; text-underline-offset: .22em; text-decoration: underline; }
a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.actions a { display: inline-flex; align-items: center; min-height: 44px; border: 1px solid currentColor; border-radius: .65rem; padding: .55rem .85rem; text-decoration: none; }
.actions .primary { color: white; background: #3e3a80; border-color: #3e3a80; }
.actions .primary:focus-visible { outline-color: #3e3a80; }
.cases { margin-top: clamp(2rem, 4vw, 3.25rem); scroll-margin-top: 6.5rem; }
.cases h2 { font-size: 1.55rem; margin: 0 0 .8rem; font-weight: 800; }
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.case { display: flex; flex-direction: column; align-items: flex-start; border: 1px solid #dedee7; background: #fff; color: #18181b; border-radius: .9rem; padding: clamp(1rem, 2vw, 1.35rem); }
.case h3 { margin: 0; font-size: 1.18rem; font-weight: 800; }
.case dl { display: grid; gap: .65rem; margin-block: .9rem 1rem; font-size: .92rem; line-height: 1.55; }
.case dt { font-weight: 760; }
.case dd { margin: .1rem 0 0; }
.case a { margin-top: auto; display: inline-flex; align-items: center; gap: .3rem; min-height: 44px; }
html.dark .case { color: #f4f4f5; background: #191922; border-color: #393746; }
html.dark .brand, html.dark .kind, html.dark .actions a, html.dark .case a { color: #c9c2ff; }
html.dark .actions .primary { background: #c9c2ff; border-color: #c9c2ff; color: #201d42; }
html.dark .actions .primary:focus-visible { outline-color: #c9c2ff; }
@media (max-width: 820px) { .hero, .cards { grid-template-columns: 1fr; } }
@media (max-width: 500px) { .recruiter { width: calc(100% - 2rem); } }
</style>
