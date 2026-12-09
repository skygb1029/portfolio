<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  description?: string
  eyebrow: string
  headingId?: string
  compact?: boolean
}>(), { headingId: 'portfolio-page-title', compact: false })
</script>

<template>
  <header class="portfolio-page-head" :class="{ 'portfolio-page-head--compact': compact }">
    <p class="portfolio-kicker"><span aria-hidden="true"></span>{{ eyebrow }}</p>
    <h1 :id="headingId">{{ title }}</h1>
    <p v-if="description" class="portfolio-page-description">{{ description }}</p>
    <div v-if="$slots.default" class="portfolio-head-actions"><slot /></div>
    <slot name="summary" />
  </header>
</template>

<style src="./portfolio-sections.css"></style>
