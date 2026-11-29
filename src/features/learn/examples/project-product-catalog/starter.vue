<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { categories, categoryLabels, createProductLoader, products, readProducts, readRoute, routeHref, type Category, type State } from './catalog.ts'
import ProductCard from './ProductCard.vue'
import CatalogStatus from './CatalogStatus.vue'

const route = ref(readRoute(location.hash))
const draft = ref(route.value.query.q)
const category = ref<Category>(route.value.query.category)
const state = ref<State>({ kind: 'loading' })
const armed = ref(false)
const heading = ref<HTMLHeadingElement>()
const shareInput = ref<HTMLInputElement>()
const detail = computed(() => products.find(product => product.id === route.value.productId))
const listHref = computed(() => routeHref(route.value.query))
const shareUrl = computed(() => {
  const base = new URL(location.href)
  base.hash = routeHref(route.value.query, route.value.productId)
  return base.href
})
const loader = createProductLoader(readProducts, next => { state.value = next })
let raceTimer: ReturnType<typeof setTimeout> | undefined
let keepSlowResponse = false

function refresh() {
  const fail = armed.value
  const ignoreAbort = keepSlowResponse
  armed.value = false
  keepSlowResponse = false
  return loader.run(route.value.query, { fail, ignoreAbort })
}

function syncRoute() {
  const previousProduct = route.value.productId
  route.value = readRoute(location.hash)
  draft.value = route.value.query.q
  category.value = route.value.query.category
  if (route.value.productId) loader.stop()
  else void refresh()
  if (previousProduct !== route.value.productId) void nextTick(() => heading.value?.focus())
}

function applyFilters() {
  clearTimeout(raceTimer)
  const hash = routeHref({ q: draft.value, category: category.value })
  // TODO 將 hash 寫進網址，同一組條件送出時直接刷新。
  void hash
}

function reset() {
  draft.value = ''
  category.value = 'all'
  applyFilters()
}

function race() {
  clearTimeout(raceTimer)
  keepSlowResponse = true
  draft.value = '杯'
  category.value = 'all'
  applyFilters()
  raceTimer = setTimeout(() => {
    draft.value = '燈'
    applyFilters()
  }, 70)
}

onMounted(() => {
  if (!route.value.productId) void refresh()
  window.addEventListener('hashchange', syncRoute)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', syncRoute)
  clearTimeout(raceTimer)
  loader.stop()
})
</script>

<template>
  <section class="catalog">
    <header class="catalog-banner">
      <p>選物圖鑑</p>
      <h1 ref="heading" tabindex="-1">{{ route.productId ? detail?.name ?? '找不到這項商品' : '可篩選的商品型錄' }}</h1>
      <p>{{ route.productId ? '商品細節' : '以關鍵字與分類搜尋，網址會記住目前的條件。' }}</p>
    </header>
    <section v-if="route.productId" class="catalog-detail">
      <a :href="listHref">← 返回篩選結果</a>
      <template v-if="detail">
        <p class="category">{{ categoryLabels[detail.category] }}</p>
        <p>{{ detail.description }}</p>
        <strong>NT$ {{ detail.price.toLocaleString('zh-TW') }}</strong>
      </template>
    </section>
    <template v-else>
      <form class="catalog-filters" @submit.prevent="applyFilters">
        <label for="q">搜尋商品<input id="q" v-model="draft" type="search" maxlength="80" placeholder="例如：桌燈"></label>
        <label for="category">商品分類<select id="category" v-model="category">
          <option v-for="item in categories" :key="item" :value="item">{{ categoryLabels[item] }}</option>
        </select></label>
        <button type="submit">套用篩選</button>
        <button class="plain" type="button" @click="reset">清除</button>
      </form>
      <!-- TODO 連接下方按鈕與 CatalogStatus 的 retry 事件。 -->
    <CatalogStatus :state="state" />
      <ul v-if="state.kind === 'success'" class="catalog-grid" aria-label="商品結果">
        <ProductCard v-for="item in state.products" :key="item.id" :product="item" :href="routeHref(route.query, item.id)" />
      </ul>
      <details class="catalog-diagnostics">
        <summary>測試載入、錯誤與競態</summary>
        <div class="controls">
          <button class="plain" type="button" :aria-pressed="armed" @click="armed = !armed">{{ armed ? '已設定下一次失敗' : '下次查詢失敗' }}</button>
          <button class="plain" type="button" @click="race">比較早／晚請求</button>
        </div>
        <p>競態測試會先找「杯」，再找「燈」。較慢的第一筆回應完成後，畫面仍應顯示「燈」。</p>
      </details>
    </template>
    <div class="catalog-share">
      <label for="share-url">目前頁面連結</label>
      <input id="share-url" ref="shareInput" type="url" readonly :value="shareUrl" @focus="shareInput?.select()">
      <p>選取並複製連結，可另開頁面核對相同條件。</p>
    </div>
  </section>
</template>
