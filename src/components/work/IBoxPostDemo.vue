<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { iboxpostWalkthrough } from '@/data/iboxpostCase'
const tab = ref<'send' | 'track' | 'admin'>('send')
const districts = { 臺北市: ['中正區', '大安區', '信義區'], 新北市: ['板橋區', '三重區', '新店區'], 臺中市: ['西區', '南屯區', '北屯區'] } as const
const form = reactive({ name: '', city: '臺北市' as keyof typeof districts, district: '', size: '小型' })
const shipments = ref([{ id: 'DEMO-0001', name: '展示收件人', destination: '臺北市 大安區', size: '小型', status: '配送中' }])
const number = ref('DEMO-0001')
const query = ref('DEMO-0001')
const created = ref('')
const showErrors = ref(false)
const nameInput = ref<HTMLInputElement | null>(null)
const districtInput = ref<HTMLSelectElement | null>(null)
const trackHeading = ref<HTMLElement | null>(null)
const nameInvalid = computed(() => showErrors.value && !form.name.trim())
const districtInvalid = computed(() => showErrors.value && !form.district)
const found = computed(() => shipments.value.find(item => item.id === query.value.trim().toUpperCase()))
watch(() => form.city, () => { form.district = '' })
async function send() {
  showErrors.value = true
  if (nameInvalid.value || districtInvalid.value) {
    await nextTick()
    const invalidField = nameInvalid.value ? nameInput.value : districtInput.value
    invalidField?.focus()
    return
  }
  const id = 'DEMO-' + String(shipments.value.length + 1).padStart(4, '0')
  shipments.value.push({ id, name: form.name.trim(), destination: form.city + ' ' + form.district, size: form.size, status: '待寄件' })
  created.value = id
  query.value = number.value = id
  tab.value = 'track'
  showErrors.value = false
  await nextTick()
  trackHeading.value?.focus()
}
</script>
<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap gap-2" role="group" aria-label="寄件展示功能">
      <button type="button" class="work-button" :aria-pressed="tab === 'send'" @click="tab = 'send'">建立寄件</button>
      <button type="button" class="work-button" :aria-pressed="tab === 'track'" @click="tab = 'track'">查詢包裹</button>
      <button type="button" class="work-button" :aria-pressed="tab === 'admin'" @click="tab = 'admin'">營運總覽</button>
    </div>
    <details class="rounded-xl border border-zinc-200 bg-zinc-50 px-4 dark:border-zinc-700 dark:bg-zinc-900">
      <summary class="min-h-11 cursor-pointer py-3 font-semibold">查看 90 秒操作步驟</summary>
      <ol class="mb-4 list-decimal space-y-2 pl-5">
        <li v-for="step in iboxpostWalkthrough" :key="step.action" class="work-note">{{ step.action }} {{ step.result }}</li>
      </ol>
    </details>
    <form v-if="tab === 'send'" class="work-panel grid max-w-xl gap-4" novalidate @submit.prevent="send">
      <h2 class="text-xl font-semibold">寄件資料</h2>
      <div>
        <label class="work-label" for="iboxpost-recipient">收件人暱稱</label>
        <input id="iboxpost-recipient" ref="nameInput" v-model="form.name" required maxlength="24" placeholder="例如 展示收件人" class="work-field mt-1"
          :aria-invalid="nameInvalid || undefined" :aria-describedby="nameInvalid ? 'iboxpost-recipient-error' : undefined">
        <p v-if="nameInvalid" id="iboxpost-recipient-error" class="mt-1 text-sm text-red-700 dark:text-red-300">請輸入收件人暱稱。</p>
      </div>
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="work-label">縣市<select v-model="form.city" class="work-field"><option v-for="city in Object.keys(districts)" :key="city">{{ city }}</option></select></label>
        <div>
          <label class="work-label" for="iboxpost-district">行政區</label>
          <select id="iboxpost-district" ref="districtInput" v-model="form.district" required class="work-field mt-1"
            :aria-invalid="districtInvalid || undefined" :aria-describedby="districtInvalid ? 'iboxpost-district-error' : undefined">
            <option value="">選擇行政區</option>
            <option v-for="item in districts[form.city]" :key="item">{{ item }}</option>
          </select>
          <p v-if="districtInvalid" id="iboxpost-district-error" class="mt-1 text-sm text-red-700 dark:text-red-300">請選擇行政區。</p>
        </div>
      </div>
      <label class="work-label">包裹尺寸<select v-model="form.size" class="work-field"><option>小型</option><option>中型</option><option>大型</option></select></label>
      <button class="work-button work-primary justify-self-start">新增寄件單</button>
    </form>
    <div v-else-if="tab === 'track'" class="work-panel grid max-w-xl gap-4">
      <h2 ref="trackHeading" tabindex="-1" class="scroll-mt-24 text-xl font-semibold">查詢包裹</h2>
      <p v-if="created" role="status" class="work-note">已建立 {{ created }}。</p>
      <form class="flex flex-wrap items-end gap-2" @submit.prevent="query = number">
        <label class="work-label grow">寄件編號<input v-model="number" required class="work-field" /></label>
        <button class="work-button work-primary">查詢</button>
      </form>
      <p v-if="found" aria-live="polite">{{ found.id }} · {{ found.destination }} · {{ found.size }} · <strong>{{ found.status }}</strong></p>
      <p v-else role="status">查無此寄件編號。可試用 DEMO-0001。</p>
    </div>
    <section v-else class="work-panel">
      <h2 class="text-xl font-semibold">營運總覽</h2>
      <p class="mt-3 work-note">本次展示共有 {{ shipments.length }} 筆寄件單。</p>
      <ul class="mt-4 divide-y divide-zinc-200 dark:divide-zinc-700">
        <li v-for="item in shipments" :key="item.id" class="flex flex-wrap items-center justify-between gap-3 py-3">
          <span>{{ item.id }} · {{ item.name }} · {{ item.destination }}</span>
          <label class="work-label">物流狀態
            <select v-model="item.status" class="work-field"><option>待寄件</option><option>配送中</option><option>已取件</option></select>
          </label>
        </li>
      </ul>
    </section>
  </div>
</template>
