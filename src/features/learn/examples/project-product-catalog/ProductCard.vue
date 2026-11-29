<script setup lang="ts">
import type { PropType } from 'vue'
import { categoryLabels, type Product } from './catalog.ts'

defineProps({
  product: { type: Object as PropType<Product>, required: true },
  href: { type: String, required: true },
})
</script>

<template>
  <li class="catalog-item">
    <span class="category">{{ categoryLabels[product.category] }}</span>
    <h2>{{ product.name }}</h2>
    <p>{{ product.description }}</p>
    <div class="item-footer">
      <strong>NT$ {{ product.price.toLocaleString('zh-TW') }}</strong>
      <a :href="href" :aria-label="'查看' + product.name">查看詳情 <span aria-hidden="true">→</span></a>
    </div>
  </li>
</template>
