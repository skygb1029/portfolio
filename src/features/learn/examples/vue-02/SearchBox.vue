<script setup>
defineProps({ query: { type: String, required: true } })
const emit = defineEmits(['update:query'])

function updateQuery(event) {
  emit('update:query', event.target.value)
}
</script>

<template>
  <div class="controls">
    <label for="search">搜尋作品</label>
    <input id="search" type="search" :value="query" placeholder="試試 GRID" @input="updateQuery" />
    <button type="button" @click="emit('update:query', '')">清除搜尋</button>
  </div>
</template>
