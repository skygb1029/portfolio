<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { difficultyLabels } from '@/data/interviewPractice'
import CssLab from '@/features/interview/CssLab.vue'
import ExperimentLab from '@/features/interview/ExperimentLab.vue'
import SsrLab from '@/features/interview/SsrLab.vue'
import StorageLab from '@/features/interview/StorageLab.vue'
import VueLab from '@/features/interview/VueLab.vue'
import { experiments } from '@/features/interview/experiments'
import { interviewLabs, labGroups, nuxtLabCode } from '@/features/interview/labCatalog'
import { labPath } from '@/features/interview/labLinks'
import '@/features/interview/labs.css'

const route = useRoute()
const router = useRouter()
const current = computed(() => interviewLabs.find(entry => entry.id === route.query.lab) ?? interviewLabs[0]!)
const selected = computed({
  get: () => current.value.id,
  set: lab => { void router.push({ path: labPath, query: { lab } }) },
})
const experiment = computed(() => experiments[current.value.id])
const index = computed(() => interviewLabs.indexOf(current.value))
const next = computed(() => interviewLabs[index.value + 1])
const previous = computed(() => interviewLabs[index.value - 1])
const questionLink = computed(() => current.value.question.writtenExam
  ? { path: '/interview-practice', query: { scope: 'written', q: 'Q' + current.value.question.writtenExam } }
  : { path: '/interview-practice', query: { topic: current.value.topic } })
const cssIds = new Set(['q6', 'q7', 'q9'])
</script>

<template>
  <div class="interview-labs">
    <header class="lab-hero">
      <div class="lab-frame">
        <RouterLink to="/interview-practice">← 回前端面試練習</RouterLink>
        <h1>面試實作室</h1>
        <p>先預測結果，再改變資料、操作介面或執行測試。做完一題可以對照答法和程式。</p>
        <p class="lab-total">共 {{ interviewLabs.length }} 個可操作實作</p>
      </div>
    </header>
    <div class="lab-frame lab-layout">
      <aside class="lab-directory" aria-label="實作目錄">
        <label for="lab-select">選擇實作題</label>
        <select id="lab-select" v-model="selected">
          <optgroup v-for="group in labGroups" :key="group.title" :label="group.title">
            <option v-for="entry in group.entries" :key="entry.id" :value="entry.id">
              {{ entry.question.writtenExam ? 'Q' + entry.question.writtenExam + ' · ' : '' }}{{ entry.question.prompt }}
            </option>
          </optgroup>
        </select>
        <nav class="lab-list" aria-label="全部實作題">
          <div v-for="group in labGroups" :key="group.title">
            <h2>{{ group.title }}</h2>
            <ul>
              <li v-for="entry in group.entries" :key="entry.id">
                <RouterLink :to="{ path: labPath, query: { lab: entry.id } }" :aria-current="entry.id === current.id ? 'page' : undefined">
                  {{ entry.question.writtenExam ? 'Q' + entry.question.writtenExam + ' · ' : '' }}{{ entry.question.prompt }}
                </RouterLink>
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      <section :key="current.id" class="lab-panel" aria-labelledby="lab-title">
        <p class="lab-caption">{{ current.question.writtenExam ? '筆試 Q' + current.question.writtenExam : 'JavaScript 實作' }} · {{ difficultyLabels[current.question.level] }}</p>
        <h2 id="lab-title">{{ current.question.prompt }}</h2>
        <ExperimentLab v-if="experiment" :experiment="experiment" />
        <CssLab v-else-if="cssIds.has(current.id)" :id="current.id" />
        <SsrLab v-else-if="current.id === 'q13'" />
        <StorageLab v-else-if="current.id === 'q15'" />
        <VueLab v-else :id="current.id" />

        <details class="lab-answer">
          <summary>{{ current.question.example || nuxtLabCode[current.id] ? '看參考答法與程式' : '看參考答法' }}</summary>
          <p>{{ current.question.answer }}</p>
          <pre v-if="current.question.example || nuxtLabCode[current.id]" tabindex="0" aria-label="參考程式"><code>{{ nuxtLabCode[current.id] ?? current.question.example }}</code></pre>
          <p>{{ current.question.lesson.explanation }}</p>
          <p>{{ current.question.lesson.practice }}</p>
          <a v-if="current.question.reference" class="lab-link" :href="current.question.reference.url" target="_blank" rel="noopener noreferrer">{{ current.question.reference.label }}</a>
        </details>
        <footer class="lab-footer">
          <RouterLink class="lab-link" :to="questionLink">回題庫複習</RouterLink>
          <nav class="lab-actions" aria-label="相鄰實作題">
            <RouterLink v-if="previous" class="lab-button lab-secondary" :to="{ path: labPath, query: { lab: previous.id } }">上一題</RouterLink>
            <RouterLink v-if="next" class="lab-button lab-secondary" :to="{ path: labPath, query: { lab: next.id } }">下一題</RouterLink>
          </nav>
        </footer>
      </section>
    </div>
  </div>
</template>
