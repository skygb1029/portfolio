<script setup lang="ts">
import { computed, ref } from 'vue'
import { frontendWorks, workAccess, workAccessLabels, workPaths, type WorkAccess } from '@/data/frontendWorks'
import { featuredCases, featuredWorkSlugs } from '@/data/portfolioHighlights'
import { labPath } from '@/features/interview/labLinks'
import { trackEvent } from '@/composables/useAnalytics'

const moreWorks = frontendWorks.filter(work => !featuredWorkSlugs.has(work.slug))
const accessFilter = ref<'all' | WorkAccess>('all')
const search = ref('')
const accessOptions = Object.entries(workAccessLabels).filter(([kind]) =>
  moreWorks.some(work => workAccess(work.slug).kind === kind),
)
const normalizedSearch = computed(() => search.value.trim().toLocaleLowerCase())
const visibleWorks = computed(() => moreWorks.filter(work => {
  const access = workAccess(work.slug)
  const matchesAccess = accessFilter.value === 'all' || access.kind === accessFilter.value
  const keywords = [work.title, work.slug, work.area, work.summary].join(' ').toLocaleLowerCase()
  return matchesAccess && keywords.includes(normalizedSearch.value)
}))
function resetFilters() {
  search.value = ''
  accessFilter.value = 'all'
}
</script>

<template>
  <section class="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">作品案例</h1>
    <p class="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
      從物流寄件到醫療工作流程，這裡記錄我負責的前端介面、資料整合與互動。可直接體驗的作品、示範資料與需要授權的功能會分開標示。
    </p>
    <RouterLink to="/portfolio" class="mt-3 inline-flex min-h-11 items-center font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300">查看職涯與作品集總覽 →</RouterLink>

    <section id="featured-cases" class="mt-10" aria-labelledby="featured-cases-title">
      <h2 id="featured-cases-title" class="text-2xl font-bold tracking-tight sm:text-3xl">精選工程案例</h2>
      <ul class="mt-5 grid gap-4 md:grid-cols-3">
        <li v-for="item in featuredCases" :key="item.path" class="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <img v-if="'image' in item" :src="item.image" alt="" width="1440" height="810" loading="lazy"
            class="aspect-[16/9] w-full border-b border-zinc-200 object-cover dark:border-zinc-800">
          <div v-else class="grid aspect-[16/9] content-center justify-items-center gap-1 bg-indigo-100 px-3 text-indigo-950 dark:bg-indigo-950 dark:text-indigo-100">
            <p class="text-sm font-semibold">{{ item.metric.label }}</p>
            <p class="flex flex-wrap items-baseline justify-center gap-x-3 text-3xl font-bold tabular-nums sm:text-4xl">
              <span>{{ item.metric.from }}</span><span>→</span><span>{{ item.metric.to }}</span>
            </p>
            <p class="text-sm">固定合成資料的重構比較</p>
          </div>
          <div class="flex flex-1 flex-col p-5">
            <p class="text-sm font-semibold text-indigo-700 dark:text-indigo-300">{{ item.capability }}</p>
            <h3 class="mt-1 text-xl font-bold">{{ item.title }}</h3>
            <p class="mt-2 leading-7 text-zinc-700 dark:text-zinc-200">{{ item.description }}</p>
            <p class="mt-3 mb-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{{ item.verify }}</p>
            <div class="mt-auto flex flex-wrap items-center gap-x-4">
              <RouterLink :to="item.path" :aria-label="'閱讀案例 · ' + item.title" class="inline-flex min-h-11 items-center font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300">閱讀案例</RouterLink>
              <RouterLink :to="item.demo" class="inline-flex min-h-11 items-center font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300">{{ item.demoLabel }} <span class="ml-1" aria-hidden="true">→</span></RouterLink>
            </div>
          </div>
        </li>
      </ul>
    </section>

    <section class="work-panel mt-8" aria-labelledby="portfolio-labs">
      <h2 id="portfolio-labs" class="text-xl font-bold">從考題到實作</h2>
      <p class="mt-2 work-note">把前端筆試做成互動練習。可以改測資、切換版面、查看 Vue 生命週期，也能觀察伺服器渲染和水合。</p>
      <RouterLink :to="labPath" class="mt-2 inline-flex min-h-11 items-center font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300">打開面試實作室 →</RouterLink>
    </section>

    <section class="mt-12" aria-labelledby="more-works-title">
    <h2 id="more-works-title" class="text-2xl font-bold tracking-tight sm:text-3xl">更多作品</h2>
    <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <label for="work-search" class="text-sm font-semibold">搜尋更多作品</label>
      <input id="work-search" v-model="search" type="search" placeholder="例如 COC 或發文間" class="min-h-11 w-full max-w-56 rounded-lg border border-zinc-400 bg-white px-3 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100">
      <label for="work-access-filter" class="text-sm font-semibold">依體驗方式篩選</label>
      <select id="work-access-filter" v-model="accessFilter" class="min-h-11 max-w-full rounded-lg border border-zinc-400 bg-white px-3 text-zinc-900 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100">
        <option value="all">全部作品</option>
        <option v-for="[kind, label] in accessOptions" :key="kind" :value="kind">{{ label }}</option>
      </select>
      <p role="status" class="text-sm text-zinc-600 dark:text-zinc-300">顯示 {{ visibleWorks.length }} 件作品</p>
    </div>
    <div v-if="!visibleWorks.length" class="mt-5 rounded-xl border border-zinc-300 p-4 dark:border-zinc-700">
      <p>沒有符合目前條件的作品。</p>
      <button type="button" class="min-h-11 font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300" @click="resetFilters">清除搜尋與篩選</button>
    </div>
    <ul v-else class="mt-5 grid gap-4 sm:grid-cols-2">
      <li v-for="work in visibleWorks" :key="work.slug" class="motion-card overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <img :src="'/case-previews/' + work.slug + '.jpg'" :alt="work.title + '展示畫面'" width="1440" height="810" loading="lazy" class="aspect-video w-full border-b border-zinc-200 object-cover dark:border-zinc-800">
        <div class="p-6">
          <p class="text-sm font-medium text-indigo-700 dark:text-indigo-300">{{ work.area }}</p>
          <h3 class="mt-2 text-2xl font-semibold">{{ work.title }}</h3>
          <p class="mt-3 inline-flex rounded-full bg-zinc-100 px-2.5 py-1 text-sm font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">{{ workAccessLabels[workAccess(work.slug).kind] }}</p>
          <p class="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">{{ work.summary }}</p>
          <p class="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{{ workAccess(work.slug).note }}</p>
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <RouterLink :to="workPaths(work.slug).case" class="rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold hover:border-indigo-600 dark:border-zinc-700 dark:hover:border-indigo-400">案例介紹</RouterLink>
            <a :href="workAccess(work.slug).href" target="_blank" rel="noopener" :aria-label="workAccess(work.slug).action + '：' + work.title + '（另開分頁）'" class="inline-flex items-center gap-2 rounded-full bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800" @click="trackEvent('project_open', { project_slug: work.slug })">
              {{ workAccess(work.slug).action }} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </li>
    </ul>
    </section>
  </section>
</template>
