<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ssrOralLink, ssrOralTitle } from '@/data/ssrInterview'
import { learnLevels, learnProjects, learnTopics, lessonPath, projectPath, type LearnProject } from './catalog'
import { getRoadmapQuestionLesson, resolveRoadmap, roadmapProjects, roadmapQuestions, roadmapReferences, type FrameworkPath } from './roadmap'
import { useLearnProgress } from './progress'
import { assessProject } from './projectAssessment'
import { useProjectProgress } from './projectProgress'

const route = useRoute()
const router = useRouter()
const { progress, storageUnavailable } = useLearnProgress()
const { projectProgress } = useProjectProgress()
const framework = computed<FrameworkPath>({
  get: () => route.query.framework === 'react' ? 'react' : 'vue',
  set: next => { void router.replace({ query: { ...route.query, framework: next }, hash: route.hash }) },
})
const completed = (id: string) => Boolean(progress.value.entries[id]?.completedAt)
const stages = computed(() => resolveRoadmap(framework.value).map(stage => ({
  ...stage,
  completed: stage.lessons.filter(lesson => completed(lesson.id)).length,
  minutes: stage.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0),
})))
const routeLessons = computed(() => stages.value.flatMap(stage => stage.lessons))
const finished = computed(() => routeLessons.value.filter(lesson => completed(lesson.id)).length)
const nextLesson = computed(() => routeLessons.value.find(lesson => !completed(lesson.id)))
const projects = roadmapProjects.flatMap(item => {
  const project = learnProjects.find(candidate => candidate.level === item.level)
  return project ? [{ ...item, project }] : []
})
const projectLink = (project: LearnProject) => ({ path: projectPath(project), query: { framework: framework.value } })
const projectCards = computed(() => projects.map(item => ({
  ...item, assessment: assessProject(item.project, projectProgress.value[item.project.slug]),
})))
const passedProjects = computed(() => projectCards.value.filter(item => item.assessment.passed).length)
const nextProject = computed(() => {
  const nextLevel = nextLesson.value?.level
  const boundary = nextLevel ? projects.findIndex(item => item.level === nextLevel) : projects.length
  return projectCards.value.slice(0, Math.max(0, boundary)).find(item => !item.assessment.passed)?.project
})
const questions = roadmapQuestions.map(entry => ({ ...entry, lesson: getRoadmapQuestionLesson(entry) }))
const status = (id: string) => completed(id) ? '已完成' : progress.value.entries[id] ? '學習中' : '未開始'
</script>

