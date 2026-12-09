<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  answerCount, answerLimit, defaultTopics, drawExam, examQuestions, examTopics, EXAM_STORAGE,
  labelByTopic, paperLimit, presets, questionById, questionLimit, readPapers, type ExamPaper,
} from '@/data/interviewExam'

const route = useRoute()
const chosenTopics=ref<string[]>([...defaultTopics])
const title=ref('')
const keywords=ref('')
const count=ref(8)
const selected=ref('')
const papers=ref<ExamPaper[]>([])
const focusTarget=ref<HTMLElement|null>(null)
const state=ref('')
const storageWarn=ref(false)
const removePending=ref(false)
const submitPending=ref(false)
const available=computed(()=>examQuestions.filter(q=>!chosenTopics.value.length||chosenTopics.value.includes(q.topic)).length)
const active=computed(()=>papers.value.find(p=>p.id===selected.value))
const items=computed(()=>active.value?.ids.flatMap(id=>questionById.get(id)??[])??[])
const progress=computed(()=>active.value?answerCount(active.value):0)
const dateFormat=new Intl.DateTimeFormat('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})

function choosePreset(id:string) {
  const preset=presets.find(p=>p.id===id)
  if(!preset)return
  chosenTopics.value=[...preset.topics]
  title.value=preset.label+' 模擬面試'
  keywords.value=id==='vue'?'Vue API WebSocket':id==='react'?'React TypeScript Vite':'Nuxt SSR Hydration'
}

onMounted(()=>{
  if(typeof route.query.preset==='string')choosePreset(route.query.preset)
  if(typeof route.query.examTopic==='string'&&labelByTopic.has(route.query.examTopic)) {
    chosenTopics.value=[route.query.examTopic]
    count.value=5
  }
  try {
    papers.value=readPapers(localStorage.getItem(EXAM_STORAGE))
    selected.value=localStorage.getItem(EXAM_STORAGE+'.selected')??''
    if(!active.value)selected.value=papers.value[0]?.id??''
  } catch {storageWarn.value=true}
})

function save() {
  try {
    localStorage.setItem(EXAM_STORAGE,JSON.stringify(papers.value))
    localStorage.setItem(EXAM_STORAGE+'.selected',selected.value)
    storageWarn.value=false
  } catch {storageWarn.value=true}
}
function openPaper(id:string) {
  selected.value=id
  removePending.value=false
  submitPending.value=false
  save()
}
async function createPaper() {
  if(papers.value.length>=paperLimit){state.value='已達 12 份上限；請先選一份不需要的考卷刪除。';return}
  const drawn=drawExam(chosenTopics.value,count.value,keywords.value)
  if(!drawn.length){state.value='這些題型沒有可抽題目。';return}
  const id=globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
  const name=title.value.trim().slice(0,90)||'自訂面試考卷'
  papers.value.unshift({id,name,created:Date.now(),ids:drawn.map(q=>q.id),answers:{},submitted:false})
  openPaper(id)
  state.value='已出卷：'+drawn.length+' 題。'
  await nextTick()
  focusTarget.value?.focus()
}
function updateAnswer(id:string,event:Event) {
  if(!active.value||active.value.submitted||!active.value.ids.includes(id))return
  active.value.answers[id]=(event.target as HTMLTextAreaElement).value.slice(0,answerLimit)
  save()
}
async function finish() {
  if(!active.value||active.value.submitted)return
  active.value.submitted=true
  submitPending.value=false
  save()
  state.value='已交卷，可逐題比對參考答案。'
  await nextTick()
  focusTarget.value?.focus()
}
function deletePaper() {
  if(!active.value)return
  papers.value=papers.value.filter(p=>p.id!==selected.value)
  openPaper(papers.value[0]?.id??'')
  state.value='已刪除選定考卷。'
}
function printPaper(){if(active.value)window.print()}
</script>

<template>
  <section id="interview-exam" class="exam" aria-labelledby="exam-title">
    <header>
      <h2 id="exam-title">模擬考卷</h2>
      <p>從所有主題抽題，作答時不顯示解答；交卷後對照短答與完整教學。文字題不自動評分。</p>
      <p>考卷和作答只存在此瀏覽器，不上傳、不跨裝置同步。可列印空白題目。這是自我測驗，不是防作弊系統。</p>
    </header>

    <form class="exam-panel" @submit.prevent="createPaper">
      <h3>依職缺組卷</h3>
      <p>範本是練習方向，並非公司官方試題。可依職缺再改題型與關鍵字。</p>
      <div class="exam-row" aria-label="面試範本">
        <button v-for="preset in presets" :key="preset.id" type="button" @click="choosePreset(preset.id)">{{ preset.label }}</button>
      </div>
      <label class="exam-field" for="exam-name">考卷名稱（選填）</label>
      <input id="exam-name" v-model="title" type="text" maxlength="90" placeholder="例如：Vue 前端 12/9 練習">
      <label class="exam-field" for="exam-keywords">職缺關鍵字（選填）</label>
      <input id="exam-keywords" v-model="keywords" type="text" maxlength="140" placeholder="例如：Vue、API、WebSocket" aria-describedby="exam-keyword-tip">
      <p id="exam-keyword-tip">關鍵字會優先挑中相關題目，不會取代你勾選的題型。</p>
      <fieldset class="exam-topics">
        <legend>題型（不勾選就是全部）</legend>
        <div class="exam-row">
          <button type="button" @click="chosenTopics=examTopics.map(t=>t.id)">全選題型</button>
          <button type="button" @click="chosenTopics=[]">清除勾選</button>
        </div>
        <div class="exam-topic-grid">
          <label v-for="topic in examTopics" :key="topic.id">
            <input v-model="chosenTopics" type="checkbox" :value="topic.id">{{ topic.label }}
          </label>
        </div>
      </fieldset>
      <div class="exam-row">
        <label for="exam-count">題數</label>
        <input id="exam-count" v-model.number="count" class="exam-number" type="number" min="1" :max="questionLimit" required>
        <span>目前可抽 {{ available }} 題；不足時只出可用題目。</span>
        <button class="exam-primary" type="submit">產生新考卷</button>
      </div>
    </form>

    <p role="status" class="exam-message">{{ state }}</p>
    <p v-if="storageWarn" role="alert" class="exam-warning">此瀏覽器目前無法儲存，重新整理或離開可能遺失答案。可先複製文字或列印空白卷。</p>

    <div v-if="papers.length" class="exam-panel">
      <label class="exam-field" for="exam-papers">這個瀏覽器的考卷</label>
      <select id="exam-papers" :value="selected" @change="openPaper(($event.target as HTMLSelectElement).value)">
        <option v-for="paper in papers" :key="paper.id" :value="paper.id">{{ paper.name }} · {{ dateFormat.format(paper.created) }} · {{ paper.submitted?'已交卷':'作答中' }}</option>
      </select>
    </div>

    <section v-if="active" class="exam-panel" aria-labelledby="active-exam-title">
      <h3 id="active-exam-title" ref="focusTarget" tabindex="-1">{{ active.name }}</h3>
      <p role="status">已作答 {{ progress }}／{{ items.length }} 題{{ active.submitted ? '・已交卷' : '' }}</p>
      <div class="exam-row">
        <button type="button" @click="printPaper">列印／存成 PDF（空白卷）</button>
        <button type="button" @click="removePending=!removePending">刪除本卷</button>
      </div>
      <div v-if="removePending" class="exam-warning" role="group" aria-label="確認刪除">
        <p>只刪除這一份考卷及其作答，無法復原。</p>
        <button type="button" @click="deletePaper">確認刪除</button>
        <button type="button" @click="removePending=false">取消</button>
      </div>
      <ol class="exam-questions">
        <li v-for="(q,i) in items" :key="q.id">
          <p class="exam-topic">{{ labelByTopic.get(q.topic) }}</p>
          <h4 :id="'exam-q-'+q.id">{{ i+1 }}. {{ q.prompt }}</h4>
          <template v-if="!active.submitted">
            <label class="exam-field" :for="'answer-'+q.id">我的作答</label>
            <textarea :id="'answer-'+q.id" :aria-describedby="'exam-q-'+q.id" rows="5" :maxlength="answerLimit" :value="active.answers[q.id]||''" @input="updateAnswer(q.id,$event)" />
          </template>
          <template v-else>
            <h5>我的作答</h5>
            <p class="exam-response">{{ active.answers[q.id]?.trim()||'未作答' }}</p>
            <h5>面試短答</h5>
            <p>{{ q.short }}</p>
            <details>
              <summary>完整教學</summary>
              <p>{{ q.lesson }}</p>
              <p v-if="q.practice"><strong>動手練習：</strong>{{ q.practice }}</p>
              <p v-if="q.followUp"><strong>{{ q.followUp.title }}：</strong>{{ q.followUp.body }}</p>
              <pre v-if="q.example"><code>{{ q.example }}</code></pre>
            </details>
          </template>
        </li>
      </ol>
      <button v-if="!active.submitted && !submitPending" class="exam-primary" type="button" @click="submitPending=true">交卷並對答案</button>
      <div v-if="!active.submitted && submitPending" class="exam-warning" role="group" aria-label="確認交卷">
        <p v-if="progress<items.length">有 {{ items.length-progress }} 題未作答。交卷後會顯示答案，這份不能再改。</p>
        <p v-else>交卷後會顯示答案，這份不能再改。</p>
        <button type="button" class="exam-primary" @click="finish">確認交卷</button>
        <button type="button" @click="submitPending=false">繼續作答</button>
      </div>
    </section>

    <Teleport to="body">
      <article v-if="active" class="portfolio-exam-print">
        <h1>{{ active.name }}</h1>
        <p>前端模擬考卷 · {{ items.length }} 題 · 姓名：________________</p>
        <ol><li v-for="q in items" :key="q.id"><p>{{ q.prompt }}</p><div class="portfolio-exam-print-lines" aria-hidden="true"></div></li></ol>
      </article>
    </Teleport>
  </section>
</template>

<style scoped>
.exam { margin: 0 0 2rem; color: var(--practice-text); }
.exam h2 { font-size: clamp(1.45rem, 4vw, 2rem); font-weight: 800; }
.exam h3 { font-size: 1.2rem; font-weight: 750; }
.exam h4 { font-size: 1.06rem; line-height: 1.6; font-weight: 700; }
.exam h5 { font-size: .96rem; margin-top: .65rem; color: var(--practice-accent); font-weight: 750; }
.exam p { margin: .35rem 0; line-height: 1.65; overflow-wrap: anywhere; }
.exam-panel { margin: .9rem 0; padding: clamp(.85rem,3vw,1.5rem); border: 1px solid var(--practice-border); border-radius: .9rem; background: var(--practice-card); min-width: 0; }
.exam input:not([type=checkbox]), .exam select, .exam textarea { display: block; width: 100%; max-width: 100%; min-height: 44px; padding: .55rem .65rem; border: 1px solid var(--practice-border); border-radius: .45rem; background: var(--practice-card); color: var(--practice-text); font-size: 1rem; }
.exam textarea { resize: vertical; }
.exam input[type=checkbox] { width: 1.05rem; height: 1.05rem; accent-color: var(--practice-accent); flex-shrink: 0; }
.exam input.exam-number { width: 5rem; }
.exam button { min-height: 44px; border: 1px solid var(--practice-border); border-radius: .55rem; padding: .5rem .75rem; font-weight: 650; background: var(--practice-card); color: var(--practice-text); cursor: pointer; }
.exam button:hover, .exam button.exam-primary { background: var(--practice-selected); color: var(--practice-accent); border-color: var(--practice-accent); }
.exam :is(button, input, textarea, select, summary):focus-visible { outline: 2px solid var(--practice-accent); outline-offset: 2px; }
.exam-field { display: block; font-weight: 700; margin: .65rem 0 .25rem; }
.exam-row { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem .65rem; margin: .65rem 0; }
.exam-topics { margin: .9rem 0; min-inline-size: 0; }
.exam-topics legend { font-weight: 700; }
.exam-topic-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,13rem),1fr)); gap: 0 .65rem; }
.exam-topic-grid label { display: flex; align-items: center; gap: .4rem; min-height: 44px; }
.exam-questions { display: grid; gap: .9rem; padding: 0; list-style: none; margin: 1rem 0; }
.exam-questions li { min-width: 0; border-top: 1px solid var(--practice-border); padding-top: .65rem; }
.exam-topic, .exam-message { color: var(--practice-muted); }
.exam-response { white-space: pre-wrap; }
.exam-warning { border: 1px solid var(--practice-border); padding: .65rem; margin-top: .65rem; border-radius: .5rem; }
.exam-warning button+button { margin-left: .4rem; }
.exam details { margin-top: .6rem; }
.exam summary { min-height: 44px; padding-block: .55rem; cursor: pointer; color: var(--practice-accent); font-weight: 700; }
.exam pre { max-width:100%; overflow: auto; white-space: pre-wrap; }
</style>

<style>
.portfolio-exam-print { display: none; }
@media print {
  body:has(> .portfolio-exam-print) > :not(.portfolio-exam-print) { display: none !important; }
  body:has(> .portfolio-exam-print) { background: #fff !important; color: #151515 !important; }
  .portfolio-exam-print { display: block; padding: 0; font: 12pt/1.55 sans-serif; }
  .portfolio-exam-print h1 { font-size: 20pt; font-weight: bold; }
  .portfolio-exam-print ol { list-style: decimal; margin: 1em 0; padding-left: 1.6em; }
  .portfolio-exam-print li { margin-bottom: 1.3em; break-inside: avoid; }
  .portfolio-exam-print-lines { height: 2.6em; border-block: 1px solid #bbb; }
}
</style>
