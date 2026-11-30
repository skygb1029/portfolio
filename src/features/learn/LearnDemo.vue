<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { demoPath } from './catalog'
import { demoStatusType, type PracticeFailure } from './learningStats'

defineProps<{ demo: string; title: string; tall?: boolean; forms?: boolean }>()
const emit = defineEmits<{ started: []; failed: [reason: PracticeFailure] }>()

const preview = ref<HTMLElement>()
const frame = ref<HTMLIFrameElement>()
const state = ref<'idle' | 'loading' | 'ready' | 'failed'>('idle')
let observer: IntersectionObserver | undefined
let timer: number | undefined
let listening = false

function start() {
  if (state.value === 'loading' || state.value === 'ready') return
  observer?.disconnect()
  if (state.value === 'idle') emit('started')
  state.value = 'loading'
  timer = window.setTimeout(() => fail('timeout'), 12000)
}

function fail(reason: PracticeFailure) {
  if (state.value !== 'loading') return
  window.clearTimeout(timer)
  state.value = 'failed'
  emit('failed', reason)
}

function receive(event: MessageEvent) {
  if (state.value !== 'loading' || event.source !== frame.value?.contentWindow || event.origin !== 'null') return
  if (event.data === demoStatusType + ':failed') fail('runtime_error')
  if (event.data === demoStatusType + ':ready') {
    window.clearTimeout(timer)
    state.value = 'ready'
  }
}

onMounted(() => {
  window.addEventListener('message', receive)
  listening = true
  if (!window.IntersectionObserver || !preview.value) return start()
  observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) start()
  }, { rootMargin: '180px' })
  observer.observe(preview.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.clearTimeout(timer)
  if (listening) window.removeEventListener('message', receive)
})
</script>

<template>
  <div ref="preview" class="learn-preview">
    <div class="learn-preview-bar">
      <h2>操作範例</h2>
      <a :href="demoPath(demo)" target="_blank" rel="noopener noreferrer">在新分頁開啟 <span aria-hidden="true">↗</span></a>
    </div>
    <div v-if="state !== 'failed'" class="learn-preview-stage">
      <p v-if="state === 'loading'" class="learn-preview-status" role="status">正在載入操作範例…</p>
      <iframe ref="frame"
        :src="state === 'idle' ? undefined : demoPath(demo)" :title="title + '的操作範例'"
        :class="{ 'learn-preview-tall': tall, 'learn-preview-loading': state === 'loading' }"
        :sandbox="forms ? 'allow-scripts allow-forms' : 'allow-scripts'" referrerpolicy="no-referrer"
        @error="fail('load_error')"
      ></iframe>
    </div>
    <div v-else class="learn-preview-placeholder" :class="{ 'learn-preview-tall': tall }">
      <p role="status">操作範例未能啟動。你可以重試，或在新分頁開啟。</p>
      <button class="learn-button" type="button" @click="start">重試操作範例</button>
    </div>
  </div>
</template>
