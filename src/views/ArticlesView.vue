<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PortfolioPageHead from '@/components/layout/PortfolioPageHead.vue'
import { pageNumber, pageWindow } from '@/utils/portfolioPages'
import { useRoute, useRouter } from 'vue-router'
import { blogPosts } from '@/data/blog'
import { noteDetails } from '@/data/noteDetails'

const props = defineProps<{ id?: string }>()
const route = useRoute()
const router = useRouter()
const post = computed(() => blogPosts.find(item => item.id === props.id))
const groups = [...new Set(blogPosts.map(item => item.category))]
const notes = blogPosts
const details = computed(() => post.value ? noteDetails[post.value.id] : undefined)
const category = computed(() => groups.find(group => group === route.query.category))
const queryText = (value: unknown) => typeof value === 'string' ? value.trim().slice(0,80) : ''
const submittedSearch = computed(() => queryText(route.query.q))
const search = ref(submittedSearch.value)
watch(() => route.query.q, value => { search.value = queryText(value) })
const filtered = computed(() => {
  const terms = submittedSearch.value.normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean)
  return notes.filter(item => {
    if (category.value && item.category !== category.value) return false
    const text = (item.title+' '+item.excerpt+' '+item.category).normalize('NFKC').toLowerCase()
    return terms.every(term=>text.includes(term))
  })
})
const pageSize = 6
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const currentPage = computed(() => pageNumber(route.query.page,totalPages.value))
const pager = computed(() => pageWindow(currentPage.value,totalPages.value))
const visibleNotes = computed(() => filtered.value.slice((currentPage.value - 1) * pageSize, currentPage.value * pageSize))
const relatedNotes = computed(() => {
  const active = post.value
  if (!active) return []
  return active.relatedNotes?.map(id => blogPosts.find(item => item.id === id)).filter(item => item !== undefined)
    ?? notes.filter(item => item.id !== active.id && item.category === active.category).slice(0, 3)
})
function listLink(group?: string, page = 1, q = submittedSearch.value, jump = false) {
  return { path:'/articles', query:{ category:group, q:q||undefined, page:page>1?String(page):undefined }, hash:jump?'#notes-list':'' }
}
function setCategory(event:Event) {
  void router.push(listLink((event.target as HTMLSelectElement).value||undefined,1))
}
</script>

