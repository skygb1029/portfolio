<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import { useCatalogQuery } from './useCatalogQuery.js'
import { useSelection } from './selection.js'

const { route, category, setCategory } = useCatalogQuery()
const selection = useSelection()
const { selected } = storeToRefs(selection)
const items = [{ id: 'lamp', label: '工作桌燈', category: 'desk' }, { id: 'cup', label: '陶瓷咖啡杯', category: 'home' }]
const visible = computed(() => items.filter(item => category.value === 'all' || item.category === category.value))
</script>

<template>
  <section>
    <h1>{{ route.path === '/summary' ? 'Vue 選取摘要' : 'Vue 分類與選取' }}</h1>
    <p role="status">已選取 {{ selected.length }} 項</p>
    <template v-if="route.path !== '/summary'">
      <div class="controls">
        <label for="category">商品分類</label>
        <select id="category" :value="category" @change="setCategory($event.target.value)">
          <option value="all">全部</option><option value="desk">桌面</option>
        </select>
        <RouterLink :to="{ path: '/summary', query: route.query }">開啟摘要</RouterLink>
      </div>
      <ul>
        <li v-for="item in visible" :key="item.id">
          {{ item.label }} <button type="button" :aria-pressed="selected.includes(item.id)" @click="selection.toggle(item.id)">選取{{ item.label }}</button>
        </li>
      </ul>
    </template>
    <template v-else>
      <ul><li v-for="item in items.filter(row => selected.includes(row.id))" :key="item.id">{{ item.label }}</li></ul>
      <RouterLink :to="{ path: '/', query: route.query }">返回清單</RouterLink>
    </template>
  </section>
</template>
