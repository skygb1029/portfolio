<script setup>
import { computed, ref } from 'vue'
import { projects } from './projects.js'

const mode = ref('all')
const visibleProjects = computed(() => {
  if (mode.value === 'empty') return []
  if (mode.value === 'featured') return projects.filter(project => project.featured)
  return projects
})
</script>

<template>
  <section>
    <h1>Vue 作品清單</h1>
    <div class="controls">
      <label for="mode">顯示範圍</label>
      <select id="mode" v-model="mode">
        <option value="all">全部</option>
        <option value="featured">只看精選</option>
        <option value="empty">顯示空清單</option>
      </select>
    </div>
    <p role="status">{{ visibleProjects.length }} 項作品</p>
    <!-- TODO 以 v-if、v-for、:key 和 v-else 顯示清單或空狀態。 -->
  </section>
</template>
