<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { armFailure, requestProducts } from './request.js'

const draft = ref('')
const submitted = ref('')
const state = ref({ kind: 'idle', items: [] })
const armed = ref(false)
let active
const message = computed(() => ({
  idle: '等待操作', loading: '載入中', success: state.value.items.length + ' 項商品',
  empty: '沒有符合的商品', error: '載入失敗，可重試',
})[state.value.kind])

async function load(query) {
  active?.abort()
  active = new AbortController()
  const { signal } = active
  armed.value = false
  state.value = { kind: 'loading', items: [] }
  try {
    const items = await requestProducts(query, signal)
    if (!signal.aborted) state.value = { kind: items.length ? 'success' : 'empty', items }
  } catch {
    if (!signal.aborted) state.value = { kind: 'error', items: [] }
  }
}

function submit() {
  submitted.value = draft.value.trim()
  void load(submitted.value)
}

function failNext() {
  armFailure()
  armed.value = true
}
onUnmounted(() => active?.abort())
</script>

<template>
  <section>
    <h1>Vue 非同步搜尋表單</h1>
    <form class="controls" @submit.prevent="submit">
      <label for="query">搜尋商品</label><input id="query" v-model="draft" type="search">
      <button>搜尋</button>
    </form>
    <div class="controls">
      <button type="button" @click="failNext">{{ armed ? '已設定下一次失敗' : '下次查詢失敗' }}</button>
      <button v-if="state.kind === 'error'" type="button" @click="load(submitted)">重試</button>
    </div>
    <p role="status">{{ message }}</p>
    <ul v-if="state.kind === 'success'">
      <li v-for="item in state.items" :key="item">{{ item }}</li>
    </ul>
  </section>
</template>
