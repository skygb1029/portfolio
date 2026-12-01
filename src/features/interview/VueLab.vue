<script setup lang="ts">
import { reactive, ref } from 'vue'
import LifecycleProbe from './LifecycleProbe.vue'
import ExposedCounter from './ExposedCounter.vue'

defineProps<{ id: string }>()

const count = ref(0)
const form = reactive({ cups: 1 })
const { cups: copiedCups } = form
const mounted = ref(false)
const records = ref<string[]>([])
const child = ref<InstanceType<typeof ExposedCounter> | null>(null)

function record(name: string) {
  records.value = [...records.value.slice(-17), name]
}

function useCounter() {
  const value = ref(0)
  return { value, increment: () => value.value++ }
}
function subtotal(price: number, quantity: number) {
  return price * quantity
}
const left = useCounter()
const right = useCounter()
</script>

<template>
  <div class="lab-interaction">
    <template v-if="id === 'q10'">
      <p>修改 ref 的值或 reactive 的屬性，看模板重新渲染。再對照從物件解構出來的原始值。</p>
      <dl class="lab-values">
        <div><dt>ref.value</dt><dd>{{ count }}</dd></div>
        <div><dt>reactive 物件的 cups</dt><dd>{{ form.cups }}</dd></div>
        <div><dt>解構後的杯數</dt><dd>{{ copiedCups }}</dd></div>
      </dl>
      <div class="lab-actions">
        <button class="lab-button" type="button" @click="count++">ref 加一</button>
        <button class="lab-button" type="button" @click="form.cups++">reactive 杯數加一</button>
      </div>
    </template>
    <template v-else-if="id === 'q11'">
      <p>依序掛載、更新、卸載。紀錄來自實際 Vue 生命週期鉤子。</p>
      <div class="lab-actions">
        <button class="lab-button" type="button" @click="mounted = !mounted">{{ mounted ? '卸載子元件' : '掛載子元件' }}</button>
        <LifecycleProbe v-if="mounted" @record="record" />
      </div>
      <ol class="lab-log" aria-label="生命週期順序">
        <li v-for="(name, index) in records" :key="index"><code>{{ name }}</code></li>
      </ol>
    </template>
    <template v-else-if="id === 'q12'">
      <p>先操作子元件，再用父元件呼叫 defineExpose 暴露的 reset 方法。</p>
      <div class="lab-actions">
        <ExposedCounter ref="child" />
        <button class="lab-button" type="button" @click="child?.reset()">父元件呼叫 reset</button>
      </div>
    </template>
    <template v-else>
      <p>這個練習用 Vue 展示兩種分工。同一個 composable 建立各自的響應狀態，utility 只依輸入計算小計。</p>
      <div class="lab-actions">
        <button class="lab-button" type="button" @click="left.increment()">A 加一杯</button>
        <button class="lab-button" type="button" @click="right.increment()">B 加一杯</button>
      </div>
      <dl class="lab-values">
        <div><dt>A 的 composable</dt><dd>{{ left.value.value }} 杯 · NT${{ subtotal(120, left.value.value) }}</dd></div>
        <div><dt>B 的 composable</dt><dd>{{ right.value.value }} 杯 · NT${{ subtotal(120, right.value.value) }}</dd></div>
      </dl>
      <p class="lab-caption">在 Nuxt 4 預設放在 app/composables/ 和 app/utils/。Nuxt 3 的傳統目錄在專案根層。</p>
    </template>
  </div>
</template>
