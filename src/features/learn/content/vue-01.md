## 單檔元件由哪些部分組成

將一個作品清單寫成 `Lesson.vue`。`<script setup>` 定義資料和邏輯，`<template>` 依資料描述畫面，`<style>` 處理 CSS。使用 `scoped` 時，編譯器會限制選擇器影響範圍。

## 用 Vue 指令渲染清單

在 ZIP 裡的 `Lesson.vue` 加上這段模板。資料已由 `visibleProjects` 提供，透過上方的選單可顯示全部、精選或空清單。

```vue
<template>
  <ul v-if="visibleProjects.length">
    <li v-for="project in visibleProjects" :key="project.id">
      {{ project.title }} · {{ project.category }}
    </li>
  </ul>
  <p v-else>沒有符合的作品</p>
</template>
```

`v-for` 重複產生項目。`:key` 提供穩定的身分，讓 Vue 辨認哪些項目被保留或移動。解壓並執行 `pnpm dev`，用畫面切換三種模式，核對筆數及空狀態。

## 常見錯誤與除錯

把 `v-if` 和 `v-for` 放在同一個項目上，可能會讓條件讀不到目前作品。先算出應顯示哪些資料，再針對整個區塊判斷是否為空。用既有 id 做 key，可避免排序後項目內部狀態對錯資料。

參考 [Vue 單檔元件](https://vuejs.org/guide/scaling-up/sfc.html) 與 [列表渲染](https://vuejs.org/guide/essentials/list.html)。
