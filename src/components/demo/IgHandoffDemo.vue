<script setup lang="ts">
import { computed, ref } from 'vue'

const stage = ref(0)
const steps = [
  { action: '送出常見問題', state: '機器人回覆', messages: [
    { from: '顧客', text: '請問有提供週末拍攝嗎？' },
    { from: '自動回覆', text: '可以先提供希望的日期，我們會協助確認。' },
  ] },
  { action: '要求真人客服', state: '等待人工接手', messages: [
    { from: '顧客', text: '想跟真人確認當天能不能提早到。' },
    { from: '系統', text: '已轉給客服，請稍候。' },
  ] },
  { action: '補傳一個附件', state: '等待中，沒有重複回覆', messages: [
    { from: '顧客', text: '［示意附件］拍攝場地參考圖' },
  ] },
  { action: '由客服接手', state: '人工處理中', messages: [
    { from: '真人客服', text: '我看到前面的對話和參考圖了，會一起確認。' },
  ] },
] as const
const visible = computed(() => steps.slice(0, stage.value))
const next = computed(() => steps[stage.value])
const addStep = () => { if (next.value) stage.value += 1 }
</script>

<template>
  <div class="mt-3 w-full border-t border-zinc-200 pt-4 dark:border-zinc-700">
    <p class="text-sm leading-6 text-zinc-600 dark:text-zinc-300">使用固定示例，不連線 IG，也不會傳送訊息。</p>
    <p role="status" class="mt-2 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
      {{ stage ? visible[stage - 1]?.state : '尚未開始' }}
    </p>
    <ul v-if="stage" aria-label="模擬對話" class="mt-3 space-y-2 text-sm leading-6">
      <template v-for="step in visible" :key="step.action">
        <li v-for="message in step.messages" :key="message.text" class="break-words rounded-lg bg-zinc-100 px-3 py-2 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
          <strong>{{ message.from }}：</strong>{{ message.text }}
        </li>
      </template>
    </ul>
    <div class="mt-3 flex flex-wrap items-center gap-x-3">
      <button v-if="next" type="button" class="min-h-11 rounded-full bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800" @click="addStep">{{ next.action }}</button>
      <button v-if="stage" type="button" class="min-h-11 px-2 text-sm font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300" @click="stage = 0">重設模擬</button>
    </div>
  </div>
</template>
