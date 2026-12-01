<script setup lang="ts">
import { computed, ref } from 'vue'
import { lattePrice, webLayers } from './content'

const layerId = ref<(typeof webLayers)[number]['id']>('html')
const layer = computed(() => webLayers.find(item => item.id === layerId.value) ?? webLayers[0])
const quantity = ref(1)
</script>

<template>
  <div class="intro-lab">
    <fieldset class="intro-options">
      <legend>選一層看看</legend>
      <label v-for="item in webLayers" :key="item.id">
        <input v-model="layerId" type="radio" name="web-layer" :value="item.id" @change="quantity = 1">
        <span>{{ item.name }}</span>
      </label>
    </fieldset>
    <div class="intro-lab-grid">
      <div class="intro-browser">
        <div class="intro-browser-bar"><span aria-hidden="true">● ● ●</span> 點餐卡預覽</div>
        <div class="intro-browser-content">
          <article class="intro-order-preview" :data-layer="layerId">
            <h3>冰拿鐵</h3>
            <p>單價 NT${{ lattePrice }}</p>
            <button type="button" :disabled="layerId !== 'javascript' || quantity === 9" @click="quantity += 1">加一杯</button>
            <p>總價 NT$<output aria-label="網頁實驗總價">{{ quantity * lattePrice }}</output></p>
          </article>
        </div>
      </div>
      <div class="intro-layer-note">
        <p class="intro-caption">{{ layer.role }}</p>
        <p>{{ layer.description }}</p>
        <p v-if="layerId !== 'javascript'" class="intro-muted">切到 JavaScript 就能試按「加一杯」。</p>
        <details>
          <summary>看 {{ layer.name.replace('＋ ', '') }} 程式碼</summary>
          <pre tabindex="0" :aria-label="layer.role + '程式碼'"><code>{{ layer.code }}</code></pre>
        </details>
      </div>
    </div>
  </div>
</template>
