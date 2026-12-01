<script setup lang="ts">
import { onBeforeMount, onBeforeUnmount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, ref } from 'vue'

const emit = defineEmits<{ record: [name: string] }>()
const count = ref(0)
emit('record', 'setup')
onBeforeMount(() => emit('record', 'onBeforeMount'))
onMounted(() => emit('record', 'onMounted'))
onBeforeUpdate(() => emit('record', 'onBeforeUpdate'))
onUpdated(() => emit('record', 'onUpdated'))
onBeforeUnmount(() => emit('record', 'onBeforeUnmount'))
onUnmounted(() => emit('record', 'onUnmounted'))
</script>

<template>
  <button class="lab-button" type="button" @click="count++">更新子元件（目前 {{ count }}）</button>
</template>
