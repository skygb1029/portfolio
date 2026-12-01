<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { ssrOralQuestions, ssrOralReviewLink, ssrOralTitle } from '@/data/ssrInterview'
import { labPath } from '@/features/interview/labLinks'

const emit = defineEmits<{ review: [] }>()

const step = ref(0)
const hintOpen = ref(false)
const answerOpen = ref(false)
const promptHeading = ref<HTMLElement | null>(null)
const question = computed(() => ssrOralQuestions[step.value])

async function goToStep(index: number) {
  step.value = index
  hintOpen.value = false
  answerOpen.value = false
  await nextTick()
  promptHeading.value?.focus()
}
</script>

<template>
  <section id="ssr-oral-drill" class="oral-drill" aria-labelledby="oral-drill-title">
    <div class="oral-intro">
      <h2 id="oral-drill-title">{{ ssrOralTitle }}</h2>
      <p>每題先用一句話回答。卡住時看提示，對照答法後再試一次。</p>
    </div>

    <div class="oral-step">
      <template v-if="question">
        <p class="oral-progress">第 {{ step + 1 }}／{{ ssrOralQuestions.length }} 題</p>
        <h3 ref="promptHeading" tabindex="-1">{{ question.prompt }}</h3>
        <div class="oral-actions">
          <button type="button" :aria-expanded="hintOpen" aria-controls="oral-hint" @click="hintOpen = !hintOpen">
            {{ hintOpen ? '收合提示' : '看提示' }}
          </button>
          <button type="button" :aria-expanded="answerOpen" aria-controls="oral-answer" @click="answerOpen = !answerOpen">
            {{ answerOpen ? '收合參考答法' : '對照答法' }}
          </button>
        </div>
        <div v-show="hintOpen" id="oral-hint" class="oral-feedback">
          <h4>提示</h4>
          <p>{{ question.hint }}</p>
        </div>
        <div v-show="answerOpen" id="oral-answer" class="oral-feedback">
          <h4>一句話參考答法</h4>
          <p>{{ question.answer }}</p>
          <h4>核對重點</h4>
          <ul>
            <li v-for="point in question.checkpoints" :key="point">{{ point }}</li>
          </ul>
          <template v-if="question.followUp">
            <h4>{{ question.followUp.title }}</h4>
            <p>{{ question.followUp.body }}</p>
          </template>
          <button type="button" class="oral-retry" @click="goToStep(step)">重答這題</button>
        </div>
        <div class="oral-navigation">
          <button v-if="step > 0" type="button" @click="goToStep(step - 1)">上一題</button>
          <button type="button" class="oral-primary" @click="goToStep(step + 1)">
            {{ step + 1 < ssrOralQuestions.length ? '下一題' : '結束這輪演練' }}
          </button>
        </div>
      </template>
      <template v-else>
        <h3 ref="promptHeading" tabindex="-1">已完成這輪演練</h3>
        <p>可以再練一輪，或回題庫查看完整教學、操作練習和 MP3。</p>
        <div class="oral-navigation">
          <RouterLink :to="ssrOralReviewLink" @click="emit('review')">到題庫複習</RouterLink>
          <RouterLink :to="{ path: labPath, query: { lab: 'q13' } }">動手看 SSR 水合</RouterLink>
          <button type="button" class="oral-primary" @click="goToStep(0)">再練一輪</button>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.oral-drill { margin-bottom: 1.65rem; border: 1px solid var(--practice-border); border-radius: 1rem; overflow: hidden; }
.oral-intro { background: var(--practice-selected); padding: 1.15rem clamp(1rem, 3vw, 1.7rem); }
.oral-intro h2 { font-size: clamp(1.27rem, 4vw, 1.65rem); font-weight: 750; color: var(--practice-accent); }
.oral-intro p, .oral-step p { margin-top: .35rem; line-height: 1.7; }
.oral-step { background: var(--practice-card); padding: clamp(1rem, 3vw, 1.7rem); }
.oral-step .oral-progress { margin: 0 0 .45rem; color: var(--practice-muted); font-size: .88rem; font-weight: 650; }
.oral-step h3 { font-weight: 750; font-size: clamp(1.1rem, 3.2vw, 1.4rem); overflow-wrap: anywhere; scroll-margin-top: 6rem; }
.oral-step h3:focus-visible { outline: 2px solid var(--practice-accent); outline-offset: 3px; }
.oral-actions, .oral-navigation { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .95rem; }
.oral-step button, .oral-navigation a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: .45rem .75rem;
  border: 1px solid var(--practice-border);
  border-radius: .55rem;
  background: var(--practice-card);
  font-weight: 650;
  cursor: pointer;
}
.oral-step :is(button, a):focus-visible { outline: 2px solid var(--practice-accent); outline-offset: 3px; }
.oral-step button[aria-expanded=true], .oral-step .oral-primary { background: var(--practice-selected); color: var(--practice-accent); border-color: var(--practice-accent); }
.oral-feedback { margin-top: .8rem; padding: .85rem 1rem; border-left: 3px solid var(--practice-accent); background: var(--practice-bg); }
.oral-feedback h4 { font-size: .94rem; font-weight: 750; }
.oral-feedback h4:not(:first-child), .oral-retry { margin-top: .8rem; }
.oral-feedback ul { margin: .35rem 0 0; padding-inline-start: 1.2rem; list-style: disc; line-height: 1.65; }
.oral-navigation { justify-content: end; }
.oral-navigation a { color: var(--practice-accent); }
</style>
