<script setup lang="ts">
import { computed, ref } from 'vue'
import { briefs, buildBrief, practitionerNotes } from './aiCollaboration'

const flow = [
  ['01', '釐清問題', '人先定使用者、目的、範圍與不能改的行為。AI 找缺口、把假設列成待確認。'],
  ['02', '畫圖寫規格', 'AI 草擬使用流程、畫面狀態、API 契約、例外路徑；人審核每個判斷條件。'],
  ['03', '拆工作', '先找會卡住其他人的決策，再指定負責人、輸入、交付物與驗收證據。'],
  ['04', '小步實作', '一次請 AI 改一個可驗證範圍。先看差異，再跑型別、測試及實際介面。'],
  ['05', '驗收與上線', '每條需求對到測試，分開記錄模擬、本機、預覽和正式站結果。失敗就修正並重跑。'],
] as const

const cases = [
  { kind: '正常', id: 'T01', req: 'R01', setup: '以快速請求 B 完成查詢。', expected: 'loading 結束，顯示 B 的清單。' },
  { kind: '競態', id: 'T02', req: 'R02', setup: '送 A 再送 B，讓 A 回應晚於 B。', expected: '畫面只顯示 B；A 的錯誤或 finally 也不能改 B 的狀態。' },
  { kind: '空結果', id: 'T03', req: 'R01', setup: 'B 成功但回傳空陣列。', expected: '顯示空狀態，不保留上一輪的結果。' },
  { kind: '失敗／重試', id: 'T04', req: 'R03', setup: '讓 B 第一次失敗，再按重試。', expected: '可讀的錯誤提示；以相同條件重查，成功後清除錯誤。' },
  { kind: '鍵盤／窄螢幕', id: 'T05', req: 'R04', setup: '在 360 px 只用鍵盤完成查詢及重試。', expected: '焦點看得見，控制可操作，內容不溢出。' },
] as const

const selected = ref<(typeof cases)[number]['id']>('T01')
const active = computed(() => cases.find(item => item.id === selected.value) ?? cases[0])
const checked = ref<string[]>([])
const copyStatus = ref('')
const prompt = `請先不要改程式。以 Vue 商品查詢頁為例，產出可交付的圖文規格：
1. 整理使用者目標、做與不做的範圍；未知規則列成待確認，不自行假設。
2. 畫流程圖，列 loading、空結果、舊回應、失敗和重試的畫面狀態。
3. 定義 API 契約與資料例子；標出前端、後端、QA 的交付和依賴。
4. 每條需求寫 R 編號，每個測試寫 T 編號並對應 R；附前置條件、測資、步驟、預期結果和驗收環境。
5. 分別列單元、元件與端到端測試，保留需實際帳號或正式環境滿足的項目。
規格核對後，再提出最小改動、回歸測試及上線觀察方式。不要用真實客戶資料、金鑰或未經同意的外部服務。`

const briefId = ref<(typeof briefs)[number]['id']>('search')
const currentBrief = computed(() => briefs.find(item => item.id === briefId.value) ?? briefs[0])
const briefText = computed(() => buildBrief(currentBrief.value))
const briefStatus = ref('')
let clipboardAttempt = 0

function selectBrief(id: (typeof briefs)[number]['id']) {
  briefId.value = id
  clipboardAttempt++
  briefStatus.value = ''
}

async function copyBrief() {
  const attempt = ++clipboardAttempt
  try {
    await navigator.clipboard.writeText(briefText.value)
    if (attempt === clipboardAttempt) briefStatus.value = '已複製這個情境的交接提示詞。'
  } catch {
    if (attempt === clipboardAttempt) briefStatus.value = '無法使用剪貼簿，請直接選取下方文字複製。'
  }
}

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(prompt)
    copyStatus.value = '已複製提示詞。'
  } catch {
    copyStatus.value = '無法使用剪貼簿，請直接選取下方文字複製。'
  }
}
</script>

