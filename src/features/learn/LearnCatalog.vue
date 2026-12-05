<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findLesson, learnLevelGuides, learnLevels, learnProjects, learnTopicKeys, learnTopics, lessonPath, lessons, lessonsAtLevel, projectPath } from './catalog'
import type { LearnLevel, LearnTopic } from './catalog'
import LearnMissing from './LearnMissing.vue'
import { useLearnProgress } from './progress'

const route = useRoute()
const router = useRouter()
const { progress, storageUnavailable } = useLearnProgress()
const topic = computed(() => typeof route.params.topic === 'string' && Object.hasOwn(learnTopics, route.params.topic)
  ? route.params.topic as LearnTopic : undefined)
const invalidTopic = computed(() => Boolean(route.params.topic) && !topic.value)
const level = computed(() => typeof route.query.level === 'string' && Object.hasOwn(learnLevels, route.query.level)
  ? route.query.level as LearnLevel : '')
const searchQuery = (raw: unknown) => typeof raw === 'string' ? raw.trim().slice(0, 80) : ''
const search = ref(searchQuery(route.query.q))
watch(() => route.query.q, value => { search.value = searchQuery(value) })

const normalize = (value: string) => value.normalize('NFKC').toLocaleLowerCase()
const filtered = computed(() => {
  const terms = normalize(searchQuery(route.query.q)).split(/\s+/).filter(Boolean)
  return lessons.filter(lesson => {
    if (topic.value && topic.value !== lesson.topic || level.value && level.value !== lesson.level) return false
    const keywords = normalize([lesson.title, lesson.summary, learnTopics[lesson.topic].label, ...lesson.keywords].join(' '))
    return terms.every(term => keywords.includes(term))
  })
})
const lastLesson = computed(() => findLesson(progress.value.lastLessonId || ''))
const completed = computed(() => lessons.filter(lesson => progress.value.entries[lesson.id]?.completedAt).length)
const topicTitle = computed(() => topic.value ? learnTopics[topic.value].label : '')
const nextLesson = computed(() => lastLesson.value || lessons[0]!)
const filterQuery = computed(() => ({ level: level.value || undefined, q: searchQuery(route.query.q) || undefined }))
const learningPaths = computed(() => learnLevelGuides.map(guide => {
  const path = lessonsAtLevel(guide.level)
  const remaining = path.filter(lesson => !progress.value.entries[lesson.id]?.completedAt)
  const savedId = progress.value.lastLessonId
  const resume = remaining.find(lesson => lesson.id === savedId)
    ?? remaining.filter(lesson => progress.value.entries[lesson.id]).sort((first, second) =>
      progress.value.entries[second.id]!.startedAt.localeCompare(progress.value.entries[first.id]!.startedAt))[0]
  const project = learnProjects.find(item => item.level === guide.level)
  const destination = resume ?? remaining[0]
  return {
    ...guide,
    total: path.length,
    completed: path.length - remaining.length,
    to: destination ? lessonPath(destination) : project ? projectPath(project) : '/learn',
    action: resume ? '繼續學習' : remaining.length === path.length ? '從這裡開始' : destination ? '接著學習' : '前往結課專題',
    nextTitle: destination?.title ?? project?.title,
  }
}))

function updateQuery(nextLevel = level.value) {
  void router.replace({ path: route.path, query: { level: nextLevel || undefined, q: searchQuery(search.value) || undefined }, hash: route.hash })
}
</script>

