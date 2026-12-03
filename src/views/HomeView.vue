<script setup lang="ts">
import { ref } from 'vue'
import WebLayers from '@/features/intro/WebLayers.vue'
import OrderFlow from '@/features/intro/OrderFlow.vue'
import {
  americanoPrice, firstLessonUrl, introChapters, introDestinations, introLead,
  introTitle, introTools, lattePrice, platforms, portfolioIntroduction, portfolioLinks,
} from '@/features/intro/content'
import '@/features/intro/intro.css'

const chapters = Object.values(introChapters)
const quantity = ref(1)
const addedAmericano = ref(false)
const totalGuess = ref<number | ''>('')
const exerciseResult = ref<'correct' | 'incorrect' | null>(null)
const number = new Intl.NumberFormat('zh-TW')

function dollars(amount: number) {
  return 'NT$' + number.format(amount)
}

function toggleAmericano() {
  addedAmericano.value = !addedAmericano.value
  totalGuess.value = ''
  exerciseResult.value = null
}

function checkTotal() {
  if (!addedAmericano.value || totalGuess.value === '') return
  exerciseResult.value = totalGuess.value === lattePrice + americanoPrice ? 'correct' : 'incorrect'
}
</script>

<template>
  <div class="intro">
    <section id="home" class="intro-hero" aria-labelledby="intro-title">
      <div class="intro-wrap intro-hero-grid">
        <div>
          <p class="intro-kicker">{{ introTitle }}</p>
          <h1 id="intro-title">你每天都在<br>用<span>前端。</span></h1>
          <p class="intro-lead">{{ introLead }}</p>
          <div class="intro-cta-row">
            <RouterLink class="intro-button" to="/portfolio">看工程作品集 <span aria-hidden="true">→</span></RouterLink>
            <a class="intro-button intro-secondary" href="#coffee-demo">動手試一下 <span aria-hidden="true">↘</span></a>
            <RouterLink class="intro-button intro-secondary" to="/learn/roadmap">直接看學習路線</RouterLink>
          </div>
          <aside class="intro-author" aria-label="作者與作品">
            <p>{{ portfolioIntroduction }}</p>
            <nav aria-label="作品與履歷">
              <RouterLink v-for="link in portfolioLinks" :key="link.to" :to="link.to">{{ link.label }} <span aria-hidden="true">→</span></RouterLink>
            </nav>
          </aside>
        </div>

        <article id="coffee-demo" class="intro-coffee" tabindex="-1" aria-labelledby="coffee-title">
          <figure class="intro-coffee-figure">
            <img src="/learn-assets/intro/iced-latte.webp" width="1200" height="700"
              alt="冰塊和奶咖交疊的一杯冰拿鐵" fetchpriority="high">
          </figure>
          <div class="intro-coffee-body">
            <div class="intro-coffee-item">
              <div>
                <h2 id="coffee-title">冰拿鐵</h2>
                <p>{{ dollars(lattePrice) }}／杯</p>
              </div>
              <div class="intro-quantity" role="group" aria-label="調整冰拿鐵杯數">
                <button type="button" aria-label="減少一杯冰拿鐵" :disabled="quantity === 0" @click="quantity -= 1">−</button>
                <span aria-label="冰拿鐵杯數">{{ quantity }}</span>
                <button type="button" aria-label="增加一杯冰拿鐵" :disabled="quantity === 9" @click="quantity += 1">＋</button>
              </div>
            </div>
            <div class="intro-coffee-total">
              <span>總價</span>
              <output aria-label="點餐卡總價">{{ dollars(quantity * lattePrice) }}</output>
            </div>
            <p class="intro-muted">試著加一杯。數量和總價會一起變動。</p>
          </div>
        </article>
      </div>
    </section>

    <nav class="intro-chapter-nav" aria-label="入門章節">
      <div class="intro-wrap">
        <a v-for="chapter in chapters" :key="chapter.id" :href="'#' + chapter.id">{{ chapter.label }}</a>
      </div>
    </nav>

    <section :id="introChapters.layers.id" class="intro-section intro-wrap" aria-labelledby="layers-title">
      <header class="intro-section-heading">
        <p class="intro-kicker">{{ introChapters.layers.label }}</p>
        <h2 id="layers-title">{{ introChapters.layers.title }}</h2>
        <p>{{ introChapters.layers.description }}</p>
      </header>
      <WebLayers />
    </section>

    <section :id="introChapters.order.id" class="intro-section intro-band" aria-labelledby="order-flow-title">
      <div class="intro-wrap">
        <header class="intro-section-heading">
          <p class="intro-kicker">{{ introChapters.order.label }}</p>
          <h2 id="order-flow-title">{{ introChapters.order.title }}</h2>
          <p>{{ introChapters.order.description }}</p>
        </header>
        <OrderFlow :quantity="quantity" />
        <p class="intro-case-link">
          <RouterLink to="/works/iboxpost">看 IBoxPost 怎麼把表單、驗證和查件串起來 <span aria-hidden="true">→</span></RouterLink>
        </p>
      </div>
    </section>

    <section :id="introChapters.platforms.id" class="intro-section intro-wrap intro-platform-layout" aria-labelledby="platforms-title">
      <header class="intro-section-heading">
        <p class="intro-kicker">{{ introChapters.platforms.label }}</p>
        <h2 id="platforms-title">{{ introChapters.platforms.title }}</h2>
        <p>{{ introChapters.platforms.description }}</p>
        <p class="intro-muted">例如，網站上買完咖啡，App 也能透過 API 查同一筆訂單。</p>
      </header>
      <figure class="intro-platforms">
        <div class="intro-platform-row">
          <div v-for="(platform, index) in platforms" :key="platform.title" class="intro-platform">
            <span class="intro-device" :class="{ 'intro-device-phone': index === 1 }" aria-hidden="true"></span>
            <h3>{{ platform.title }}</h3>
            <p class="intro-caption">{{ platform.platform }}</p>
            <p>{{ platform.description }}</p>
          </div>
        </div>
        <div class="intro-platform-lines" aria-hidden="true"></div>
        <figcaption class="intro-backend">
          <strong>共用的後端</strong>
          <span>菜單 API · 產品庫存 · 訂單資料</span>
        </figcaption>
      </figure>
    </section>

    <section :id="introChapters.tools.id" class="intro-section intro-band" aria-labelledby="tools-title">
      <div class="intro-wrap">
        <header class="intro-section-heading">
          <p class="intro-kicker">{{ introChapters.tools.label }}</p>
          <h2 id="tools-title">{{ introChapters.tools.title }}</h2>
          <p>{{ introChapters.tools.description }}</p>
        </header>
        <dl class="intro-tool-list">
          <div v-for="tool in introTools" :key="tool.name">
            <dt>{{ tool.name }} <span>{{ tool.kind }}</span></dt>
            <dd>{{ tool.detail }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section :id="introChapters.exercise.id" class="intro-section intro-wrap intro-exercise-layout" aria-labelledby="exercise-title">
      <header class="intro-section-heading">
        <p class="intro-kicker">{{ introChapters.exercise.label }}</p>
        <h2 id="exercise-title">{{ introChapters.exercise.title }}</h2>
        <p>{{ introChapters.exercise.description }}</p>
        <details>
          <summary>看提示</summary>
          <p>把每一項的單價乘上杯數，再把各項的小計加在一起。</p>
        </details>
        <details>
          <summary>看 JavaScript 參考解法</summary>
          <p>商品清單每新增一項，就用同一個計算流程重新加總。</p>
          <pre tabindex="0" aria-label="購物車加總參考程式碼"><code>const cart = [
  { name: '冰拿鐵', price: 120, quantity: 1 },
  { name: '美式咖啡', price: 90, quantity: 1 },
]
const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0,
)
console.log(total) // 210</code></pre>
        </details>
      </header>

      <div class="intro-lab intro-exercise">
        <h3>購物清單</h3>
        <ul class="intro-cart">
          <li><span>冰拿鐵 × 1</span><span>{{ dollars(lattePrice) }}</span></li>
          <li v-if="addedAmericano"><span>美式咖啡 × 1</span><span>{{ dollars(americanoPrice) }}</span></li>
        </ul>
        <button type="button" class="intro-button intro-secondary" @click="toggleAmericano">
          {{ addedAmericano ? '移除美式咖啡' : '加入美式咖啡' }}
        </button>
        <form v-if="addedAmericano" class="intro-exercise-form" @submit.prevent="checkTotal">
          <label for="intro-total-guess">兩杯加起來是多少元？</label>
          <div class="intro-exercise-fields">
            <input id="intro-total-guess" v-model.number="totalGuess" type="number" min="0" step="1" inputmode="numeric"
              required @input="exerciseResult = null">
            <button class="intro-button" type="submit">檢查答案</button>
          </div>
          <p role="status" class="intro-exercise-result" :data-result="exerciseResult">
            <template v-if="exerciseResult === 'correct'">答對了。總價是 {{ dollars(lattePrice + americanoPrice) }}。</template>
            <template v-else-if="exerciseResult === 'incorrect'">再試一次。確認你有把兩項飲品的小計加起來。</template>
          </p>
        </form>
      </div>
    </section>

    <section id="next-steps" class="intro-section intro-next" aria-labelledby="next-steps-title">
      <div class="intro-wrap">
        <header class="intro-section-heading">
          <h2 id="next-steps-title">接下來，做出第一個網頁</h2>
          <p>從 HTML 開始，動手把商品和按鈕放到頁面上。</p>
          <RouterLink class="intro-button" :to="firstLessonUrl">開始第一堂課 <span aria-hidden="true">→</span></RouterLink>
        </header>
        <div class="intro-destinations">
          <article v-for="destination in introDestinations" :key="destination.to">
            <div>
              <h3><RouterLink :to="destination.to">{{ destination.title }} <span aria-hidden="true">↗</span></RouterLink></h3>
              <p>{{ destination.description }}</p>
              <img v-if="'image' in destination" :src="destination.image" width="1440" height="810" loading="lazy" alt="DAYFORM 電商介面">
            </div>
          </article>
        </div>
        <p class="intro-credit">咖啡攝影 <a href="https://unsplash.com/photos/a-glass-of-iced-coffee-on-a-wooden-tiled-table-XBvz9mFAOlM">Tolga deniz Aran／Unsplash</a></p>
      </div>
    </section>
  </div>
</template>