<template>
  <section class="portfolio-frame portfolio-frame--read py-8 sm:py-12">
    <template v-if="!id">
      <PortfolioPageHead eyebrow="工程知識庫" title="相關筆記" description="依題材尋找技術文章、架構比較和專案實作筆記。可同時使用分類和關鍵字。">
        <RouterLink to="/works" class="portfolio-head-action">查看作品案例 →</RouterLink>
      </PortfolioPageHead>
      <div id="notes-list" class="portfolio-list-toolbar mt-6 scroll-mt-24">
        <form class="flex min-w-0 flex-wrap items-center gap-2" @submit.prevent="router.push(listLink(category,1,queryText(search)))">
          <label for="notes-search" class="font-semibold">搜尋筆記</label>
          <input id="notes-search" v-model="search" type="search" maxlength="80" placeholder="例如 PostgreSQL、Vue" class="min-h-11 max-w-full rounded-lg border border-zinc-400 bg-white px-3 dark:border-zinc-600 dark:bg-zinc-900">
          <button class="portfolio-head-action" type="submit">搜尋</button>
        </form>
        <RouterLink v-if="submittedSearch || category" :to="listLink(undefined,1,'')" class="portfolio-head-action">清除篩選</RouterLink>
        <p role="status" class="portfolio-list-status">共 {{ filtered.length }} 篇<span v-if="filtered.length"> · 第 {{ currentPage }}／{{ totalPages }} 頁</span></p>
      </div>
      <nav aria-label="筆記分類" class="my-4 hidden flex-wrap gap-2 sm:flex">
        <RouterLink v-for="group in [undefined,...groups]" :key="group??'all'" :to="listLink(group)"
          :aria-current="category===group?'true':undefined" class="portfolio-filter-chip">{{ group??'全部' }}</RouterLink>
      </nav>
      <label class="my-4 block font-semibold sm:hidden" for="notes-category">筆記分類
        <select id="notes-category" :value="category??''" class="mt-1 block min-h-11 w-full rounded-lg border border-zinc-400 bg-white px-3 dark:border-zinc-600 dark:bg-zinc-900" @change="setCategory">
          <option value="">全部</option><option v-for="group in groups" :key="group" :value="group">{{ group }}</option>
        </select>
      </label>
      <p v-if="!visibleNotes.length" class="portfolio-card p-5">找不到符合條件的筆記。可換關鍵字，或清除篩選。</p>
      <ul v-else class="grid gap-3 sm:grid-cols-2">
        <li v-for="item in visibleNotes" :key="item.id" class="portfolio-card">
          <RouterLink :to="'/articles/' + item.id" class="group flex h-full items-start justify-between gap-3 rounded-[inherit] p-4 hover:text-indigo-700 sm:p-5 dark:hover:text-indigo-300">
            <div class="min-w-0"><p class="text-sm font-semibold text-indigo-700 dark:text-indigo-300">{{ item.category }}</p><h2 class="mt-1 text-lg font-bold">{{ item.title }}</h2><p class="mt-2 leading-7 break-words text-zinc-600 dark:text-zinc-300">{{ item.excerpt }}</p></div>
            <span aria-hidden="true" class="shrink-0">→</span>
          </RouterLink>
        </li>
      </ul>
      <nav v-if="totalPages > 1" aria-label="筆記頁碼" class="portfolio-pager mt-6">
        <RouterLink v-if="currentPage>1" :to="listLink(category,currentPage-1,submittedSearch,true)">← 上一頁</RouterLink>
        <span v-else class="portfolio-pager-disabled" aria-disabled="true">← 上一頁</span>
        <RouterLink v-for="page in pager" :key="page" :to="listLink(category,page,submittedSearch,true)" :aria-current="page===currentPage?'page':undefined" :aria-label="'第 '+page+' 頁'" class="portfolio-page-number">{{ page }}</RouterLink>
        <span class="text-sm tabular-nums sm:hidden">{{ currentPage }}／{{ totalPages }}</span>
        <RouterLink v-if="currentPage<totalPages" :to="listLink(category,currentPage+1,submittedSearch,true)">下一頁 →</RouterLink>
        <span v-else class="portfolio-pager-disabled" aria-disabled="true">下一頁 →</span>
      </nav>
    </template>
    <template v-else>
      <RouterLink to="/articles" class="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">← 全部筆記</RouterLink>
      <article v-if="post" class="mt-8">
        <PortfolioPageHead :eyebrow="post.category" :title="post.title" :description="post.excerpt" compact>
          <a v-if="post.download" :href="post.download.url" download class="portfolio-head-action">{{ post.download.label }} <span aria-hidden="true">↓</span></a>
        </PortfolioPageHead>
        <figure v-if="details?.image" class="mt-7 max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <img :src="details.image" :alt="post.title + '的實際專案介面'" class="block w-full" width="1440" height="960" style="height: auto">
          <figcaption class="px-4 py-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{{ details.caption }}</figcaption>
        </figure>
        <aside v-if="details" aria-label="這篇筆記的重點" class="mt-7 max-w-3xl rounded-xl border-l-4 border-indigo-600 bg-indigo-50 px-5 py-4 dark:border-indigo-300 dark:bg-indigo-950/60">
          <h2 class="text-base font-bold text-indigo-800 dark:text-indigo-200">核心觀念</h2>
          <p class="mt-1 text-xl font-bold leading-relaxed text-zinc-900 dark:text-white">{{ details.key }}</p>
        </aside>
        <nav aria-label="筆記目錄" class="mt-6 max-w-3xl rounded-2xl bg-indigo-50 p-5 dark:bg-indigo-950/60">
          <h2 class="font-bold">筆記目錄</h2>
          <ol class="mt-3 list-decimal space-y-2 pl-5">
            <li v-for="(section, index) in post.sections" :key="section.heading">
              <RouterLink :to="{ path: route.path, hash: '#note-' + (index + 1) }" class="underline underline-offset-4">{{ section.heading }}</RouterLink>
            </li>
            <li v-if="details"><RouterLink :to="{ path: route.path, hash: '#note-practice' }" class="underline underline-offset-4">{{ details.closingHeading ?? '做完後的反思' }}</RouterLink></li>
          </ol>
        </nav>
        <section v-for="(section, index) in post.sections" :id="'note-' + (index + 1)" :key="section.heading" class="mt-8 max-w-3xl border-l-2 border-indigo-200 pl-4 dark:border-indigo-800">
          <h2 class="text-xl font-bold sm:text-2xl">{{ section.heading }}</h2>
          <p class="mt-3 text-base leading-8 text-zinc-700 sm:text-lg sm:leading-9 dark:text-zinc-300">{{ section.body }}</p>
          <figure v-if="section.diagram" class="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-800 dark:bg-indigo-950/30 sm:p-5">
            <figcaption class="mb-3 text-sm font-bold text-indigo-900 dark:text-indigo-200">{{ section.diagram.caption }}</figcaption>
            <ol class="m-0 grid gap-2 p-0 sm:grid-cols-2">
              <li v-for="(step, stepIndex) in section.diagram.steps" :key="step" class="flex gap-3 rounded-lg bg-white px-3 py-3 text-sm leading-6 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                <span aria-hidden="true" class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-950 dark:bg-indigo-800 dark:text-white">{{ stepIndex + 1 }}</span>
                <span>{{ step }}</span>
              </li>
            </ol>
          </figure>
          <figure v-if="section.chart" class="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900 sm:p-5">
            <figcaption class="mb-4 text-sm font-bold text-zinc-900 dark:text-zinc-100">{{ section.chart.caption }}（{{ section.chart.unit }}）</figcaption>
            <ul class="space-y-4">
              <li v-for="bar in section.chart.bars" :key="bar.label">
                <div class="mb-1 flex items-baseline justify-between gap-2 text-sm leading-6 text-zinc-800 dark:text-zinc-100">
                  <span>{{ bar.label }}</span><span class="shrink-0 font-semibold tabular-nums">{{ bar.value.toFixed(2) }}</span>
                </div>
                <div aria-hidden="true" class="h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                  <div class="h-full rounded-full" :class="bar.kind === 'observed' ? 'bg-indigo-600 dark:bg-indigo-400' : 'bg-teal-700 dark:bg-teal-400'" :style="{ width: (bar.value / section.chart.max * 100) + '%' }"></div>
                </div>
              </li>
            </ul>
          </figure>
          <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mt-3 text-base leading-8 text-zinc-700 sm:text-lg sm:leading-9 dark:text-zinc-300">{{ paragraph }}</p>
          <div v-if="section.table" class="mt-4 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700">
            <table class="w-full border-collapse text-left text-sm leading-relaxed sm:text-base">
              <caption class="border-b border-zinc-200 px-3 py-2 text-left font-semibold dark:border-zinc-700">{{ section.table.caption }}</caption>
              <thead class="bg-indigo-50 dark:bg-indigo-950/60">
                <tr>
                  <th v-for="column in section.table.columns" :key="column" scope="col" class="px-2.5 py-2.5 font-semibold sm:px-4">{{ column }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in section.table.rows" :key="row[0]" class="border-t border-zinc-200 even:bg-zinc-100/60 dark:border-zinc-700 dark:even:bg-zinc-900">
                  <th scope="row" class="px-2.5 py-2.5 font-semibold sm:px-4">{{ row[0] }}</th>
                  <td v-for="(cell, columnIndex) in row.slice(1)" :key="columnIndex" class="px-2.5 py-2.5 align-top sm:px-4">{{ cell }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p v-for="paragraph in section.afterTable" :key="paragraph" class="mt-3 text-base leading-8 text-zinc-700 sm:text-lg sm:leading-9 dark:text-zinc-300">{{ paragraph }}</p>
        </section>
        <figure v-if="details" class="mt-9 max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <img :src="'/article-images/' + post.id + '-flow.jpg'" :alt="'開發議題：' + details.steps.join('、')" class="block h-auto w-full" width="1200" height="526" loading="lazy">
          <figcaption class="bg-zinc-50 px-4 py-3 text-sm leading-6 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            {{ details.steps.join(' · ') }}
          </figcaption>
        </figure>
        <aside v-if="details" aria-label="注意事項" class="mt-7 max-w-3xl rounded-xl border-l-4 border-amber-600 bg-amber-50 px-5 py-4 text-zinc-900 dark:border-amber-400 dark:bg-amber-950/60 dark:text-zinc-50">
          <h2 class="text-base font-bold text-amber-900 dark:text-amber-200">實作注意</h2>
          <p class="mt-1 text-lg font-semibold leading-relaxed">{{ details.alert }}</p>
        </aside>
        <section v-if="details" id="note-practice" class="mt-9 max-w-3xl border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <h2 class="text-2xl font-bold sm:text-3xl">{{ details.closingHeading ?? '做完後的反思' }}</h2>
          <p v-for="paragraph in details.practice" :key="paragraph" class="mt-4 text-base leading-8 text-zinc-700 sm:text-lg sm:leading-9 dark:text-zinc-300">{{ paragraph }}</p>
        </section>
        <aside v-if="post.related || post.sources?.length || relatedNotes.length" class="mt-10 max-w-3xl rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
          <h2 class="font-bold">延伸閱讀</h2>
          <ul class="mt-3 space-y-3 text-indigo-700 dark:text-indigo-300">
            <li v-if="post.related"><RouterLink :to="post.related.to" class="underline underline-offset-4">{{ post.related.label }} →</RouterLink></li>
            <li v-for="note in relatedNotes" :key="note.id"><RouterLink :to="'/articles/' + note.id" class="underline underline-offset-4">{{ note.title }} →</RouterLink></li>
            <li v-for="source in post.sources" :key="source.url"><a :href="source.url" class="underline underline-offset-4">{{ source.label }} ↗</a></li>
          </ul>
        </aside>
      </article>
      <h1 v-else class="mt-8 text-3xl font-bold">找不到這篇筆記</h1>
    </template>
  </section>
</template>
