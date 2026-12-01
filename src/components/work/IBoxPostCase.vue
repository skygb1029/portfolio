<script setup lang="ts">
import { iboxpostFlow, iboxpostWalkthrough } from '@/data/iboxpostCase'
import { workPaths } from '@/data/frontendWorks'
</script>

<template>
  <section class="mb-8 grid gap-5" aria-labelledby="iboxpost-engineering-title">
    <div class="work-panel">
      <h2 id="iboxpost-engineering-title" class="text-2xl font-bold tracking-tight">讓寄件規則可以被驗證</h2>
      <p class="mt-3 max-w-3xl leading-7 text-zinc-700 dark:text-zinc-200">
        我負責會員登入、寄件表單與物流查詢，同時擔任技術窗口。我用同一筆訂單和客戶、後端及第三方核對儲值、折抵、應付金額與回饋入帳的時機，再把結果寫進畫面欄位、API 規格與例外訊息。
      </p>
      <figure class="mt-5">
        <figcaption class="font-semibold">一張寄件單經過哪些系統？</figcaption>
        <ol aria-label="IBoxPost 寄件資料流程" class="mt-3 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(step, index) in iboxpostFlow" :key="step.title" class="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-950">
            <h3 class="font-semibold"><span class="mr-2 text-indigo-700 dark:text-indigo-300">{{ index + 1 }}</span>{{ step.title }}</h3>
            <p class="mt-1 text-sm font-semibold text-indigo-700 dark:text-indigo-300">{{ step.owner }}</p>
            <p class="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-200">{{ step.detail }}</p>
          </li>
        </ol>
      </figure>
    </div>

    <div class="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
      <article class="work-panel">
        <h3 class="text-xl font-semibold">只清除受影響的欄位</h3>
        <p class="mt-3 leading-7 text-zinc-700 dark:text-zinc-200">
          改選縣市後，舊行政區和郵箱可能已經不適用。整份重填會增加負擔，沿用舊值又可能送出錯誤地點。我把相依欄位一起重設，保留收件人等有效資料，讓使用者只重選受影響的欄位。
        </p>
        <p class="mt-3 work-note">驗收時用「臺北市大安區 → 新北市板橋區」重跑一次，再確認查件結果顯示新地址。</p>
      </article>
      <article class="work-panel">
        <h3 class="text-xl font-semibold">90 秒操作導覽</h3>
        <ol class="mt-3 list-decimal space-y-3 pl-5">
          <li v-for="step in iboxpostWalkthrough" :key="step.action">
            <p class="font-medium">{{ step.action }}</p>
            <p class="work-note">{{ step.result }}</p>
          </li>
        </ol>
        <p class="mt-3 work-note">快速體驗在瀏覽器內用合成資料示範表單和查件。</p>
        <RouterLink :to="workPaths('iboxpost').demo" class="work-button work-primary mt-4 min-h-11">照步驟實測 <span class="ml-1" aria-hidden="true">→</span></RouterLink>
      </article>
    </div>
  </section>
</template>
