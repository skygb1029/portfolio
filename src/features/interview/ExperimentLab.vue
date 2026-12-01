<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Experiment } from './experiments'

const props = defineProps<{ experiment: Experiment }>()
const chosen = ref(0)
const scenario = computed(() => props.experiment.examples[chosen.value]!)
const input = ref('')
const output = ref('')
const feedback = ref('')
const busy = ref(false)

watch(scenario, value => {
  input.value = value.input ?? ''
  output.value = ''
  feedback.value = ''
}, { immediate: true })

function format(value: unknown) {
  return JSON.stringify(value, null, 2)
}

async function run() {
  if (busy.value) return
  feedback.value = ''
  output.value = ''
  busy.value = true
  try {
    const value: unknown = await props.experiment.run(input.value, chosen.value)
    output.value = format(value)
    feedback.value = scenario.value.input !== undefined && input.value !== scenario.value.input
      ? '已執行自訂測資。請核對你的預期。'
      : output.value === format(scenario.value.expected) ? '結果符合內建測資。' : '結果與內建測資預期不同。'
  } catch (error) {
    feedback.value = error instanceof SyntaxError ? '請檢查 JSON 格式。' : error instanceof Error ? error.message : '測資無法執行。'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="lab-interaction">
    <p>{{ experiment.task }}</p>
    <label>
      <span class="lab-label">測試情境</span>
      <select v-model.number="chosen" :disabled="busy">
        <option v-for="(example, index) in experiment.examples" :key="example.label" :value="index">{{ example.label }}</option>
      </select>
    </label>
    <label v-if="scenario.input !== undefined">
      <span class="lab-label">測資 JSON（可修改）</span>
      <textarea v-model="input" maxlength="2500" rows="6" spellcheck="false" :disabled="busy" @input="output = ''; feedback = ''"></textarea>
    </label>
    <button class="lab-button" type="button" :disabled="busy" @click="run">{{ busy ? '執行中…' : '執行實驗' }}</button>
    <p class="lab-feedback" role="status">{{ feedback }}</p>
    <div v-if="output">
      <span class="lab-label">實際結果</span>
      <pre tabindex="0" aria-label="實際結果"><code>{{ output }}</code></pre>
    </div>
  </div>
</template>
