<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { findLesson, learnLevels, learnProjects, lessonPath, starterPath, type LearnProject } from './catalog'
import LearnDemo from './LearnDemo.vue'
import LearnMissing from './LearnMissing.vue'
import { assessProject, projectPassingScore, sumCheckPoints } from './projectAssessment'
import { useProjectProgress } from './projectProgress'

const route = useRoute()
const learnProject = computed(() => learnProjects.find(item => item.slug === route.params.slug))
const prerequisites = computed(() => learnProject.value?.prerequisites.map(findLesson).filter(item => item !== undefined) ?? [])
const { projectProgress, projectStorageUnavailable, setProjectCheck } = useProjectProgress()
const checked = computed(() => new Set(learnProject.value && projectProgress.value[learnProject.value.slug]))
const assessment = computed(() => learnProject.value && assessProject(learnProject.value, projectProgress.value[learnProject.value.slug]))
const roadmapLink = computed(() => ({
  path: '/learn/roadmap',
  query: { framework: route.query.framework === 'react' ? 'react' : undefined },
}))

function changeCheck(project: LearnProject, id: string, event: Event) {
  if (event.target instanceof HTMLInputElement) setProjectCheck(project, id, event.target.checked)
}
</script>

<template>
  <LearnMissing v-if="!learnProject" />
  <div v-else class="learn-wrap">
    <header class="learn-subhead">
      <nav class="learn-breadcrumb" aria-label="目前位置">
        <RouterLink to="/learn">← 前端教學</RouterLink>
        <RouterLink :to="roadmapLink">學習路線</RouterLink>
      </nav>
      <h1>{{ learnProject.title }}</h1>
      <p>{{ learnProject.description }}</p>
      <div class="learn-lesson-meta"><span>{{ learnLevels[learnProject.level] }}專題</span><span>{{ learnProject.duration }}</span></div>
    </header>
    <div class="learn-lesson-layout">
      <aside class="learn-outline">
        <section aria-labelledby="project-prereqs">
          <h2 id="project-prereqs">先備課程</h2>
          <RouterLink v-for="lesson in prerequisites" :key="lesson.id" :to="lessonPath(lesson)">{{ lesson.title }}</RouterLink>
        </section>
        <a href="#project-assessment">前往交付與自評</a>
      </aside>
      <article class="learn-reading">
        <section class="learn-panel">
          <h2>製作步驟</h2>
          <ol class="learn-list learn-ordered">
            <li v-for="step in learnProject.steps" :key="step">{{ step }}</li>
          </ol>
          <a class="learn-button" :href="starterPath(learnProject.starter, learnProject.starterFormat)" download>{{ learnProject.starterFormat === 'zip' ? '下載專題 ZIP' : '下載專題起始檔' }}</a>
        </section>
        <LearnDemo id="project-demo" :demo="learnProject.demo" :title="learnProject.title" :forms="learnProject.demoForms" tall />
        <section v-if="assessment" id="project-assessment" class="learn-panel project-assessment" aria-labelledby="project-assessment-title">
          <h2 id="project-assessment-title">交付與自評</h2>
          <p>{{ learnProject.submission }}</p>
          <p>實際確認每項成果後再勾選。累計達 {{ projectPassingScore }} 分且完成所有必做項目，即通過自評。</p>
          <div class="project-score">
            <p role="status" :class="{ 'learn-done': assessment.passed }">
              <strong>{{ assessment.score }}／{{ assessment.total }} 分</strong>
              <span>{{ assessment.label }} · 已核對 {{ assessment.checkedCount }}／{{ assessment.checkCount }} 項</span>
              <span v-if="assessment.missingRequired.length">還有 {{ assessment.missingRequired.length }} 項必做</span>
            </p>
            <progress aria-label="專題自評分數" :value="assessment.score" :max="assessment.total"></progress>
          </div>
          <p class="learn-notice">{{ projectStorageUnavailable ? '目前無法儲存，重新整理或關閉網站會失去這次勾選。' : '勾選結果只儲存在這個瀏覽器。' }}</p>
          <fieldset v-for="group in learnProject.rubric" :key="group.label" class="project-criteria">
            <legend>{{ group.label }} <span>{{ sumCheckPoints(group.checks) }} 分</span></legend>
            <label v-for="check in group.checks" :key="check.id" class="project-check">
              <input type="checkbox" :checked="checked.has(check.id)" @change="changeCheck(learnProject, check.id, $event)">
              <span>{{ check.label }}<small v-if="check.required">必做</small></span>
              <span>{{ check.points }} 分</span>
            </label>
          </fieldset>
          <RouterLink v-if="assessment.passed" :to="roadmapLink" class="learn-button">回學習路線看下一步</RouterLink>
        </section>
      </article>
    </div>
  </div>
</template>
