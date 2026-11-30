<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  busy: Boolean,
})
defineEmits(['action'])
</script>
<template>
  <button type="button" :class="variant" :disabled="busy" @click="$emit('action')"><slot /></button>
</template>