<template>
  <article class="learn-wrap ai-course">
    <RouterLink to="/learn" class="learn-back">← 回前端教學</RouterLink>
    <header class="learn-hero ai-hero">
      <div>
        <p class="ai-kicker">AI 前端教學 · 實戰工作坊</p>
        <h1>用 AI 做前端，<br>把判斷留在人手上</h1>
        <p>不必跟每一個模型版本。把時間用在理解使用者、掌握瀏覽器、審查改動和驗證結果。AI 幫你更快產出候選方案，你負責證明哪個能用。</p>
        <div class="learn-actions">
          <a href="#ai-worked-example" class="learn-primary">看完整實例 ↓</a>
          <a href="#ai-handoff" class="learn-secondary">練習和 AI 交接</a>
          <RouterLink to="/interview-practice?topic=ai-delivery#heading-ai-delivery" class="learn-secondary">練兩道面試題 →</RouterLink>
        </div>
      </div>
      <div class="ai-hero-note">
        <span>AI 可以草擬</span><strong>規格 → 程式 → 測試</strong>
        <span>工程師必須把關</span><strong>需求 → 取捨 → 上線證據</strong>
      </div>
    </header>

    <nav class="ai-nav" aria-label="本頁目錄">
      <a href="#ai-workflow">工作流程</a><a href="#ai-worked-example">圖文規格與測試</a>
      <a href="#ai-handoff">AI 交接練習</a><a href="#ai-field-notes">開發者心得</a>
      <a href="#ai-prompt">提示詞</a><a href="#ai-roadmap">成長規劃</a>
    </nav>

    <section id="ai-workflow" class="ai-section">
      <h2>從一句需求到可以交付</h2>
      <ol class="ai-flow" aria-label="前端 AI 協作流程">
        <li v-for="[number, title, body] in flow" :key="number">
          <span class="ai-index">{{ number }}</span><h3>{{ title }}</h3><p>{{ body }}</p>
        </li>
      </ol>
      <div class="ai-grid">
        <div class="ai-panel"><h3>適合讓 AI 幫忙</h3><p>先請它整理既有程式與 API 範例、列出 UI 狀態、草擬 Vue 元件、補測試矩陣，或比較幾種修法。提供 repo 規範、可改檔案、假資料與具體成功條件，不丟整份正式資料。</p></div>
        <div class="ai-panel"><h3>不要把責任交給 AI</h3><p>你親自追資料流、確認權限和可及性、看畫面與網路請求、確認依賴與授權，再決定是否合併。AI 自己寫的測試也可能測錯事，要故意移掉保護確認測試真的會紅。</p></div>
      </div>
    </section>

    <section id="ai-worked-example" class="ai-section">
      <p class="ai-kicker">圖文規格 · 示範案例</p>
      <h2>商品搜尋：為什麼打字變快，畫面反而顯示舊結果？</h2>
      <p>目標：使用者看到最後一次搜尋。此例不做推薦、快取及產品追蹤。第三方 API 規格未定時可以先用假回應做 UI；正式資料欄位、錯誤定義及延遲仍要等提供者確認。</p>
      <figure class="ai-diagram">
        <figcaption>畫面流程：讓「最後發出」而不是「最後回來」決定結果</figcaption>
        <ol><li>輸入並送出查詢</li><li>建立請求 ID，取消上一筆</li><li>比對最新 ID</li><li>更新成功／空／錯誤狀態</li></ol>
        <p>舊 ID：忽略資料、錯誤及 finally。最新 ID：才有權關閉 loading。取消是節省資源，ID 判斷才保證畫面不被舊回應覆蓋。</p>
      </figure>
      <div class="ai-grid ai-owners">
        <div class="ai-panel"><h3>前端</h3><p>負責 R01 畫面狀態、R02 請求競態、R03 重試與 R04 鍵盤／手機操作。拿假資料先畫出各狀態。</p></div>
        <div class="ai-panel"><h3>後端／第三方</h3><p>提供查詢參數、成功欄位、空陣列與可重試的錯誤示例。確認契約後再用真介面做端到端驗證。</p></div>
        <div class="ai-panel"><h3>QA／PM</h3><p>準備快慢回應測資、核對資料與畫面。PM 定義阻擋上線的條件，遇到未定規則先找決策人，不叫前端猜。</p></div>
      </div>
      <div class="ai-panel">
        <h3>驗收矩陣：每條需求對到可重現的測試</h3>
        <p>點選案例看操作與預期，勾選只代表你完成這份練習，不會寫入正式測試紀錄。</p>
        <div class="ai-case-nav" aria-label="驗收案例">
          <button v-for="item in cases" :key="item.id" type="button" :aria-pressed="selected === item.id" @click="selected = item.id">{{ item.id }} {{ item.kind }}</button>
        </div>
        <div class="ai-case" aria-live="polite">
          <p><strong>{{ active.req }} → {{ active.id }}</strong></p>
          <p><strong>操作：</strong>{{ active.setup }}</p><p><strong>預期：</strong>{{ active.expected }}</p>
        </div>
        <label class="ai-check"><input v-model="checked" type="checkbox" :value="active.id"> 我已練過 {{ active.id }}</label>
        <p role="status">練習進度：{{ checked.length }} / {{ cases.length }}</p>
        <p>建議驗法：純函式測試請求識別，元件測試控制快慢回應，端到端測試填表、重試與焦點。正式站驗收另記版本、瀏覽器、輸入、預期和實際結果。</p>
      </div>
    </section>

    <section id="ai-handoff" class="ai-section">
      <p class="ai-kicker">動手練 · 前端 × AI 交接</p>
      <h2>不要只說「幫我改好」：讓 AI 看懂，也讓工程師接得下去</h2>
      <figure class="ai-diagram">
        <figcaption>用三次交接把需求變成可驗收的改動</figcaption>
        <ol><li>你提供情境、版本與邊界</li><li>AI 回規格、疑問與測試</li><li>你帶失敗證據回來，讓 AI 針對問題修正</li></ol>
        <p>每一輪保留三樣東西：核准的規格、可審查的差異、可重跑的驗收紀錄。換人或換 AI 時，交接這三樣比整段聊天有用。</p>
      </figure>
      <div class="ai-panel ai-brief">
        <h3>選一個情境，練習第一輪交接</h3>
        <p>範例都能直接貼到 Cursor 或 Codex。此頁只切換範例和複製文字，不會把內容送給 AI。</p>
        <div class="ai-case-nav" aria-label="前端協作情境">
          <button v-for="item in briefs" :key="item.id" type="button" :aria-pressed="briefId === item.id" @click="selectBrief(item.id)">{{ item.title }}</button>
        </div>
        <div class="ai-case">
          <p><strong>有失敗證據時，下一輪怎麼說：</strong>{{ currentBrief.feedback }}</p>
        </div>
        <button class="learn-button" type="button" @click="copyBrief">複製這個情境的交接提示詞</button>
        <p role="status">{{ briefStatus }}</p>
        <pre class="ai-prompt">{{ briefText }}</pre>
      </div>
      <div class="ai-grid">
        <div class="ai-panel"><h3>要 AI 附的證據</h3><p>哪個版本、修改哪些檔案、怎麼重現、預期與實際哪裡不同、測試跑在哪個環境。貼 Console、Network 或截圖前，先移除敏感資訊。</p></div>
        <div class="ai-panel"><h3>前端工程師親自做的檢查</h3><p>在真瀏覽器走一次流程，看鍵盤焦點、窄版、空與錯誤狀態。先要求人審核截圖基準，不要看到差異就自動更新；正式上線另查真資料、整合和回滾。</p></div>
      </div>
    </section>

    <section id="ai-field-notes" class="ai-section">
      <p class="ai-kicker">實作者心得 · 原始出處</p>
      <h2>別人怎麼用，哪一步值得帶回自己的專案？</h2>
      <p>以下是公開的第一手分享，不是本站訪談或使用成效保證。每則都拆成作者經驗和可以自己驗證的練習。</p>
      <div class="ai-grid">
        <article v-for="item in practitionerNotes" :key="item.url" class="ai-panel">
          <p class="ai-source-label">{{ item.author }} · {{ item.label }}</p>
          <h3>{{ item.title }}</h3>
          <p>{{ item.report }}</p>
          <p><strong>帶回專案：</strong>{{ item.practice }}</p>
          <p class="ai-sources"><a :href="item.url">閱讀 {{ item.author }} 的原文 ↗</a></p>
        </article>
      </div>
      <div class="ai-grid">
        <div class="ai-panel">
          <h3>照著做：從瀏覽器操作寫測試</h3>
          <p>先用使用者看得到的名稱定位控制，不綁 CSS 細節。再在相同環境做截圖比對；截圖通過不代表鍵盤和資料行為正確。</p>
          <p class="ai-sources"><a href="https://playwright.dev/docs/best-practices">Playwright 測試最佳實務</a> · <a href="https://playwright.dev/docs/test-snapshots">視覺比對教學</a></p>
        </div>
        <div class="ai-panel">
          <h3>怎麼知道 AI 真的省時間？</h3>
          <p>Stack Overflow 的調查反映開發者遇到的困擾，不是工時實驗；METR 的後續文章也提醒，新一輪資料不足以可靠估計當時工具的提速。我會在自己的任務上記錄規格、審查、修錯與驗收的總時間，而不只算產碼速度。</p>
          <p class="ai-sources"><a href="https://survey.stackoverflow.co/2025/ai">Stack Overflow 2025 調查</a> · <a href="https://metr.org/blog/2026-02-24-uplift-update/">METR 2026 研究更新</a></p>
        </div>
      </div>
    </section>

    <section id="ai-prompt" class="ai-section">
      <h2>可以直接交給 AI 的第一份任務</h2>
      <p>先要規格和測試，不要讓 AI 看完一句需求就修改整個專案。</p>
      <button class="learn-button" type="button" @click="copyPrompt">複製提示詞</button>
      <p role="status">{{ copyStatus }}</p>
      <pre class="ai-prompt">{{ prompt }}</pre>
    </section>

    <section id="ai-roadmap" class="ai-section">
      <h2>前端工程師接下來怎麼走？</h2>
      <p>我的建議是從會做畫面，走到能把完整功能交付。這是學習路線，不是就業預測。</p>
      <div class="ai-grid ai-owners">
        <div class="ai-panel"><h3>第 1–2 週｜練可交付的前端</h3><p>熟悉 TypeScript、瀏覽器 DevTools、非同步請求、鍵盤和手機操作。做出上面的搜尋頁，保留一份能抓到競態的測試。</p></div>
        <div class="ai-panel"><h3>第 3–4 週｜把流程變成團隊資產</h3><p>用共用規格和各 repo 的工作規則，補 API 契約、測試資料、CI 與回滾說明。量測含審查和修正的總工時，不只算 AI 產碼速度。</p></div>
        <div class="ai-panel"><h3>下一步｜選一個延伸方向</h3><p>想做全端就練 Node API、資料庫與權限；想做 AI 產品就練串流、引用、人工接手、成本和輸出評估；想帶案就練切分、介面對齊及驗收證據。</p></div>
      </div>
      <div class="learn-actions">
        <RouterLink to="/learn/roadmap" class="learn-secondary">前端基礎學習路線</RouterLink>
        <RouterLink to="/interview-practice/labs?lab=latest-search" class="learn-secondary">做搜尋競態實驗</RouterLink>
        <RouterLink to="/interview-practice?topic=ai-delivery#heading-ai-delivery" class="learn-secondary">AI 協作與資深 PM 面試題</RouterLink>
      </div>
      <p class="ai-sources">延伸閱讀：<a href="https://learn.chatgpt.com/docs/agent-configuration/agents-md">專案規則與 AGENTS.md</a> · <a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a> · <a href="https://metr.org/Early_2025_AI_Experienced_OS_Devs_Study-paper.pdf">METR：一項 AI 開發效率研究</a></p>
    </section>
  </article>
