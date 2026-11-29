<script setup>
import { computed, ref } from 'vue'
import { projects } from './projects.js'
import SearchBox from './SearchBox.vue'

const query = ref('')
const visibleProjects = computed(() => {
  const term = query.value.trim().toLowerCase()
  return projects.filter(project => project.title.toLowerCase().includes(term))
})
</script>

<template>
  <section>
    <h1>Vue 父子元件搜尋</h1>
    <SearchBox v-model:query="query" />
    <p role="status">{{ visibleProjects.length }} 項作品</p>
    <ul v-if="visibleProjects.length" aria-label="作品">
      <li v-for="project in visibleProjects" :key="project.id">
        <strong>{{ project.title }}</strong> · {{ project.category }}
      </li>
    </ul>
    <p v-else>沒有符合的作品</p>
  </section>
</template>
