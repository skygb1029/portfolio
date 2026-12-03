<script setup lang="ts">
import { publicProductLandings } from '@/data/productLandings'
</script>

<template>
  <section class="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">AI 產品</h1>
    <p class="mt-4 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
      三個工具，分別用於台股資料查詢、商家客服與社群發文。每張卡說明現在能試什麼，以及還沒開放的功能。
    </p>
    <ul class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <li v-for="product in publicProductLandings" :key="product.slug" class="flex min-w-0 flex-col items-start rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <p class="text-sm font-semibold text-emerald-800 dark:text-emerald-300">網頁公開試用 · 免登入</p>
        <h2 class="mt-2 text-2xl font-bold">{{ product.title }}</h2>
        <p class="mt-2 leading-7 text-zinc-600 dark:text-zinc-300">查詢台股行情、閱讀晨報，或從個股與 ETF 問題開始。資料依來源與更新時間提供，不代下單。</p>
        <p class="mb-5 mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">第一次試用：從台積電或 0050 開始，先看行情與資料時間。</p>
        <div class="mt-auto flex flex-wrap gap-x-4">
          <RouterLink to="/app/stock" class="inline-flex min-h-11 items-center rounded-full bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800">開啟網頁版</RouterLink>
          <RouterLink :to="'/product/' + product.slug" class="inline-flex min-h-11 items-center text-sm font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300">查看產品介紹</RouterLink>
        </div>
      </li>
      <li class="flex min-w-0 flex-col items-start rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <p class="text-sm font-semibold text-indigo-700 dark:text-indigo-300">測試帳戶已驗證 · 未開放一般帳戶發文</p>
        <h2 class="mt-2 text-2xl font-bold">發文間 Postroom</h2>
        <p class="mt-2 leading-7 text-zinc-600 dark:text-zinc-300">把 Threads 草稿、排程和發布狀態放在同一個工作台。測試帳戶已成功發布實際貼文。</p>
        <p class="mb-5 mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">現在可看工程案例與產品介紹，一般帳戶的發布授權尚未開放。</p>
        <RouterLink to="/works/postroom" class="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300">查看發文間案例 →</RouterLink>
      </li>
      <li class="flex min-w-0 flex-col items-start rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <p class="text-sm font-semibold text-zinc-700 dark:text-zinc-300">內部測試 · 未開放 IG 帳戶連線</p>
        <h2 class="mt-2 text-2xl font-bold">AI IG 客服</h2>
        <p class="mt-2 leading-7 text-zinc-600 dark:text-zinc-300">把常見問題、客服對話和人工接手放進同一個商家後台。</p>
        <p class="mb-5 mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">已用模擬訊息測試：轉人工後，對話繼續收件，但機器人停止回覆，避免和真人客服同時回訊。</p>
        <details class="mt-auto w-full border-t border-zinc-200 pt-3 text-sm dark:border-zinc-700">
          <summary class="min-h-8 cursor-pointer font-semibold text-indigo-700 dark:text-indigo-300">查看轉人工流程</summary>
          <ol class="mt-2 list-decimal space-y-2 pl-5 leading-6 text-zinc-700 dark:text-zinc-300">
            <li>需要人工協助時，系統標記為待接手，並只送一次提示。</li>
            <li>等候與人工處理期間，新的文字與附件仍留在對話紀錄。</li>
            <li>客服從同一條對話接續處理，不需請客人重講一次。</li>
          </ol>
          <p class="mt-3 leading-6 text-zinc-600 dark:text-zinc-300">此處僅展示流程，不連線 IG，也不會傳送訊息。</p>
        </details>
      </li>
    </ul>
  </section>
</template>
