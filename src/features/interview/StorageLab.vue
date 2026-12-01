<script setup lang="ts">
import { onMounted, ref } from 'vue'

const key = 'jrjim-interview-storage-demo'
const count = ref(0)
const saved = ref(false)
const storageMessage = ref('')

onMounted(() => {
  try {
    const value = localStorage.getItem(key)
    if (value !== null && /^\d{1,5}$/.test(value)) {
      count.value = Number(value)
      saved.value = true
      storageMessage.value = '已從這個瀏覽器的 localStorage 還原杯數。'
    }
  } catch {
    storageMessage.value = '這個瀏覽器無法讀取 localStorage。'
  }
})

function persist() {
  try {
    if (saved.value) localStorage.setItem(key, String(count.value))
    else localStorage.removeItem(key)
    storageMessage.value = saved.value ? '已寫入 localStorage。' : '目前只使用頁面記憶體。'
  } catch {
    saved.value = false
    storageMessage.value = '這個瀏覽器無法保存杯數。'
  }
}

function increment() {
  count.value++
  if (saved.value) persist()
}
function reload() { window.location.reload() }
</script>

<template>
  <div class="lab-interaction">
    <p>按「加一杯」後重整，看看只在 Vue 記憶體的杯數會不會留下。再開啟本機保存，重做一次。Nuxt 的 useState 可把初始值帶到水合階段，跨重整可由瀏覽器儲存或伺服器再次提供資料。</p>
    <dl class="lab-values"><div><dt>目前杯數</dt><dd>{{ count }}</dd></div></dl>
    <label class="lab-choice"><input v-model="saved" type="checkbox" @change="persist"> 保存杯數到這個瀏覽器</label>
    <div class="lab-actions">
      <button class="lab-button" type="button" :disabled="count === 99999" @click="increment">加一杯</button>
      <button class="lab-button lab-secondary" type="button" @click="reload">重新整理頁面</button>
    </div>
    <p class="lab-feedback" role="status">{{ storageMessage }}</p>
    <a class="lab-link" href="https://nuxt.com/docs/4.x/getting-started/state-management" target="_blank" rel="noopener noreferrer">Nuxt 官方狀態管理說明</a>
  </div>
</template>
