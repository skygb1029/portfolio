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
    <ul v-if="visibleProjects.length" aria-label="作品">
      <li v-for="project in visibleProjects" :key="project.id">
        <strong>{{ project.title }}</strong> · {{ project.category }}
      </li>
    </ul>
    <p v-else>沒有符合的作品</p>
  </section>
</template>
