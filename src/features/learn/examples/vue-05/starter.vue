<script setup>
import { ref } from 'vue'
import ReportTile from './ReportTile.vue'

const mode = ref('original')
const hint = ref(0)
const report = ref({ revenue: 1280 })
const counter = ref()
let updates = 0

function countUpdate() {
  updates++
  counter.value.textContent = String(updates)
}
function changeMode(event) {
  updates = 0
  mode.value = event.target.value
  counter.value.textContent = '0'
}
function increaseRevenue() {
  report.value = { revenue: report.value.revenue + 100 }
}
</script>

<template>
  <section>
    <h1>Vue 元件更新追蹤</h1>
    <div class="controls">
      <label for="mode">資料傳遞方式</label>
      <select id="mode" :value="mode" @change="changeMode"><option value="original">每次建立物件</option><option value="stable">穩定的 prop</option></select>
    </div>
    <!-- TODO 讓穩定版傳遞原本的資料引用。 -->
    <ReportTile :key="mode" :report="{ ...report }" @rendered="countUpdate" />
    <div class="controls"><button type="button" @click="hint++">更新提示</button><button type="button" @click="increaseRevenue">更新營收</button></div>
    <p>提示更新 {{ hint }} 次</p>
    <p role="status">子元件更新 <strong ref="counter">0</strong> 次</p>
  </section>
</template>
