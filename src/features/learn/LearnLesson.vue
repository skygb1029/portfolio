<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ssrOralLink, ssrOralTitle } from '@/data/ssrInterview'
import LearnDemo from './LearnDemo.vue'
import LearnMissing from './LearnMissing.vue'
import { findLesson, learnLevels, learnProjects, learnTopics, lessonBodyFile, lessonNeighbors, lessonPath, lessons, projectPath, starterPath, type Lesson } from './catalog'
import { renderLessonMarkdown } from './markdown'
import { useLearnProgress } from './progress'
import { findLessonInterview } from './lessonInterview'
import { resolveRoadmap } from './roadmap'
import { startLearningVisit } from './learningVisit'

const route = useRoute()
const files = import.meta.glob<string>('./content/*.md', { query: '?raw', import: 'default', eager: true })
const lesson = computed(() => lessons.find(item => item.topic === route.params.topic && item.slug === route.params.lesson))
const interview = computed(() => lesson.value && findLessonInterview(lesson.value.id))
const body = computed(() => lesson.value && renderLessonMarkdown(files['./content/' + lessonBodyFile(lesson.value)] || '', true))
const prerequisites = computed(() => (lesson.value?.prerequisites || []).map(findLesson).filter(item => item !== undefined))
const roadmapContext = computed(() => {
  const framework = route.query.framework
  if (framework !== 'vue' && framework !== 'react') return
  const sequence = resolveRoadmap(framework).flatMap(stage => stage.lessons)
  const index = sequence.findIndex(item => item.id === lesson.value?.id)
  if (index < 0) return
  const previous = sequence[index - 1]
  const next = sequence[index + 1]
  return { framework, previous, next, completesLevel: next?.level !== lesson.value?.level }
})
const neighbors = computed(() => roadmapContext.value ?? (lesson.value && lessonNeighbors(lesson.value)))
const courseLink = (item: Lesson) => ({ path: lessonPath(item), query: { framework: roadmapContext.value?.framework } })
const project = computed(() => learnProjects.find(item => item.level === lesson.value?.level))
const starterFile = computed(() => lesson.value && starterPath(lesson.value.starter, lesson.value.starterFormat))
const { progress, storageUnavailable, visit, complete } = useLearnProgress()
const completed = computed(() => Boolean(lesson.value && progress.value.entries[lesson.value.id]?.completedAt))
const answer = ref<number | null>(null)
const quizFeedback = ref<'correct' | 'retry' | ''>('')
const checks = ref<string[]>([])
const copyFeedback = ref('')
const learningVisit = shallowRef<ReturnType<typeof startLearningVisit>>()
const canComplete = computed(() => Boolean(lesson.value && quizFeedback.value === 'correct' && checks.value.length === lesson.value.exercise.checks.length))

watch(() => lesson.value?.id, id => {
  answer.value = null
  quizFeedback.value = ''
  checks.value = []
  copyFeedback.value = ''
  learningVisit.value = id ? startLearningVisit(id) : undefined
  if (id) visit(id)
}, { immediate: true })
watch(answer, () => { quizFeedback.value = '' })

function checkAnswer() {
  if (!lesson.value || answer.value === null) return
  quizFeedback.value = answer.value === lesson.value.exercise.quiz.correct ? 'correct' : 'retry'
  if (quizFeedback.value === 'correct') learningVisit.value?.completeQuiz()
}

function finishLesson() {
  if (lesson.value && canComplete.value && !completed.value) complete(lesson.value.id)
}

async function copyExample(event: MouseEvent) {
  const button = event.target instanceof Element && event.target.closest<HTMLButtonElement>('[data-copy-code]')
  const code = button && button.parentElement?.querySelector('code')?.textContent
  if (!code) return
  try {
    await navigator.clipboard.writeText(code)
    copyFeedback.value = '已複製程式碼。'
  } catch {
    copyFeedback.value = '請選取範例中的程式碼並手動複製。'
  }
}
</script>

