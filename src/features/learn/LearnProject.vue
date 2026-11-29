<script setup lang="ts">
import { useRoute } from 'vue-router'
import { findLesson, learnProject, lessonPath, starterPath } from './catalog'
import LearnDemo from './LearnDemo.vue'
import LearnMissing from './LearnMissing.vue'

const route = useRoute()
const prerequisites = learnProject.prerequisites.map(findLesson).filter(item => item !== undefined)
</script>

<template>
  <LearnMissing v-if="route.params.slug !== learnProject.slug" />
  <div v-else class="learn-wrap">
    <header class="learn-subhead">
      <RouterLink to="/learn" class="learn-back">← 前端教學</RouterLink>
      <h1>{{ learnProject.title }}</h1>
      <p>{{ learnProject.description }}</p>
      <div class="learn-lesson-meta"><span>初階專題</span><span>約 2–3 小時</span></div>
    </header>
    <div class="learn-lesson-layout">
      <aside class="learn-outline">
        <section aria-labelledby="project-prereqs">
          <h2 id="project-prereqs">先備課程</h2>
          <RouterLink v-for="lesson in prerequisites" :key="lesson.id" :to="lessonPath(lesson)">{{ lesson.title }}</RouterLink>
        </section>
      </aside>
      <article class="learn-reading">
        <section class="learn-panel">
          <h2>製作步驟</h2>
          <ol class="learn-list learn-ordered">
            <li v-for="step in learnProject.steps" :key="step">{{ step }}</li>
          </ol>
          <a class="learn-button" :href="starterPath(learnProject.starter)" :download="learnProject.starter + '.html'">下載專題起始檔</a>
        </section>
        <LearnDemo :demo="learnProject.demo" :title="learnProject.title" tall />
        <section class="learn-panel">
          <h2>交付與自評</h2>
          <p>{{ learnProject.submission }}</p>
          <dl class="learn-rubric">
            <div v-for="row in learnProject.rubric" :key="row.label">
              <dt>{{ row.label }} <strong>{{ row.points }} 分</strong></dt><dd>{{ row.evidence }}</dd>
            </div>
          </dl>
        </section>
      </article>
    </div>
  </div>
</template>
