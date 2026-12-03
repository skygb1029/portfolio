<script setup lang="ts">
import { computed } from 'vue'
import type { WebMorningReport } from '../services/stockApi'

const props = defineProps<{
  data: WebMorningReport | null
  loading: boolean
  error: string | null
}>()

const currentSignal = computed(() => {
  const report = props.data
  if (!report || report.prediction?.state !== 'current' || report.prediction.date !== report.date) return null
  return report.prediction.direction
})
const staleDate = computed(() => {
  const report = props.data
  if (report?.prediction?.state !== 'stale') return null
  const date = report.prediction.date
  return date && date < report.date ? date : null
})

function directionColor(direction: string): string {
  if (direction === '偏多') return 'text-emerald-400'
  if (direction === '偏空') return 'text-rose-400'
  return 'text-amber-300'
}
</script>

<template>
  <section class="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 shadow-lg">
    <header class="mb-4 flex items-center justify-between">
      <h2 class="text-lg font-semibold text-white">晨報分析</h2>
      <span v-if="data?.date" class="text-xs text-slate-400">{{ data.date }}</span>
    </header>

    <div v-if="loading" class="space-y-3 animate-pulse">
      <div class="h-8 rounded bg-slate-800" />
      <div class="h-4 rounded bg-slate-800" />
      <div class="h-4 w-2/3 rounded bg-slate-800" />
    </div>

    <p v-else-if="error" class="text-sm text-rose-300">{{ error }}</p>

    <div v-else-if="data" class="space-y-4">
      <div>
        <p class="text-xs tracking-wide text-slate-400">當日模型方向</p>
        <p v-if="currentSignal" class="text-2xl font-bold" :class="directionColor(currentSignal)">
          {{ currentSignal }}
        </p>
        <p v-else class="font-semibold text-amber-200">尚未有可確認的當日訊號</p>
        <p v-if="staleDate" class="mt-1 text-sm text-slate-400">
          最近訊號資料日期：{{ staleDate }}。舊訊號不代表今日方向。
        </p>
        <p v-else-if="!data.prediction" class="mt-1 text-sm text-slate-400">
          目前來源未提供可核對的訊號日期。
        </p>
        <p v-if="currentSignal" class="mt-1 text-sm text-slate-400">模型訊號不是市場漲跌機率。</p>
        <p v-if="!data.mainLines.length && !data.observations.length" class="mt-2 text-sm text-slate-400">
          目前晨報缺少可核對的市場資料。收盤行情請看上方證交所資料。
        </p>
      </div>

      <p v-if="currentSignal && data.summary" class="rounded-lg bg-slate-800/60 px-3 py-2 text-sm text-slate-200">
        {{ data.summary }}
      </p>

      <div>
        <h3 class="mb-2 text-sm font-medium text-slate-300">市場主線 Top 3</h3>
        <ul class="space-y-2">
          <li
            v-for="(line, i) in data.mainLines"
            :key="line.topic"
            class="rounded-lg border border-slate-700/60 bg-slate-800/40 px-3 py-2"
          >
            <span class="text-xs text-emerald-400">#{{ i + 1 }}</span>
            <span class="ml-2 font-medium text-white">{{ line.topic }}</span>
            <p class="mt-1 text-sm text-slate-400">{{ line.reason }}</p>
          </li>
          <li v-if="data.mainLines.length === 0" class="text-sm text-slate-500">
            主線資料累積中
          </li>
        </ul>
      </div>

      <div v-if="data.observations.length">
        <h3 class="mb-2 text-sm font-medium text-slate-300">晨報觀察</h3>
        <ul class="list-inside list-disc space-y-1 text-sm text-slate-300">
          <li v-for="obs in data.observations" :key="obs">{{ obs }}</li>
        </ul>
      </div>

      <div v-if="currentSignal && data.risks.length">
        <h3 class="mb-2 text-sm font-medium text-slate-300">當日風險</h3>
        <ul class="list-inside list-disc space-y-1 text-sm text-amber-200/90">
          <li v-for="risk in data.risks" :key="risk">{{ risk }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