</template>

<style scoped>
.ai-course { display: grid; gap: clamp(1.5rem, 4vw, 3.4rem); }
.ai-hero { margin-top: -.9rem; }
.ai-hero p:not(.ai-kicker) { color: #dce4ff; max-width: 42ch; margin-top: 1rem; }
.ai-kicker { font-weight: 800; color: var(--learn-blue); letter-spacing: .07em; margin-bottom: .55rem; }
.ai-hero .ai-kicker { color: var(--learn-lime); }
.ai-hero-note { display: grid; gap: .45rem; padding: 1.2rem; border: 1px solid #9caadb; border-radius: 1rem; background: #0e163c; }
.ai-hero-note span { color: #c7d1f4; }
.ai-hero-note strong { color: #fff; font-size: 1.22rem; margin-bottom: .4rem; }
.ai-nav, .ai-case-nav { display: flex; flex-wrap: wrap; gap: .6rem; }
.ai-nav a, .ai-case-nav button { padding: .45rem .7rem; border: 1px solid var(--learn-line); background: var(--learn-surface); border-radius: .45rem; color: var(--learn-blue); font-weight: 700; }
.ai-case-nav button { cursor: pointer; }
.ai-case-nav [aria-pressed="true"] { border-color: var(--learn-blue); box-shadow: inset 0 0 0 1px var(--learn-blue); background: var(--learn-quiet); }
.ai-section > :is(p, h2, div, figure, ol, pre) { margin-block: .65rem; }
.ai-section p, .ai-flow p { color: var(--learn-muted); }
.ai-grid, .ai-flow { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; }
.ai-owners { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ai-flow { list-style: none; padding: 0; grid-template-columns: repeat(5, minmax(0, 1fr)); }
.ai-flow li, .ai-panel, .ai-diagram, .ai-prompt { min-width: 0; padding: 1rem; border: 1px solid var(--learn-line); border-radius: .75rem; background: var(--learn-surface); overflow-wrap: anywhere; }
.ai-index { display: block; font-weight: 800; color: var(--learn-blue); }
.ai-panel > :is(p, div, label), .ai-flow p { margin-top: .55rem; }
.ai-diagram, .ai-case, .ai-prompt { background: var(--learn-quiet); }
.ai-diagram figcaption, .ai-diagram li { font-weight: 750; }
.ai-diagram ol { list-style: none; display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; padding: .65rem 0; }
.ai-diagram li:not(:last-child)::after { content: ' →'; color: var(--learn-blue); }
.ai-case { border-radius: .45rem; padding: .75rem; }
.ai-check { display: inline-flex; align-items: center; gap: .5rem; }
.ai-prompt { white-space: pre-wrap; font: inherit; color: var(--learn-ink); }
.ai-brief > button, .ai-brief > pre { margin-top: .65rem; }
.ai-source-label { font-size: .9rem; font-weight: 700; }
.ai-sources a { color: var(--learn-blue); text-decoration: underline; }
@media (max-width: 55rem) { .ai-flow { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 40rem) { .ai-grid, .ai-flow { grid-template-columns: minmax(0, 1fr); } }
</style>