<template>
  <LearnMissing v-if="!lesson" />
  <div v-else class="learn-wrap">
    <header class="learn-subhead">
      <nav class="learn-breadcrumb" aria-label="目前位置">
        <RouterLink to="/learn">前端教學</RouterLink><span aria-hidden="true">/</span>
        <RouterLink :to="'/learn/' + lesson.topic">{{ learnTopics[lesson.topic].label }}</RouterLink>
      </nav>
      <h1>{{ lesson.title }}</h1>
      <p>{{ lesson.summary }}</p>
      <div class="learn-lesson-meta">
        <span>{{ learnLevels[lesson.level] }} · {{ lesson.minutes }} 分鐘</span>
        <span v-if="lesson.tools">{{ lesson.tools }}</span>
        <span v-if="lesson.verifiedOn">驗證於 <time :datetime="lesson.verifiedOn">{{ lesson.verifiedOn }}</time></span>
        <span v-if="completed" class="learn-done">已完成</span>
      </div>
    </header>
    <div :key="lesson.id" class="learn-lesson-layout">
      <aside class="learn-outline">
        <nav aria-labelledby="lesson-outline-title">
          <h2 id="lesson-outline-title">本課內容</h2>
          <a v-for="heading in body?.headings" :key="heading.id" :href="'#' + heading.id">{{ heading.title }}</a>
          <a href="#lesson-exercise">動手練習</a>
          <a href="#lesson-quiz">觀念檢核</a>
          <a v-if="interview" href="#lesson-interview">課後面試練習</a>
        </nav>
        <section v-if="prerequisites.length" aria-labelledby="lesson-prereqs">
          <h2 id="lesson-prereqs">先備課程</h2>
          <RouterLink v-for="item in prerequisites" :key="item.id" :to="lessonPath(item)">{{ item.title }}</RouterLink>
        </section>
      </aside>
      <article class="learn-reading">
        <section class="learn-panel">
          <h2>學習目標</h2>
          <ul class="learn-list"><li v-for="goal in lesson.goals" :key="goal">{{ goal }}</li></ul>
        </section>
        <div class="learn-prose" @click="copyExample" v-html="body?.html"></div>
        <p class="sr-only" role="status">{{ copyFeedback }}</p>
        <LearnDemo
          :demo="lesson.demo" :title="lesson.title" :forms="lesson.demoForms"
          @started="learningVisit?.startPractice()" @failed="learningVisit?.failPractice($event)"
        />
        <section id="lesson-exercise" class="learn-panel learn-exercise">
          <h2>動手練習</h2>
          <p>{{ lesson.exercise.task }}</p>
          <a class="learn-button" :href="starterFile" download>{{ lesson.starterFormat === 'zip' ? '下載練習專案 ZIP' : '下載起始檔' }}</a>
          <details v-for="(hint, index) in lesson.exercise.hints" :key="hint" class="learn-details">
            <summary>提示 {{ index + 1 }}</summary><p>{{ hint }}</p>
          </details>
          <details class="learn-details"><summary>查看參考解法</summary><p>{{ lesson.exercise.solution }}</p></details>
          <fieldset class="learn-checks">
            <legend>完成後逐項確認</legend>
            <label v-for="check in lesson.exercise.checks" :key="check"><input v-model="checks" type="checkbox" :value="check">{{ check }}</label>
          </fieldset>
        </section>
        <section id="lesson-quiz" class="learn-panel">
          <h2>觀念檢核</h2>
          <RouterLink class="learn-secondary" :to="{ path: '/interview-practice', query: { mode: 'exam', examTopic: 'learn-' + lesson.topic }, hash: '#interview-exam' }">抽這類題目做考卷 →</RouterLink>
          <form @submit.prevent="checkAnswer">
            <fieldset class="learn-checks">
              <legend>{{ lesson.exercise.quiz.question }}</legend>
              <label v-for="(option, index) in lesson.exercise.quiz.options" :key="option"><input v-model="answer" type="radio" :value="index" :name="'quiz-' + lesson.id">{{ option }}</label>
            </fieldset>
            <button class="learn-button" type="submit" :disabled="answer === null">檢查答案</button>
            <p class="learn-feedback" role="status">
              {{ quizFeedback === 'correct' ? lesson.exercise.quiz.feedback : quizFeedback === 'retry' ? '再想一下。可以回到觀念說明確認後重試。' : '' }}
            </p>
          </form>
          <details class="learn-panel">
            <summary>學習模式：看簡易答案與完整教學</summary>
            <p><strong>簡易答案：</strong>{{ lesson.exercise.quiz.options[lesson.exercise.quiz.correct] }}</p>
            <p><strong>完整教學：</strong>{{ lesson.exercise.quiz.feedback }}</p>
            <p><strong>動手實作：</strong>{{ lesson.exercise.task }}</p>
            <a href="#lesson-exercise">回到本課練習 ↑</a>
          </details>
        </section>
        <section class="learn-panel learn-finish">
          <div>
            <h2>學習進度</h2>
            <p v-if="storageUnavailable" role="status">這個瀏覽器目前無法保存進度。</p>
            <p v-else>{{ completed ? '此課已記錄在這個瀏覽器。' : '完成練習清單並答對檢核題後，即可在這個瀏覽器保存進度。' }}</p>
          </div>
          <button type="button" class="learn-button" :disabled="!canComplete || completed" @click="finishLesson">{{ completed ? '已完成' : '標記為已完成' }}</button>
        </section>
        <section v-if="interview" id="lesson-interview" class="learn-panel lesson-interview" aria-labelledby="lesson-interview-title">
          <h2 id="lesson-interview-title">課後面試練習</h2>
          <p class="lesson-interview-prompt">{{ interview[0] }}</p>
          <details class="learn-details">
            <summary>查看參考答法</summary>
            <p>{{ interview[1] }}</p>
          </details>
          <nav class="learn-topic-nav" aria-label="延伸面試練習">
            <RouterLink
              :to="{ path: '/interview-practice', query: lesson.practiceTopic ? { topic: lesson.practiceTopic, level: lesson.level } : {} }"
            >前往完整面試題庫與 MP3 →</RouterLink>
            <RouterLink v-if="lesson.topic === 'vue'" :to="ssrOralLink">{{ ssrOralTitle }} →</RouterLink>
          </nav>
        </section>
        <nav class="learn-next" aria-label="課程導航">
          <RouterLink v-if="neighbors?.previous" :to="courseLink(neighbors.previous)">← 上一堂 · {{ neighbors.previous.title }}</RouterLink>
          <RouterLink v-else-if="roadmapContext" :to="{ path: '/learn/roadmap', query: { framework: roadmapContext.framework } }">← 回學習路線</RouterLink>
          <RouterLink v-else :to="{ path: '/learn', query: { level: lesson.level }, hash: '#learn-directory' }">← 同程度課程</RouterLink>
          <RouterLink v-if="project && (!neighbors?.next || roadmapContext?.completesLevel)"
            :to="{ path: projectPath(project), query: { framework: roadmapContext?.framework } }">前往實作專題 →</RouterLink>
          <RouterLink v-if="neighbors?.next" :to="courseLink(neighbors.next)">下一堂 · {{ neighbors.next.title }} →</RouterLink>
        </nav>
      </article>
    </div>
  </div>
</template>
