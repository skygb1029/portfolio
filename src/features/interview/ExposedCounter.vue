<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
function reset() { count.value = 0 }
defineExpose({ reset })
</script>

<template>
  <button class="lab-button" type="button" @click="count++">子元件加一（目前 {{ count }}）</button>
</template>
