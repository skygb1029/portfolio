import type { PracticeQuestion } from './interviewPractice'

export const ssrOralTopic = 'ssr-oral'
export const ssrOralTitle = 'Vue／Nuxt SSR 口說演練'
export const ssrOralLink = '/interview-practice?topic=' + ssrOralTopic + '#ssr-oral-drill'
export const ssrOralReviewLink = '/interview-practice?topic=' + ssrOralTopic + '#heading-' + ssrOralTopic

export const ssrOralQuestions: (PracticeQuestion & { hint: string; checkpoints: string[] })[] = [
  {
    level: 'intermediate',
    prompt: '什麼是水合不一致（Hydration Mismatch）？通常怎麼避免？',
    hint: '比較伺服器送出的 HTML 和瀏覽器上的第一次 Vue 渲染。時間、亂數或瀏覽器偏好可能在哪一步產生差異？',
    answer: '水合不一致是伺服器送出的 HTML 和 Vue 在瀏覽器的首次渲染不同，通常會讓兩端共用初始資料，並在 onMounted 後才更新依賴瀏覽器的內容。',
    checkpoints: ['有說出要比較伺服器 HTML 和瀏覽器首次渲染。', '有說出共用初始資料，或讓瀏覽器專屬內容在掛載後更新。'],
    lesson: {
      explanation: 'Vue 水合時會嘗試重用既有的 DOM。伺服器與瀏覽器各自產生時間或亂數，或一端才知道使用者的時區、裝置偏好，都可能使同一段畫面不同。先把同一份初始資料傳給瀏覽器，或先顯示一致的預設內容，再等 onMounted 更新。也要檢查 HTML 結構是否合法，因為瀏覽器可能在 Vue 執行前修正 DOM。',
      practice: '在 Nuxt 頁面直接渲染 Math.random()，重新整理並在開發工具觀察水合警告。再以 useState 保存伺服器產生的數值，確認瀏覽器用同一個值完成首次渲染。',
    },
    followUp: { title: '面試容易講錯的生命週期', body: '讀取瀏覽器資料用 onMounted，元件已經掛載。onUnmounted 在元件卸載後執行，常用於清理監聽器或計時器。' },
    reference: { label: 'Nuxt 水合不一致排查', url: 'https://nuxt.com/docs/4.x/guide/best-practices/hydration' },
  },
  {
    level: 'intermediate',
    prompt: '為什麼 SSR 不能直接使用 window、document 或 localStorage？',
    hint: '先指出這行程式碼在哪個環境執行，再說要在 Vue 的哪個階段讀取。',
    answer: 'SSR 的渲染程式跑在伺服器，沒有使用者瀏覽器的 window、document 和 localStorage，因此要在瀏覽器掛載後，再用 onMounted 讀取這些 API。',
    checkpoints: ['有說出 SSR 的渲染程式在伺服器執行。', '有說出是瀏覽器專屬 API，並舉出 onMounted 的處理方式。'],
    lesson: {
      explanation: 'SSR 會在伺服器執行 Vue 的 setup 等渲染相關程式，該環境沒有使用者分頁的 DOM 和本機儲存。若只需要讀取 localStorage 裡的顯示偏好，可先渲染一致的預設值，在 onMounted 讀取並更新。若第三方套件在載入時就讀取 window，可在掛載後動態 import，或把整個互動元件置於 Nuxt 的 ClientOnly，提供合適的替代內容。',
      practice: '在 Nuxt 頁面的 setup 直接讀取 localStorage 並重新整理，觀察伺服器錯誤。再以相同的初始值渲染頁面，把讀取移到 onMounted，確認重新整理後能套用已儲存的偏好。',
    },
    reference: { label: 'Vue SSR 與平台專屬 API', url: 'https://vuejs.org/guide/scaling-up/ssr.html#access-to-platform-specific-apis' },
  },
  {
    level: 'intermediate',
    prompt: '從使用者發出請求到頁面可互動，SSR 會經過哪些步驟？',
    hint: '依序說出請求、伺服器回傳、瀏覽器顯示，以及 Vue 接手互動。',
    answer: '瀏覽器送出請求後，伺服器依路由和資料渲染並回傳 HTML，瀏覽器先顯示頁面，再執行 Vue 的 JavaScript 完成水合，讓頁面可以互動。',
    checkpoints: ['有說出伺服器渲染 HTML 並在回應中送回瀏覽器。', '有區分瀏覽器先顯示內容和 Vue 水合後可以互動。'],
    lesson: {
      explanation: '以商品頁為例，伺服器接到頁面請求後，可先取得商品資料，再把渲染好的 HTML 隨 HTTP 回應送出。瀏覽器解析 HTML 就能顯示商品名稱和價格。載入並執行應用程式 JavaScript 後，Vue 使用初始資料重用已有的 DOM，並把互動處理接上。',
      practice: '打開 Nuxt 頁面的原始碼，找出伺服器送來的商品名稱。暫時停用 JavaScript 後重新整理，確認商品資訊仍顯示，而由 Vue 處理的「加入收藏」要重新啟用 JavaScript 才能操作。',
    },
    followUp: { title: '面試用詞', body: '可以說「伺服器在 HTTP 回應中回傳 HTML」。這裡說的是回應使用者的頁面請求，和把檔案上傳到主機的部署流程是兩件事。' },
    reference: { label: 'Vue SSR 與用戶端水合', url: 'https://vuejs.org/guide/scaling-up/ssr.html#client-hydration' },
  },
]