<template>
  <LearnMissing v-if="invalidTopic" />
  <div v-else class="learn-wrap learn-catalog">
    <section v-if="!topic" class="learn-hero" aria-labelledby="learn-title">
      <div class="learn-hero-copy">
        <h1 id="learn-title">前端教學</h1>
        <p>從網頁結構、版面到互動，練習七個前端主題，做出第一個響應式作品。</p>
        <div class="learn-actions">
          <RouterLink :to="lessonPath(nextLesson)" class="learn-primary">{{ lastLesson ? '繼續上次的課程' : '從第一堂開始' }}</RouterLink>
          <RouterLink to="/learn/roadmap" class="learn-secondary">看完整學習路線</RouterLink>
          <a href="#learn-paths" class="learn-secondary">選擇學習程度</a>
          <a href="#learn-projects" class="learn-secondary">查看實作專題</a>
        </div>
        <p><RouterLink to="/" class="roadmap-project-link">第一次接觸？先用咖啡點餐認識前端 →</RouterLink></p>
      </div>
      <div class="learn-hero-track">
        <div class="learn-track-header"><h2>七個學習主題</h2><span>完成 {{ completed }}／{{ lessons.length }} 堂</span></div>
        <ol>
          <li v-for="entry in learnTopicKeys" :key="entry">
            <span :class="'learn-track-symbol learn-track-' + entry" aria-hidden="true">{{ learnTopics[entry].symbol }}</span>
            <RouterLink :to="'/learn/' + entry">{{ learnTopics[entry].label }}</RouterLink>
          </li>
        </ol>
      </div>
    </section>
    <header v-else class="learn-subhead">
      <RouterLink to="/learn" class="learn-back">← 前端教學</RouterLink>
      <h1>{{ topicTitle }} 教學</h1>
      <p>{{ learnTopics[topic].description }}</p>
    </header>

    <section v-if="!topic" class="learn-directory" aria-labelledby="ai-workshop-entry">
      <h2 id="ai-workshop-entry">AI 前端教學</h2>
      <p class="learn-path-intro">用 AI 做需求圖解、前後端分工、開發與測試。從一個 Vue 搜尋實例走到可驗收的規格。</p>
      <RouterLink to="/learn/ai-frontend" class="learn-button">開始 AI 前端工作坊 →</RouterLink>
    </section>
    <section v-if="!topic" id="learn-paths" class="learn-directory" aria-labelledby="learn-paths-title">
      <h2 id="learn-paths-title">找到適合的學習起點</h2>
      <p class="learn-path-intro">選擇最符合目前能力的描述，就能開始或接續該程度的課程。</p>
      <div class="learn-path-grid">
        <article v-for="path in learningPaths" :key="path.level" class="learn-path-card">
          <div class="learn-card-meta">
            <h3>{{ learnLevels[path.level] }}</h3>
            <span>完成 {{ path.completed }}／{{ path.total }} 堂</span>
          </div>
          <p class="learn-path-readiness">{{ path.readiness }}</p>
          <p>{{ path.outcome }}</p>
          <p v-if="path.nextTitle" class="learn-path-next">{{ path.nextTitle }}</p>
          <div class="learn-path-actions">
            <RouterLink :to="path.to" class="learn-button" :aria-label="learnLevels[path.level] + '：' + path.action">{{ path.action }}</RouterLink>
            <RouterLink :to="{ path: '/learn', query: { level: path.level }, hash: '#learn-directory' }"
              :aria-label="'查看' + learnLevels[path.level] + '課程'">查看全部 {{ path.total }} 堂</RouterLink>
          </div>
        </article>
      </div>
    </section>

    <section class="learn-directory" aria-labelledby="learn-directory">
      <div class="learn-section-header"><h2 id="learn-directory">課程目錄</h2><span aria-live="polite">{{ filtered.length }} 堂課</span></div>
      <nav class="learn-topic-nav" aria-label="教學主題">
        <RouterLink :to="{ path: '/learn', query: filterQuery }" :aria-current="!topic ? 'page' : undefined">全部主題</RouterLink>
        <RouterLink v-for="entry in learnTopicKeys" :key="entry" :to="{ path: '/learn/' + entry, query: filterQuery }" :aria-current="entry === topic ? 'page' : undefined">{{ learnTopics[entry].label }}</RouterLink>
      </nav>
      <form class="learn-filter" @submit.prevent="updateQuery()">
        <label>課程程度
          <select :value="level" @change="updateQuery(($event.target as HTMLSelectElement).value as LearnLevel | '')">
            <option value="">全部程度</option>
            <option v-for="(label, value) in learnLevels" :key="value" :value="value">{{ label }}</option>
          </select>
        </label>
        <label class="learn-search">搜尋課程
          <input v-model="search" type="search" maxlength="80" placeholder="輸入關鍵字，例如 Grid">
        </label>
        <button type="submit" class="learn-button">搜尋</button>
      </form>
      <p v-if="storageUnavailable" class="learn-notice" role="status">這個瀏覽器目前無法保存進度，課程仍可閱讀與練習。</p>
      <div v-if="filtered.length" class="learn-course-grid">
        <article v-for="lesson in filtered" :key="lesson.id" class="learn-course-card">
          <div class="learn-card-meta">
            <span :class="'learn-topic-tag learn-track-' + lesson.topic">{{ learnTopics[lesson.topic].label }}</span>
            <span v-if="progress.entries[lesson.id]?.completedAt" class="learn-done">已完成</span>
            <span v-else-if="progress.entries[lesson.id]">學習中</span>
          </div>
          <h3><RouterLink :to="lessonPath(lesson)">{{ lesson.title }}</RouterLink></h3>
          <p>{{ lesson.summary }}</p>
          <div class="learn-card-footer"><span>{{ learnLevels[lesson.level] }} · {{ lesson.minutes }} 分鐘</span><RouterLink :to="lessonPath(lesson)" :aria-label="'開始學習：' + lesson.title">開始學習 <span aria-hidden="true">↗</span></RouterLink></div>
        </article>
      </div>
      <div v-else class="learn-empty">
        <p>{{ level && !lessons.some(lesson => lesson.level === level) ? '這個程度目前還沒有已開放的課程。' : '找不到符合條件的課程。' }}</p>
        <button type="button" class="learn-button" @click="search = ''; updateQuery('')">清除篩選</button>
      </div>
    </section>

    <section v-if="!topic" id="learn-projects" class="learn-directory" aria-labelledby="learn-project-title">
      <h2 id="learn-project-title">實作專題</h2>
      <article v-for="project in learnProjects" :key="project.slug" class="learn-project-strip">
        <div><h3>{{ learnLevels[project.level] }} · {{ project.title }}</h3><p>{{ project.description }}</p></div>
        <RouterLink class="learn-secondary" :to="projectPath(project)">查看{{ learnLevels[project.level] }}專題</RouterLink>
      </article>
    </section>
    <section v-if="!topic" class="learn-directory" aria-labelledby="learn-after-class">
      <h2 id="learn-after-class">課後面試練習</h2>
      <p class="learn-path-intro">每堂課的檢核後有一題配合教材的面試題。修完主題後，也可以用完整題庫與 MP3 複習。</p>
      <RouterLink to="/interview-practice" class="learn-secondary">開啟完整面試題庫</RouterLink>
    </section>
  </div>
</template>
