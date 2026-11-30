<script setup>
import { onUnmounted, ref } from 'vue'
const busy = ref('')
const message = ref('等待操作')
let timer

function run(action) {
  if (busy.value) return
  busy.value = action
  message.value = action + '處理中'
  timer = setTimeout(() => {
    message.value = action + '完成'
    busy.value = ''
  }, 420)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <section>
    <h1>共用報表操作元件</h1>
    <div class="controls">
      <!-- TODO 以 ReportAction 取代重複的按鈕。 -->
      <button type="button" @click="run('更新摘要')">更新摘要</button>
      <button type="button" @click="run('匯出報表')">匯出報表</button>
    </div>
    <p role="status">{{ message }}</p>
  </section>
</template>
