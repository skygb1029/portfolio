<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, reactive, ref } from 'vue'
import { buildAfter, buildBefore, conversion, defaultFilters, getPage, makeFixture, regions, type Filters, type Mode, type Report } from './analytics.ts'
import { benchmark, type BenchmarkResult } from './benchmark.ts'
import { formatAmount, renderRows } from './render.ts'

const data = makeFixture()
const mode = ref<Mode>('after')
const optimizedMode: Mode = 'before'
const draft = reactive<Filters>({ ...defaultFilters })
const query = ref<Filters>({ ...defaultFilters })
const report = ref<Report>({ rows: [], metrics: { visits: 0, orders: 0, revenue: 0 } })
const page = ref(1)
const domRows = ref(0)
const tableBody = ref<HTMLTableSectionElement>()
const pageStatus = computed(() => getPage(report.value.rows, page.value))
const measured = ref<BenchmarkResult>()
const running = ref(false)
const measurementError = ref('')
let controller: AbortController | undefined

async function update() {
  // TODO 完成單次掃描及分頁掛載後，切換 optimizedMode 並執行測試。
  const implementation: Mode = mode.value === 'before' ? 'before' : optimizedMode
  const prepare = implementation === 'before' ? buildBefore : buildAfter
  report.value = prepare(data, query.value)
  await nextTick()
  if (tableBody.value) domRows.value = renderRows(tableBody.value, report.value.rows, page.value, implementation)
}

function apply() {
  query.value = { ...draft }
  page.value = 1
  void update()
}
function clear() {
  Object.assign(draft, defaultFilters)
  apply()
}

function changePage(delta: number) {
  page.value = getPage(report.value.rows, page.value + delta).page
  if (tableBody.value) domRows.value = renderRows(tableBody.value, report.value.rows, page.value, mode.value === 'before' ? 'before' : optimizedMode)
}

async function compare() {
  if (running.value) return
  running.value = true
  measured.value = undefined
  measurementError.value = ''
  controller = new AbortController()
  try {
    measured.value = await benchmark(data, controller.signal, optimizedMode)
  } catch (error) {
    if (!controller.signal.aborted) measurementError.value = error instanceof Error ? error.message : '量測失敗'
  } finally {
    running.value = false
  }
}

onMounted(update)
onUnmounted(() => controller?.abort())
</script>

<template>
  <section class="dashboard">
    <header class="dashboard-banner">
      <p>分析與比較</p><h1>分析資訊看板重構</h1>
      <p>固定資料 3,600 筆 · 依營收排序與全區條件可重現效能比較</p>
    </header>

    <div class="compare-panel">
      <button type="button" :disabled="running" @click="compare">量測前後版本</button>
      <p role="status">{{ running ? '正在以相同條件量測' : measured ? '前後版本資料一致，量測完成' : measurementError }}</p>
      <template v-if="measured">
        <dl class="benchmark-results" aria-label="效能比較結果">
          <div><dt>重構前</dt><dd>{{ measured.before.medianMs.toFixed(1) }} ms · {{ measured.before.domRows.toLocaleString() }} 個 DOM 列</dd></div>
          <div><dt>重構後</dt><dd>{{ measured.after.medianMs.toFixed(1) }} ms · {{ measured.after.domRows.toLocaleString() }} 個 DOM 列</dd></div>
        </dl>
        <p>每版先熱身 2 次，再交錯量測 7 次。數字是準備資料、建立列及強制布局的中位數。</p>
        <details><summary>查看可複製的原始結果</summary>
          <label for="benchmark-output">原始樣本與測試條件</label>
          <textarea id="benchmark-output" readonly :value="JSON.stringify(measured, null, 2)" @focus="($event.currentTarget as HTMLTextAreaElement).select()"></textarea>
        </details>
      </template>
    </div>

    <form class="dashboard-filters" @submit.prevent="apply">
      <label for="query">搜尋報表<input id="query" v-model="draft.search" type="search" placeholder="例如：App" maxlength="60"></label>
      <label for="region">區域<select id="region" v-model="draft.region"><option value="">全部</option><option v-for="region in regions" :key="region">{{ region }}</option></select></label>
      <label for="sort">排序<select id="sort" v-model="draft.sort"><option value="id">報表編號</option><option value="revenue">營收</option><option value="orders">訂單</option></select></label>
      <button type="submit">套用篩選</button><button class="secondary" type="button" @click="clear">清除</button>
    </form>
    <div class="controls">
      <label for="version">展示版本</label>
      <select id="version" v-model="mode" @change="update">
        <option value="before">重構前</option><option value="after">重構後</option>
      </select>
    </div>

    <dl class="tiles">
      <div><dt>營收</dt><dd data-metric="revenue">{{ formatAmount(report.metrics.revenue) }}</dd></div>
      <div><dt>訂單</dt><dd data-metric="orders">{{ report.metrics.orders.toLocaleString() }}</dd></div>
      <div><dt>轉換率</dt><dd data-metric="conversion">{{ conversion(report.metrics) }}</dd></div>
    </dl>
    <p role="status" id="table-status">
      <template v-if="report.rows.length">符合 {{ report.rows.length.toLocaleString() }} 筆 · DOM {{ domRows.toLocaleString() }} 列</template>
      <template v-else>沒有符合的報表</template>
    </p>
    <div class="scroll-table" tabindex="0" role="region" aria-label="可左右捲動的報表">
      <table>
        <caption>依目前條件篩選的報表</caption>
        <thead><tr><th scope="col">編號</th><th scope="col">區域</th><th scope="col">來源</th><th scope="col">訂單</th><th scope="col">營收</th></tr></thead>
        <tbody ref="tableBody"></tbody>
      </table>
    </div>
    <nav class="controls" aria-label="報表分頁">
      <button type="button" :disabled="page === 1" @click="changePage(-1)">上一頁</button>
      <span>第 {{ pageStatus.page }}／{{ pageStatus.totalPages }} 頁</span>
      <button type="button" :disabled="page === pageStatus.totalPages" @click="changePage(1)">下一頁</button>
    </nav>
  </section>
</template>