<template>
  <div class="learn-wrap roadmap">
    <header class="learn-subhead">
      <RouterLink to="/learn" class="learn-back">← 前端教學</RouterLink>
      <h1>前端學習路線</h1>
      <p>先掌握瀏覽器裡的結構、版面與互動，再選一個框架練習資料與狀態。每一階段都有可操作的成果和驗收條件。</p>
    </header>

    <section class="learn-panel roadmap-overview" aria-labelledby="roadmap-progress">
      <div>
        <h2 id="roadmap-progress">我的學習進度</h2>
        <label for="roadmap-total">完成 {{ finished }}／{{ routeLessons.length }} 堂</label>
        <progress id="roadmap-total" :value="finished" :max="routeLessons.length"></progress>
        <p>實戰專題自評通過 {{ passedProjects }}／{{ projects.length }} 個</p>
        <p>{{ storageUnavailable ? '這個瀏覽器目前無法保存進度。' : '進度保存在這個瀏覽器。修完每堂課的練習清單與觀念檢核後，可以標記完成。' }}</p>
      </div>
      <fieldset>
        <legend>框架支線</legend>
        <label><input v-model="framework" type="radio" name="roadmap-framework" value="vue"> Vue</label>
        <label><input v-model="framework" type="radio" name="roadmap-framework" value="react"> React</label>
      </fieldset>
      <div class="roadmap-next" aria-live="polite">
        <template v-if="nextProject">
          <p>建議實作 <strong>{{ nextProject.title }}</strong></p>
          <RouterLink :to="projectLink(nextProject)" class="learn-button">開啟建議專題</RouterLink>
        </template>
        <template v-else-if="nextLesson">
          <p>建議下一堂 <strong>{{ nextLesson.title }}</strong></p>
          <RouterLink :to="{ path: lessonPath(nextLesson), query: { framework } }" class="learn-button">開啟建議課程</RouterLink>
        </template>
        <p v-else>這條路線的課程與專題自評已完成。</p>
      </div>
    </section>

    <section class="learn-panel" aria-labelledby="roadmap-method">
      <h2 id="roadmap-method">每堂課怎麼練</h2>
      <ol class="learn-list learn-ordered">
        <li>先讀學習目標，操作範例，確認看得懂輸入、畫面和結果之間的關係。</li>
        <li>下載起始檔獨立完成，再對照清單。卡住時依序開提示，並試著用另一組資料驗證。</li>
        <li>答對觀念檢核後標記完成。再口頭回答課後面試題，說明成因、解法和驗證方式。</li>
      </ol>
    </section>

    <section class="learn-panel roadmap-setup" aria-labelledby="roadmap-prepare">
      <h2 id="roadmap-prepare">開始前準備</h2>
      <ol class="learn-list learn-ordered">
        <li>選一套編輯器和瀏覽器，知道怎麼開啟 DevTools 的 Elements、Console 和 Network。</li>
        <li>在自己的練習資料夾建立 HTML 頁，用瀏覽器打開，改一行文字後重新整理。</li>
        <li>使用 Git 記錄每項練習的改動。需要編譯的 ZIP 練習，依 README 的版本與指令啟動。</li>
      </ol>
    </section>

    <nav class="learn-topic-nav roadmap-jumps" aria-label="學習路線章節">
      <a v-for="stage in stages" :key="stage.id" :href="'#roadmap-' + stage.id">{{ stage.title }}</a>
      <a href="#roadmap-projects">實戰專題</a>
      <a href="#roadmap-questions">常見問題</a>
    </nav>

    <section v-for="stage in stages" :id="'roadmap-' + stage.id" :key="stage.id" class="learn-panel roadmap-stage">
      <div class="learn-section-header">
        <h2>{{ stage.title }}</h2>
        <span>{{ learnLevels[stage.level] }} · 完成 {{ stage.completed }}／{{ stage.lessons.length }} 堂</span>
      </div>
      <p>{{ stage.description }} 課程與練習約 {{ stage.minutes }} 分鐘。</p>
      <p class="roadmap-check"><strong>階段驗收</strong> {{ stage.check }}</p>
      <details class="learn-details roadmap-lessons">
        <summary>查看 {{ stage.lessons.length }} 堂課與進度</summary>
        <ol>
          <li v-for="lesson in stage.lessons" :key="lesson.id">
            <RouterLink :to="{ path: lessonPath(lesson), query: { framework } }">{{ lesson.title }}</RouterLink>
            <span>{{ learnTopics[lesson.topic].label }} · <span :class="{ 'learn-done': completed(lesson.id) }">{{ status(lesson.id) }}</span></span>
          </li>
        </ol>
      </details>
      <RouterLink v-if="stage.project" :to="projectLink(stage.project)" class="roadmap-project-link">查看結課專題 · {{ stage.project.title }} →</RouterLink>
    </section>

    <section id="roadmap-projects" class="learn-directory" aria-labelledby="roadmap-project-title">
      <h2 id="roadmap-project-title">實戰專題</h2>
      <p class="learn-path-intro">先試著完成任務，再用專題頁的起始檔、評分表和示範逐項核對。中階和高階提供的參考專案使用 Vue，選 React 也可以按同一規格完成。</p>
      <div class="learn-path-grid">
        <article v-for="item in projectCards" :key="item.level" class="learn-path-card">
          <h3>{{ learnLevels[item.level] }} · {{ item.title }}</h3>
          <p>{{ item.steps }}</p>
          <p class="learn-path-next">{{ item.evidence }}</p>
          <p :class="{ 'learn-done': item.assessment.passed }">
            {{ item.assessment.label }} · {{ item.assessment.score }}／{{ item.assessment.total }} 分
          </p>
          <RouterLink :to="projectLink(item.project)" class="learn-button">查看專題與驗收</RouterLink>
        </article>
      </div>
    </section>

    <section id="roadmap-questions" class="learn-directory" aria-labelledby="roadmap-question-title">
      <h2 id="roadmap-question-title">學習常見問題</h2>
      <details v-for="entry in questions" :key="entry.question" class="learn-details">
        <summary>{{ entry.question }}</summary>
        <p>{{ entry.answer }}</p>
        <RouterLink v-if="entry.lesson" :to="lessonPath(entry.lesson)" class="roadmap-project-link">回看 {{ entry.lesson.title }} →</RouterLink>
      </details>
      <p class="learn-path-intro">每堂課的觀念檢核後有一題依教材編排的面試題。完整題庫與 MP3 可以另外複習。</p>
      <nav class="learn-topic-nav" aria-label="面試複習">
        <RouterLink to="/interview-practice">開啟完整面試題庫</RouterLink>
        <RouterLink :to="ssrOralLink">{{ ssrOralTitle }}</RouterLink>
      </nav>
    </section>

    <nav class="learn-topic-nav roadmap-jumps" aria-label="官方學習資料">
      <a v-for="reference in roadmapReferences" :key="reference.url" :href="reference.url" target="_blank" rel="noopener noreferrer">{{ reference.label }}</a>
    </nav>
  </div>
</template>
