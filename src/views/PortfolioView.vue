<script setup lang="ts">
import { trackEvent } from '@/composables/useAnalytics'
import { frontendWorks, workPaths, type WorkSlug } from '@/data/frontendWorks'
import RecruiterOverview from '@/components/sections/RecruiterOverview.vue'
import HomeProfileSections from '@/components/sections/HomeProfileSections.vue'
import { blogPosts } from '@/data/blog'


const featuredWorks = frontendWorks.slice(0, 2)
const otherWorks = frontendWorks.slice(2)
const details: Record<WorkSlug, string> = {
  'patient-journey': '把治療時間軸、檢驗與影像放進同一個病患工作台。四格影像視窗可獨立切換，便於並排查看。',
  hms: '切換病區與班次，床位表與排班合計同步更新。',
  iboxpost: '從會員登入、地址驗證到寄件查詢，以及營運人員使用的後台。',
  'maia-inference': '模型選擇、檔案上傳與影像預覽。',
  'gene-rule': '病患資料查詢與規則瀏覽。',
  'demi-studio': '攝影品牌網站、作品集與內容管理。',
  dayform: '居家選物電商、優惠活動與綠界測試結帳。',
  'night-parcel': '單鍵飛行、星郵收集與逐步加快的夜港航線。',
  'little-days': '用月份數字拼貼照片，製作寶寶第一年的紀念卡。',
  postroom: 'Threads 內容日曆、AI 撰稿、背景排程與成效整理。',
  'last-train': '用滾動走過六節深夜車廂，讓角色步伐與窗外事件同步。',
  'last-ride': '從熱鬧遊樂園走到閉園後的五幕恐怖故事。',
  'investigator-archive': 'COC 第七版創卡、技能點分配與團務工作台。',
}
</script>

<template>
  <div class="home-surface">
  <RecruiterOverview />

  <nav class="home-frame profile-nav" aria-label="首頁內容">
    <RouterLink to="/portfolio#career">職涯時間軸</RouterLink>
    <RouterLink to="/portfolio#skills">技能專區</RouterLink>
    <RouterLink to="/portfolio#testimonials">合作方式</RouterLink>
  </nav>
  <HomeProfileSections>
    <template #career-card>
        <div class="profile-board" aria-labelledby="profile-title">
          <div class="profile-monogram" aria-hidden="true">JR.</div>
          <div class="profile-board-copy">
            <h2 id="profile-title">Jr Jim <span>Frontend Engineer × AI Product Builder</span></h2>
            <dl>
              <div><dt>開發領域</dt><dd>醫療、物流與企業系統</dd></div>
              <div><dt>主要技術</dt><dd>Vue、TypeScript、REST API</dd></div>
              <div><dt>近期方向</dt><dd>前端重構與 AI 工具開發</dd></div>
            </dl>
          </div>
        </div>
    </template>
  </HomeProfileSections>

  <section id="enterprise" class="home-frame work-section">
    <header class="section-header">
      <h2>精選作品</h2>
      <RouterLink to="/works" class="text-link">更多案例 <span aria-hidden="true">↗</span></RouterLink>
    </header>

    <div class="work-grid">
      <article v-for="work in featuredWorks" :key="work.slug" class="work-card" :class="'card-' + work.slug">
        <div class="card-media">
          <img :src="'/case-previews/' + work.slug + '.jpg'" :alt="work.title + '展示畫面'" width="1440" height="810" loading="lazy">
        </div>
        <div class="card-body">
          <p class="work-area">{{ work.area }}</p>
          <h3>{{ work.title }}</h3>
          <p class="work-description">{{ details[work.slug] }}</p>
          <div class="card-links">
            <a :href="workPaths(work.slug).fullDemo" target="_blank" rel="noopener" :aria-label="'查看專案：' + work.title + '（另開分頁）'" class="text-link" @click="trackEvent('project_open', { project_slug: work.slug })">查看專案 <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </article>
    </div>

    <ul class="work-index">
      <li v-for="work in otherWorks" :key="work.slug">
        <a :href="workPaths(work.slug).fullDemo" target="_blank" rel="noopener" :aria-label="'查看專案：' + work.title + '（另開分頁）'" class="index-row" @click="trackEvent('project_open', { project_slug: work.slug })">
          <span class="index-title">{{ work.title }}</span>
          <span class="index-description">{{ details[work.slug] }}</span>
          <span class="index-arrow" aria-hidden="true">↗</span>
        </a>
      </li>
    </ul>
  </section>

  <div class="home-frame profile-grid">
    <section id="about">
      <h2>關於與履歷</h2>
      <p>查看個人介紹、工作經歷與學歷。</p>
      <RouterLink to="/resume" class="text-link">看工作經歷 <span aria-hidden="true">↗</span></RouterLink>
    </section>
    <section id="ai-products">
      <h2>AI 產品</h2>
      <p>查看我獨立開發的 AI 工具，以及各產品目前的功能與體驗方式。</p>
      <RouterLink to="/products" class="text-link">瀏覽 AI 產品 <span aria-hidden="true">↗</span></RouterLink>
    </section>
    <section id="interview-practice">
      <h2>前端面試練習</h2>
      <p>複習前端技術、專案面談和 JavaScript 實作。先答再看解析，也能下載 MP3 收聽。</p>
      <RouterLink to="/interview-practice" class="text-link">開啟面試題庫 <span aria-hidden="true">↗</span></RouterLink>
    </section>
  </div>
  <section id="contact" class="home-frame contact-section">
    <div class="contact-band">
      <h2>有前端專案想討論？</h2>
      <RouterLink to="/contact" class="hero-button">聯絡合作 <span aria-hidden="true">↗</span></RouterLink>
    </div>
  </section>
  <section id="blog" class="home-frame work-section">
    <header class="section-header">
      <h2>相關筆記</h2>
      <RouterLink to="/articles" class="text-link">全部筆記 <span aria-hidden="true">↗</span></RouterLink>
    </header>
    <ul class="work-index">
      <li v-for="post in blogPosts.slice(0, 4)" :key="post.id">
        <RouterLink :to="'/articles/' + post.id" class="index-row">
        <div>
          <p class="work-area">{{ post.category }}</p>
          <h3 class="index-title">{{ post.title }}</h3>
        </div>
        <p class="index-description">{{ post.excerpt }}</p>
          <span class="index-arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </li>
    </ul>
  </section>
  </div>
