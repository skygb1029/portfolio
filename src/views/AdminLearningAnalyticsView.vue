<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'
import { analyticsClientId, analyticsScope, loadGoogleOAuth } from '@/utils/gaReports'
import { learnLevels, learnTopics, lessonPath, lessons } from '@/features/learn/catalog'
import {
  addLearningCounts, emptyLearningCounts, learningPeriods,
  type LearningCounts, type LearningPeriod, type LearningReport,
} from '@/features/learn/learningStats'

const days = ref<LearningPeriod>(28)
const topic = ref('')
const level = ref('')
const secret = ref('')
const error = ref('')
const busy = ref(false)
const connecting = ref(false)
const report = shallowRef<LearningReport>()
const topics = Object.entries(learnTopics)
const levels = Object.entries(learnLevels)
const formatNumber = new Intl.NumberFormat('zh-TW')
const formatPercent = new Intl.NumberFormat('zh-TW', { style: 'percent', maximumFractionDigits: 1 })
const formatDate = new Intl.DateTimeFormat('zh-TW', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Taipei' })
const token = ref('')
let controller: AbortController | undefined
let disposed = false

const rows = computed(() => {
  if (!report.value) return []
  return lessons
    .filter(lesson => (!topic.value || lesson.topic === topic.value) && (!level.value || lesson.level === level.value))
    .map(lesson => ({ lesson, counts: report.value?.lessons[lesson.id] ?? emptyLearningCounts() }))
    .sort((a, b) => b.counts.practice_failed - a.counts.practice_failed
      || incomplete(b.counts) - incomplete(a.counts) || b.counts.opened - a.counts.opened)
})

const groups = computed(() => {
  const grouped = new Map<string, { label: string; counts: LearningCounts }>()
  for (const { lesson, counts } of rows.value) {
    const key = lesson.topic + ':' + lesson.level
    let group = grouped.get(key)
    if (!group) {
      group = { label: learnTopics[lesson.topic].label + ' · ' + learnLevels[lesson.level], counts: emptyLearningCounts() }
      grouped.set(key, group)
    }
    addLearningCounts(group.counts, counts)
  }
  return [...grouped.values()].sort((a, b) => b.counts.practice_failed - a.counts.practice_failed
    || incomplete(b.counts) - incomplete(a.counts))
})

const totals = computed(() => {
  const counts = emptyLearningCounts()
  for (const { counts: row } of rows.value) addLearningCounts(counts, row)
  return counts
})

const incomplete = (counts: LearningCounts) => counts.opened - counts.quiz_completed
const number = (value: number) => formatNumber.format(value)
const rate = (count: number, base: number) => base ? formatPercent.format(count / base) : '—'
const errorLabels = { timeout: '啟動逾時', load_error: '載入失敗', runtime_error: '初始化錯誤' } as const
const failureDetails = (counts: LearningCounts) => Object.entries(errorLabels)
  .filter(([key]) => counts.reasons[key as keyof typeof errorLabels])
  .map(([key, label]) => label + ' ' + number(counts.reasons[key as keyof typeof errorLabels]))
  .join(' · ')

async function refresh() {
  if (!token.value) return
  controller?.abort()
  const request = new AbortController()
  controller = request
  error.value = ''
  report.value = undefined
  busy.value = true
  try {
    const response = await fetch('/api/learning-analytics?days=' + days.value, {
      credentials: 'omit', headers: { Authorization: 'Bearer ' + token.value }, signal: request.signal,
    })
    if (response.status === 401) {
      token.value = ''
      throw new Error('讀取權限不足或已過期。請使用有本網站 GA4 讀取權限的 Google 帳戶重新連線，或輸入學習報表密鑰。')
    }
    if (!response.ok) throw new Error('學習統計目前無法讀取，請稍後重試。')
    report.value = await response.json() as LearningReport
  } catch (cause) {
    if (!request.signal.aborted) error.value = cause instanceof Error ? cause.message : '讀取失敗。'
  } finally {
    if (!request.signal.aborted) busy.value = false
  }
}

async function connectGoogle() {
  error.value = ''
  connecting.value = true
  try {
    const oauth = await loadGoogleOAuth()
    if (disposed) return
    const client = oauth.initTokenClient({
      client_id: analyticsClientId, scope: analyticsScope, include_granted_scopes: false,
      callback: response => {
        if (disposed) return
        connecting.value = false
        if (!response.access_token) { error.value = 'Google 未授予讀取權限。'; return }
        token.value = response.access_token
        void refresh()
      },
      error_callback: () => {
        connecting.value = false
        error.value = 'Google 授權視窗未完成，請再試一次。'
      },
    })
    client.requestAccessToken({ prompt: 'select_account' })
  } catch (cause) {
    connecting.value = false
    error.value = cause instanceof Error ? cause.message : '無法開啟 Google 授權。'
  }
}

function connectSecret() {
  token.value = secret.value.trim()
  secret.value = ''
  void refresh()
}

function disconnect() {
  controller?.abort()
  token.value = ''
  busy.value = false
  report.value = undefined
  error.value = ''
}

onBeforeUnmount(() => {
  disposed = true
  controller?.abort()
  token.value = ''
})
</script>

<template>
  <main class="stats">
    <nav class="stats-nav" aria-label="管理報表">
      <RouterLink to="/admin/ops">← 營運監控</RouterLink>
      <RouterLink to="/admin/analytics">GA4 流量報表</RouterLink>
    </nav>
    <header class="stats-heading">
      <h1>前端教學學習統計</h1>
      <p>查看各主題與難度的測驗完成率，找出容易卡住的課程與操作範例。</p>
    </header>
    <p v-if="error" class="stats-error" role="alert">{{ error }}</p>
    <section v-if="!token" class="stats-panel">
      <h2>連線管理報表</h2>
      <p>使用具有 Portfolio GA4 讀取權限的 Google 帳戶。</p>
      <button type="button" :disabled="connecting" @click="connectGoogle">{{ connecting ? '等待 Google 授權…' : '連線 Google 帳戶' }}</button>
      <details>
        <summary>使用學習報表密鑰</summary>
        <form class="stats-filters" @submit.prevent="connectSecret">
          <label>學習報表密鑰<input v-model="secret" type="password" required autocomplete="off"></label>
          <button type="submit">讀取報表</button>
        </form>
      </details>
    </section>
    <template v-else>
      <div class="stats-filters stats-panel">
        <div><label for="stats-days">期間</label>
          <select id="stats-days" v-model.number="days" @change="refresh">
            <option v-for="period in learningPeriods" :key="period" :value="period">近 {{ period }} 天</option>
          </select>
        </div>
        <div><label for="stats-topic">主題</label>
          <select id="stats-topic" v-model="topic">
            <option value="">所有主題</option>
            <option v-for="[key, item] in topics" :key="key" :value="key">{{ item.label }}</option>
          </select>
        </div>
        <div><label for="stats-level">難度</label>
          <select id="stats-level" v-model="level">
            <option value="">所有難度</option>
            <option v-for="[key, label] in levels" :key="key" :value="key">{{ label }}</option>
          </select>
        </div>
        <button type="button" :disabled="busy" @click="refresh">重新整理</button>
        <button type="button" @click="disconnect">中斷連線</button>
      </div>
      <p v-if="busy" role="status">正在讀取統計…</p>
      <template v-if="report">
        <p class="stats-period">{{ formatDate.format(new Date(report.from)) }} 至 {{ formatDate.format(new Date(report.through)) }}（台灣時間）</p>
        <div class="stats-summary">
          <section class="stats-panel"><h2>課程開啟</h2><strong>{{ number(totals.opened) }}</strong><p>每次閱覽計一次</p></section>
          <section class="stats-panel"><h2>測驗完成率</h2><strong>{{ rate(totals.quiz_completed, totals.opened) }}</strong><p>{{ number(totals.quiz_completed) }} 次答對 · {{ number(incomplete(totals)) }} 次未完成</p></section>
          <section class="stats-panel"><h2>範例啟動失敗率</h2><strong>{{ rate(totals.practice_failed, totals.practice_started) }}</strong><p>{{ number(totals.practice_failed) }} 次失敗 / {{ number(totals.practice_started) }} 次啟動</p></section>
        </div>
        <p class="stats-method">完成率以課程開啟次數為分母，同次閱覽答對只計一次。範例失敗率以頁內範例啟動次數為分母。分母為零時顯示「—」。</p>
        <p v-if="!totals.opened" role="status">這個篩選範圍目前沒有課程閱覽紀錄。</p>
        <template v-for="section in [
          { id: 'groups', title: '主題與難度', items: groups },
          { id: 'lessons', title: '各堂課程', items: rows.map(({ lesson, counts }) => ({ label: lesson.title, to: lessonPath(lesson), counts })) },
        ]" :key="section.id">
          <section class="stats-panel stats-section" :aria-labelledby="section.id">
            <h2 :id="section.id">{{ section.title }}</h2>
            <div class="stats-table" tabindex="0" :aria-label="section.title">
              <table :aria-labelledby="section.id">
                <thead><tr><th scope="col">{{ section.id === 'groups' ? '主題與難度' : '課程' }}</th><th scope="col">開啟</th><th scope="col">答對</th><th scope="col">未完成</th><th scope="col">完成率</th><th scope="col">範例啟動</th><th scope="col">範例失敗</th><th scope="col">失敗率</th></tr></thead>
                <tbody>
                  <tr v-for="item in section.items" :key="item.label">
                    <th scope="row"><RouterLink v-if="'to' in item" :to="item.to">{{ item.label }}</RouterLink><template v-else>{{ item.label }}</template></th>
                    <td>{{ number(item.counts.opened) }}</td><td>{{ number(item.counts.quiz_completed) }}</td><td>{{ number(incomplete(item.counts)) }}</td>
                    <td>{{ rate(item.counts.quiz_completed, item.counts.opened) }}</td><td>{{ number(item.counts.practice_started) }}</td>
                    <td>{{ number(item.counts.practice_failed) }}<small v-if="item.counts.practice_failed">{{ failureDetails(item.counts) }}</small></td>
                    <td>{{ rate(item.counts.practice_failed, item.counts.practice_started) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </template>
      </template>
    </template>
  </main>
</template>

<style scoped>
.stats { max-width: 76rem; margin: 0 auto; padding: 7.25rem clamp(1rem, 4vw, 2.5rem) 5rem; }
.stats-nav, .stats-filters { display: flex; flex-wrap: wrap; align-items: end; gap: .75rem 1rem; }
.stats-nav a, th a { text-decoration: underline; text-underline-offset: .22em; }
.stats-heading { margin: 1.1rem 0 1.5rem; }
.stats h1 { font-size: clamp(1.9rem, 5vw, 3rem); font-weight: 750; line-height: 1.2; margin-bottom: .55rem; }
.stats h2 { font-size: 1.1rem; font-weight: 700; margin-bottom: .4rem; }
.stats-panel { min-width: 0; border: 1px solid color-mix(in srgb, currentColor 22%, transparent); border-radius: .8rem; padding: 1rem; }
.stats button, .stats select, .stats input { min-height: 2.55rem; padding: .35rem .7rem; border: 1px solid color-mix(in srgb, currentColor 36%, transparent); border-radius: .4rem; }
.stats button { cursor: pointer; font-weight: 650; }
.stats button:disabled { opacity: .65; cursor: wait; }
.stats select, .stats input { color: CanvasText; background: Canvas; }
.stats-filters > div, .stats-filters label:has(input) { display: grid; gap: .25rem; }
.stats details { margin-top: .85rem; }
.stats summary { cursor: pointer; width: fit-content; }
.stats-panel p + button, .stats details form { margin-top: .6rem; }
.stats-summary { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .75rem; }
.stats-summary strong { font-size: 1.8rem; line-height: 1.5; font-variant-numeric: tabular-nums; }
.stats-method, .stats-period { margin: .8rem 0; }
.stats-section { margin-top: 1rem; }
.stats-table { overflow-x: auto; }
.stats table { border-collapse: collapse; width: 100%; min-width: 45rem; font-variant-numeric: tabular-nums; }
.stats :is(th, td) { text-align: right; padding: .55rem; border-bottom: 1px solid color-mix(in srgb, currentColor 16%, transparent); }
.stats th:first-child { text-align: left; }
.stats th { font-weight: 650; }
.stats th:not(:first-child) { white-space: nowrap; }
.stats td small { display: block; line-height: 1.3; }
.stats-error { border: 1px solid; padding: .7rem; margin: 0 0 .8rem; border-radius: .4rem; }
@media (max-width: 38rem) { .stats-summary { grid-template-columns: 1fr; } }
</style>
