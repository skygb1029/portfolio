<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ id: string }>()
const width = ref(360)
const mode = ref('flex')
const task: Record<string, string> = {
  q6: '用同一批商品切換 Flexbox 和 Grid。看第二列的項目寬度和第一列的欄位能否對齊。',
  q7: '用窄版與寬版切換預覽。viewport meta 設定手機的初始版面 viewport，CSS media query 依可用寬度調整布局。下方以 iframe 實際改變 CSS viewport。',
  q9: '切換寬度，觀察 header、nav、main、aside 和 footer。寬版的中間欄填滿剩餘空間，窄版依閱讀順序堆疊。',
}
const cards = ['冰拿鐵', '冷萃咖啡', '黑糖歐蕾', '熱美式', '燕麥拿鐵']
const cardsHtml = '<h1>咖啡菜單</h1><section class="menu">' + cards.map(title => '<article>' + title + '</article>').join('') + '</section>'
const holyGrail = '<header>頁首</header><div class="layout"><nav>左側導覽</nav><main>內容主欄<br>寬版使用剩餘空間</main><aside>相關資訊</aside></div><footer>頁尾</footer>'
const commonCss = '*{box-sizing:border-box}body{margin:0;padding:12px;background:#f4f5fb;color:#22243c;font:16px/1.55 system-ui,sans-serif}h1{margin:0 0 10px;font-size:1.2rem}article,header,main,nav,aside,footer{padding:12px;border:1px solid #c9cee0;border-radius:6px;background:white}.menu,.layout{gap:8px}main,article:nth-child(odd){background:#e7e7fb}footer,header{background:#dae8e4}footer{margin-top:8px}header{margin-bottom:8px}'
const rules = computed(() => {
  if (props.id === 'q9') return '.layout{display:grid;grid-template-columns:1fr}@media(min-width:520px){.layout{grid-template-columns:112px minmax(0,1fr) 112px}}'
  if (props.id === 'q7') return '.menu{display:grid;grid-template-columns:1fr}@media(min-width:520px){.menu{grid-template-columns:repeat(3,minmax(0,1fr))}}'
  return mode.value === 'grid'
    ? '.menu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}'
    : '.menu{display:flex;flex-wrap:wrap}.menu article{flex:1 1 145px}'
})
const html = computed(() => '<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>版面實驗</title><style>'
  + commonCss + rules.value + '</style><body>' + (props.id === 'q9' ? holyGrail : cardsHtml) + '</body></html>')
</script>

<template>
  <div class="lab-interaction">
    <p>{{ task[id] }}</p>
    <fieldset v-if="id === 'q6'" class="lab-options">
      <legend>選擇布局</legend>
      <label><input v-model="mode" type="radio" value="flex"> Flexbox</label>
      <label><input v-model="mode" type="radio" value="grid"> Grid</label>
    </fieldset>
    <fieldset class="lab-options">
      <legend>預覽寬度</legend>
      <label><input v-model.number="width" type="radio" :value="360"> 窄版 360 px</label>
      <label><input v-model.number="width" type="radio" :value="660"> 寬版 660 px</label>
    </fieldset>
    <p class="lab-caption">小螢幕可在預覽框內左右滑動查看完整寬度。</p>
    <div class="lab-viewport" tabindex="0" aria-label="可橫向捲動的版面預覽">
      <iframe sandbox="" :srcdoc="html" :width="width" height="325" title="CSS 即時版面預覽"></iframe>
    </div>
    <details><summary>看目前使用的 CSS</summary><pre tabindex="0"><code>{{ rules }}</code></pre></details>
  </div>
</template>
