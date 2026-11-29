## 決定誰擁有搜尋條件

在作品列表中，輸入框與結果都需要知道查詢關鍵字。父元件 `Lesson.vue` 擁有 `query`，子元件 `SearchBox.vue` 接收目前值，並在輸入時發出更新事件。

## 向下傳 props，向上送事件

在父元件的 `script setup` 準備兩個值，分別保存輸入和推導結果。

```vue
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
  <SearchBox v-model:query="query" />
</template>
```

`v-model:query` 由 `query` prop 和 `update:query` 事件組成。子元件為欄位綁定 `:value="query"`，輸入時用 `emit('update:query', event.target.value)` 把新值傳回。輸入 `GRID` 應命中 `Grid Collection`，清除後回到 4 筆。

## 常見錯誤與除錯

子元件直接改 prop 時，Vue 會警告父子資料流有問題。確定父元件才更新 `query`。當顯示來源由 `query` 和既有清單決定，用 `computed` 推導即可。稍後可前往 React 受控表單課，用同一份測資比較兩種寫法。

參考 [Vue Computed](https://vuejs.org/guide/essentials/computed.html) 與 [元件 v-model](https://vuejs.org/guide/components/v-model.html)。
