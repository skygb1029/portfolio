<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { lattePrice, orderSteps } from './content'

const props = defineProps<{ quantity: number }>()
const scenarios = [
  { id: 'success', label: '有庫存', reply: '訂單成立，後端已確認庫存並記錄訂單。' },
  { id: 'sold-out', label: '已售完', reply: '冰拿鐵已售完，後端回覆庫存不足。' },
  { id: 'offline', label: '連線中斷', reply: '連線中斷，瀏覽器沒有收到訂單結果。' },
] as const
type Scenario = (typeof scenarios)[number]['id']

const scenario = ref<Scenario>('success')
const phase = ref(0)
const reply = ref<Scenario | null>(null)
const replyPanel = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
const busy = computed(() => phase.value > 0 && !reply.value)
const status = computed(() => {
  const result = scenarios.find(item => item.id === reply.value)
  if (result) return result.reply
  if (busy.value) return '正在送出訂單，等待回覆。'
  return props.quantity ? '選一個情境，再送出模擬訂單。' : '請先在點餐卡加一杯。'
})

function reset() {
  clearTimeout(timer)
  phase.value = 0
  reply.value = null
}

function sendOrder(retry = false) {
  if (busy.value || props.quantity === 0) return
  if (retry) {
    scenario.value = 'success'
    replyPanel.value?.focus()
  }
  reset()
  const requestedScenario = scenario.value
  phase.value = 1

  function advance() {
    if (requestedScenario === 'offline') {
      reply.value = requestedScenario
    } else {
      phase.value += 1
      if (phase.value === orderSteps.length) reply.value = requestedScenario
      else timer = setTimeout(advance, 230)
    }
  }

  timer = setTimeout(advance, 230)
}

watch(() => props.quantity, reset)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="intro-lab intro-flow">
    <ol class="intro-flow-steps" aria-label="模擬訂單處理流程">
      <li v-for="(step, i) in orderSteps" :key="step.title"
        :data-reached="i + 1 <= phase"
        :aria-current="i + 1 === phase && reply !== 'offline' ? 'step' : undefined">
        <span class="intro-step-number" aria-hidden="true">{{ i + 1 }}</span>
        <strong>{{ step.title }}</strong>
        <span>{{ step.detail }}</span>
      </li>
    </ol>

    <div class="intro-flow-controls">
      <fieldset class="intro-options" :disabled="busy">
        <legend>選擇模擬情境</legend>
        <label v-for="item in scenarios" :key="item.id">
          <input v-model="scenario" type="radio" name="order-result" :value="item.id" @change="reset">
          <span>{{ item.label }}</span>
        </label>
      </fieldset>
      <div class="intro-flow-action">
        <p>冰拿鐵 {{ quantity }} 杯 · NT${{ (quantity * lattePrice).toLocaleString('zh-TW') }}</p>
        <button class="intro-button" type="button" :disabled="busy || quantity === 0" @click="sendOrder()">
          {{ busy ? '等待回覆中' : '送出模擬訂單' }}
        </button>
      </div>
    </div>
    <div ref="replyPanel" class="intro-flow-status" :data-result="reply" tabindex="-1">
      <p role="status">{{ status }}</p>
      <button v-if="reply === 'offline'" class="intro-button intro-secondary" type="button" @click="sendOrder(true)">恢復連線並重試</button>
      <a v-if="quantity === 0" href="#coffee-demo">回點餐卡</a>
    </div>
    <p class="intro-muted">流程在瀏覽器內模擬，適合對照每一步由誰負責。</p>
  </div>
</template>
