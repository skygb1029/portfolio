<script setup lang="ts">
import { demoPath } from './catalog'
defineProps<{ demo: string; title: string; tall?: boolean; forms?: boolean }>()
</script>

<template>
  <div class="learn-preview">
    <div class="learn-preview-bar">
      <h2>操作範例</h2>
      <a :href="demoPath(demo)" target="_blank" rel="noopener noreferrer">在新分頁開啟 <span aria-hidden="true">↗</span></a>
    </div>
    <iframe
      :src="demoPath(demo)" :title="title + '的操作範例'" :class="{ 'learn-preview-tall': tall }"
      loading="lazy" :sandbox="forms ? 'allow-scripts allow-forms' : 'allow-scripts'" referrerpolicy="no-referrer"
    ></iframe>
  </div>
</template>
