<script setup lang="ts">
import type { PropType } from 'vue'
import type { State } from './catalog.ts'

defineProps({ state: { type: Object as PropType<State>, required: true } })
defineEmits<{ retry: [] }>()
</script>

<template>
  <p class="request-status" role="status">
    <template v-if="state.kind === 'loading'">載入商品中</template>
    <template v-else-if="state.kind === 'success'">找到 {{ state.products.length }} 項商品</template>
    <template v-else-if="state.kind === 'empty'">沒有符合的商品</template>
    <template v-else>載入失敗：{{ state.message }}</template>
  </p>
  <button v-if="state.kind === 'error'" type="button" @click="$emit('retry')">重試同一條件</button>
</template>