</template>

<style scoped>
.home-frame { width: min(100% - 3rem, 80rem); margin-inline: auto; }
.home-surface { background: #f7f7f5; color: #171925; }
:global(.dark .home-surface) { background: #0b0b0d; color: #f4f3f6; }
.card-links { display: flex; flex-wrap: wrap; align-items: center; gap: .8rem 1.4rem; }
.hero-button { display: inline-flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .86rem 1.25rem; border-radius: 99rem; background: #e6c776; color: #1b1710; font-weight: 800; transition: background .2s, transform .2s; }
.hero-button:hover { background: #f4db9a; transform: translateY(-2px); }
.profile-monogram { display: grid; place-items: center; border-right: 1px solid #d4af3770; color: #e6c776; font: 700 clamp(2.9rem, 8vw, 6rem) Georgia, serif; letter-spacing: -.1em; padding-right: .12em; }
.profile-board { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); max-width: 39rem; margin: 2rem auto 0; overflow: hidden; border-radius: 1.45rem; background: #0d1117; color: #f7f7f5; border: 1px solid #d4af3759; box-shadow: 0 14px 35px #0d111730; }
.profile-board-copy { padding: clamp(1rem, 2.5vw, 2rem); }
.profile-board h2 { font-size: clamp(1.35rem, 3vw, 2.5rem); font-weight: 800; }
.profile-board h2 span { display: block; color: #e6c776; font-size: .82rem; }
.profile-board dl { margin-top: 1.15rem; }
.profile-board dl > div { border-top: 1px solid #d4af3750; padding-block: .63rem; }
.profile-board dt { color: #d5bd86; font-size: .75rem; }
.profile-board dd { margin: .18rem 0 0; font-size: .88rem; }
.card-media img { display: block; width: 100%; height: auto; }
.profile-nav { display: flex; flex-wrap: wrap; gap: .4rem 1.5rem; padding-block: 1.35rem .65rem; }
.profile-nav a { font-size: 1.05rem; font-weight: 700; padding-block: .55rem; }
.profile-nav a:hover { text-decoration: underline; text-underline-offset: .3em; }
.work-section { padding-block: clamp(2.75rem, 5vw, 5.25rem); }
.section-header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .6rem 1rem; padding-bottom: 1.1rem; border-bottom: 1px solid var(--home-line); }
.section-header h2, .contact-band h2 { font-size: clamp(1.8rem, 3.5vw, 3.2rem); font-weight: 800; letter-spacing: -.055em; }
.work-section, .profile-grid { --home-line: #30244838; --home-muted: #555264; --home-link: #443797; }
:global(.dark .work-section), :global(.dark .profile-grid) { --home-line: #baa9ef35; --home-muted: #cbc5d8; --home-link: #c6baf8; }
.text-link { color: var(--home-link); font-weight: 750; }
.text-link:hover { text-decoration: underline; text-underline-offset: .25em; }
.work-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1rem, 2.8vw, 2.5rem); align-items: start; margin-top: 1.6rem; }
.work-card { min-width: 0; }
.card-media { display: block; overflow: hidden; padding: clamp(.8rem, 2.1vw, 1.85rem); background: #e8e6f2; border-radius: 1.35rem; border: 1px solid #4a39682b; }
.card-iboxpost .card-media { background: #eeeaf6; }
:global(.dark .card-demi-studio .card-media) { background: #252334; }
:global(.dark .card-iboxpost .card-media) { background: #302741; }
.card-media img { border-radius: .35rem; box-shadow: 0 10px 23px #1c213335; transition: transform .25s; }
.work-card:focus-within .card-media img { transform: scale(1.025); }
.card-body { padding-block: 1rem 1.5rem; }
.work-area { color: var(--home-muted); font-size: .82rem; font-weight: 650; }
.work-card h3 { margin-top: .3rem; font-size: clamp(1.4rem, 2.2vw, 2rem); font-weight: 800; }
.work-description { color: var(--home-muted); line-height: 1.65; margin-block: .4rem .8rem; }
.card-links { font-size: .9rem; }
.work-index { border-top: 1px solid var(--home-line); }
.index-row { display: grid; grid-template-columns: minmax(10rem, .62fr) 1.38fr auto; align-items: center; gap: .8rem 1.25rem; padding: 1rem .4rem; border-bottom: 1px solid var(--home-line); transition: background .2s; }
.index-row:hover { background: #8193ff20; }
.index-title { font-size: 1.05rem; font-weight: 800; }
.index-description { color: var(--home-muted); font-size: .88rem; line-height: 1.65; }
.index-arrow { color: var(--home-link); font-size: 1.3rem; }
.profile-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-block: 1px solid var(--home-line); }
.profile-grid section { padding: 1.75rem clamp(0rem, 2.5vw, 2.1rem) 1.75rem 0; }
.profile-grid section + section { padding-left: clamp(1rem, 2.5vw, 2.1rem); border-left: 1px solid var(--home-line); }
.profile-grid h2 { font-size: 1.4rem; font-weight: 800; }
.profile-grid p { margin-block: .4rem .8rem; color: var(--home-muted); line-height: 1.75; }
.contact-section { padding-block: clamp(2.75rem, 5vw, 5rem); }
.contact-band { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; justify-content: space-between; padding: clamp(1.35rem, 4vw, 3.5rem); border-radius: 1.6rem; background: #201b37; color: #f7f7fa; }
@media (max-width: 600px) {
  .home-frame { width: calc(100% - 2rem); }
  .work-grid, .profile-grid { grid-template-columns: 1fr; }
  .profile-grid section + section { padding-left: 0; border-top: 1px solid var(--home-line); border-left: 0; }
  .index-row { grid-template-columns: 1fr auto; gap: .25rem .6rem; }
  .index-description { grid-row: 2; }
  .index-arrow { grid-column: 2; grid-row: 1 / span 2; }
}
@media (prefers-reduced-motion: reduce) {
  .hero-button, .card-media img, .index-row { transition: none; }
}
</style>
