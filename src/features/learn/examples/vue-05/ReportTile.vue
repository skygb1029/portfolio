<script setup>
import { onUpdated } from 'vue'
defineProps({ report: { type: Object, required: true } })
const emit = defineEmits(['rendered'])
onUpdated(() => emit('rendered'))
</script>

<template>
  <article class="card"><h2>營收</h2><p>NT$ {{ report.revenue }}</p></article>
</template>
