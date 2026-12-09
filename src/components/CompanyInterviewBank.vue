<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { topics, questions, resolveTopic, groupQuestions } from '@/data/interviewBank'
import { debriefLessons } from '@/data/interviewDebriefLessons'

const route = useRoute()
const topic = ref('all')
watch(() => route.query.bankTopic, (id) => { topic.value = resolveTopic(id) }, { immediate: true })
const reportedOnly = ref(false)
const filtered = computed(() => groupQuestions(topic.value, reportedOnly.value))
const visible = computed(() => filtered.value.reduce((count, group) => count + group.questions.length, 0))
</script>

<template>
  <section id="company-interview" class="company-bank" aria-labelledby="interview-bank-title">
    <header class="bank-heading">
      <h2 id="interview-bank-title">面試題庫：依題型練習</h2>
      <p>{{ topics.length }} 種題型、{{ questions.length }} 題。每題附面試短答與完整教學。公開回報來自求職者經驗，並非官方題庫。</p>
    </header>

    <div class="bank-controls">
      <label for="interview-bank-topic">題型
        <select id="interview-bank-topic" v-model="topic">
          <option value="all">全部題型</option>
          <option v-for="group in topics" :key="group.id" :value="group.id">{{ group.label }}</option>
        </select>
      </label>
      <label class="bank-choice"><input v-model="reportedOnly" type="checkbox"> 只看公開回報</label>
      <p class="bank-count" role="status">顯示 {{ visible }} 題</p>
    </div>

    <p v-if="!filtered.length" class="bank-empty">這個題型沒有已查到的公開回報題。取消「只看公開回報」可看其他練習題。</p>
    <section v-for="group in filtered" :key="group.id" class="bank-group" :aria-labelledby="'interview-bank-' + group.id">
      <h3 :id="'interview-bank-' + group.id">{{ group.label }}</h3>
      <ol class="bank-questions">
        <li v-for="question in group.questions" :key="question.prompt">
          <details open>
            <summary><span class="topic-tag">{{ question.source ? '公開回報・改寫' : '練習題' }}</span><span>{{ question.prompt }}</span></summary>
            <div class="bank-answer">
              <h4>面試短答</h4>
              <p>{{ question.guide }}</p>
              <details class="bank-lesson">
                <summary>完整教學與例子</summary>
                <p>{{ debriefLessons.get(question.prompt) }}</p>
              </details>
              <a v-if="question.source" class="source" :href="question.source" target="_blank" rel="noopener noreferrer">查看公開回報 ↗</a>
              <a v-if="question.reference" class="source" :href="question.reference" target="_blank" rel="noopener noreferrer">技術文件 ↗</a>
            </div>
          </details>
        </li>
      </ol>
    </section>
  </section>
</template>

<style scoped>
.company-bank { margin-block: 0 2rem; padding: clamp(.85rem, 3vw, 1.6rem); scroll-margin-top: 5rem; border: 1px solid var(--practice-border); border-radius: 1rem; background: var(--practice-card); }
.bank-heading h2 { font-size: clamp(1.35rem, 4vw, 1.9rem); font-weight: 750; }
.bank-heading p, .bank-note, .bank-empty, .bank-count { color: var(--practice-muted); }
.bank-heading p, .bank-note, .bank-answer p { line-height: 1.7; }
.bank-controls { display: flex; align-items: flex-end; flex-wrap: wrap; gap: .55rem 1rem; margin: .9rem 0 1.15rem; }
.bank-controls label { font-weight: 650; }
.bank-controls select { display: block; min-height: 44px; max-width: 100%; margin-top: .25rem; padding: .4rem .65rem; border: 1px solid var(--practice-border); border-radius: .5rem; background: var(--practice-card); color: var(--practice-text); }
.bank-controls .bank-choice { display: inline-flex; align-items: center; min-height: 44px; gap: .35rem; cursor: pointer; }
.bank-choice input { accent-color: var(--practice-accent); }
.bank-count { align-self: center; font-size: .9rem; }
.bank-group { border-top: 1px solid var(--practice-border); padding-block: .85rem; }
.bank-group h3 { font-size: 1.2rem; font-weight: 750; }
.source { display: inline-flex; align-items: center; min-height: 44px; color: var(--practice-accent); font-size: .91rem; text-decoration: underline; text-underline-offset: .2em; overflow-wrap: anywhere; }
.bank-questions { list-style: none; margin: .5rem 0 0; padding: 0; }
.bank-questions li { border-top: 1px solid var(--practice-border); }
.bank-questions summary { min-height: 44px; padding: .6rem .15rem; cursor: pointer; font-weight: 650; line-height: 1.6; overflow-wrap: anywhere; }
.bank-questions summary::marker { color: var(--practice-accent); }
.topic-tag { display: inline-block; margin: 0 .45rem .2rem 0; padding: .04rem .38rem; border-radius: .35rem; background: var(--practice-selected); color: var(--practice-accent); font-size: .76rem; }
.bank-answer { padding: .2rem .5rem .7rem; }
.bank-lesson { margin-top: .5rem; }
.bank-lesson summary { color: var(--practice-accent); }
.bank-answer h4 { color: var(--practice-accent); font-weight: 750; }
.company-bank :is(a, select, input, summary):focus-visible { outline: 2px solid var(--practice-accent); outline-offset: 3px; }
</style>
