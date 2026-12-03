<script setup lang="ts">
import { computed, ref } from 'vue'

type Question = { prompt: string; guide: string; source?: string }
type CompanySet = { id: string; name: string; role: string; job: string; notes: string; questions: Question[] }

const companySets: CompanySet[] = [
  {
    "id": "momo",
    "name": "momo 富邦媒體科技",
    "role": "D4000 資深前端工程師",
    "job": "924h3",
    "notes": "公司前端經驗有提到 HR 電訪、視訊、筆試或複試，但不同回報的安排不一；不代表 D4000 固定流程。",
    "questions": [
      {
        "prompt": "為什麼離開上一份工作？",
        "guide": "說明實際離職背景，再把重點拉回下一份希望長期負責的產品與工程問題。",
        "source": "https://interview.tw/i/6864aa1d08e2db761e0eddd1"
      },
      {
        "prompt": "前後端分離的優缺點是什麼？",
        "guide": "獨立開發與部署，但增加 API 契約、版本相容、跨域和偵錯成本。補充你怎麼跟後端定義錯誤與驗收規則。",
        "source": "https://interview.tw/insights/article/bc5be4f1-88b4-4be7-ba3d-7608a651b36a"
      },
      {
        "prompt": "你用過哪些狀態管理工具？在什麼情況才需要全域狀態？",
        "guide": "以 Pinia 為例，分清楚元件狀態、跨頁狀態和伺服器資料。講一個 store 邊界與清理狀態的例子。",
        "source": "https://interview.tw/insights/article/bc5be4f1-88b4-4be7-ba3d-7608a651b36a"
      },
      {
        "prompt": "當時為什麼導入 Ant Design？如果是你，會怎麼評估 UI 套件？",
        "guide": "按實際經驗回答。比較覆蓋需求、無障礙、主題客製、包體和遷移成本，說清楚怎麼驗證。",
        "source": "https://interview.tw/i/677ba42756382f22ba088902"
      },
      {
        "prompt": "搜尋 API 亂序回來，怎麼避免舊結果蓋掉新結果？",
        "guide": "用 AbortController 取消舊請求，再用 request ID 檢查是否仍是最新回應。測試慢的舊請求晚到，以及清空搜尋和換頁。"
      },
      {
        "prompt": "購物車價格和結帳 API 不同，怎麼處理？怎麼防止重複送單？",
        "guide": "結帳以伺服器重算為準，有差異時列出變動並讓使用者重新確認。按鈕防連點只是 UX，重試仍應共用同一筆冪等鍵。"
      },
      {
        "prompt": "大促時商品頁變慢，你怎麼分辨是圖片、API 還是渲染的問題？",
        "guide": "先看真實使用者的 LCP／INP 與長尾，再用網路瀑布和效能 trace 對照。分段量測，灰度發布，比較修正前後的同類流量。"
      }
    ]
  },
  {
    "id": "bh-global",
    "name": "BH Global 胤輝昇科技",
    "role": "前端開發工程師",
    "job": "8ove5",
    "notes": "公開回報是同公司前端，未確認是不是同一職缺編號，也未確認輪次或筆試。",
    "questions": [
      {
        "prompt": "請挑一個履歷上的專案，說明你實際負責哪一段，遇到什麼問題？",
        "guide": "用即時語音的例子，區分收音、傳輸、後端回傳和介面更新。講清楚個人決策、與同事怎麼驗證，不把語音串流說成攝影機實績。",
        "source": "https://interview.tw/i/69d8b5cf85a7e60b09001e76"
      },
      {
        "prompt": "比較 WebRTC、WebSocket 搭配 WebCodecs、MSE 三種瀏覽器影音方案。",
        "guide": "WebRTC 偏即時通訊；WebSocket 是傳輸，WebCodecs 提供低階解碼，播放排程需自己負責；MSE 則把相容的媒體片段追加到瀏覽器緩衝區。比較延遲、開發成本與相容性。",
        "source": "https://interview.tw/i/69d8b5cf85a7e60b09001e76"
      },
      {
        "prompt": "低延遲操作要選 WebRTC 還是 HLS？為什麼？",
        "guide": "互動回饋優先時先考慮 WebRTC；大量觀眾、接受片段延遲時可評估 HLS，低延遲 HLS 也要實測端到端延遲。先問延遲預算與設備支援。"
      },
      {
        "prompt": "RTSP 攝影機要讓瀏覽器觀看，閘道和前端各負責什麼？",
        "guide": "閘道接收 RTSP，視來源做轉封裝或轉碼，輸出瀏覽器支援的格式。前端選擇播放方式、監控狀態並處理重連；WebSocket 本身不負責解碼。"
      },
      {
        "prompt": "影像愈播愈慢，如何定位是網路、解碼、緩衝還是渲染？",
        "guide": "比較接收、解碼、呈現時間戳，記錄封包遺失、幀率、佇列長度和掉幀。先重現再只改一個變數，驗證延遲與畫質的取捨。"
      }
    ]
  },
  {
    "id": "joie",
    "name": "巧兒宜國際",
    "role": "資深前端工程師",
    "job": "97768",
    "notes": "沒有查到同職位的公開面試流程或題目，以下均為模擬練習。",
    "questions": [
      {
        "prompt": "多品牌、多語系、多幣別的商城，共用元件和品牌差異怎麼拆？如何測價格格式與 SEO？",
        "guide": "共用元件保留語意和行為，品牌差異放在樣式 token、配置和插槽。使用 Intl 格式化；測不同 locale、貨幣和 URL 的 canonical／hreflang。"
      },
      {
        "prompt": "AI 從 Figma 產生商品卡，你在合併前怎麼驗證？",
        "guide": "檢查 DOM 語意、焦點和鍵盤、文字對比、手機版與圖片尺寸。用 Playwright 驗主要流程，人工確認讀屏，再回頭改善提示或共用元件。"
      },
      {
        "prompt": "In 60 seconds, explain a frontend performance refactor: what changed, how you measured it, and what the result does not prove.",
        "guide": "Use problem, decision, measurement and limitation. For example: rendering only the active page reduced the DOM rows; the controlled Chrome benchmark is not real-user INP."
      }
    ]
  },
  {
    "id": "cocomart",
    "name": "食集資訊 CocoMart",
    "role": "餐飲科技 SaaS 資深前端工程師",
    "job": "979wl",
    "notes": "未找到同職位的前端面試紀錄，以下均為模擬練習。",
    "questions": [
      {
        "prompt": "門市網路不穩，在手機上送出訂單後又按一次，如何避免重複建立並讓他知道結果？",
        "guide": "為同一意圖保留冪等鍵；送出中、成功、失敗和結果未知分開顯示。結果未知先查訂單狀態，不用新鍵盲重送。"
      },
      {
        "prompt": "同一張採購單分兩批出貨，中途缺貨、事後更正驗收，介面怎麼設計？",
        "guide": "分開訂單、明細、出貨批次與驗收狀態。保留原數量、已交量與更正歷程，確認角色權限及並發更新。"
      },
      {
        "prompt": "Vue／Pinia 的大型採購列表很卡，你怎麼重構又確保總計正確？",
        "guide": "先量測資料計算和 DOM 渲染成本；彙總單次掃描，列表分頁或虛擬化。用固定樣本比較總計與畫面一致性，驗證鍵盤和手機行為。"
      }
    ]
  },
  {
    "id": "longyou",
    "name": "龍游軟體",
    "role": "前端開發工程師 React／Vue",
    "job": "93s5p",
    "notes": "公開同公司前端分享曾提到視訊，未確認本職缺是否有筆試或複試。",
    "questions": [
      {
        "prompt": "Vue 和 React 在元件更新、狀態與可複用邏輯上的差異是什麼？",
        "guide": "比較 Vue 的響應式相依追蹤與 React 的狀態更新／重新渲染，舉 composable 與 hook 的例子，最後依團隊與產品條件比較。",
        "source": "https://interview.tw/i/6a8e9139e01d0f5c4a09f82a"
      },
      {
        "prompt": "即時語音為什麼要保留前置緩衝？怎麼驗證沒有切掉首字？",
        "guide": "區分保留觸發前的音訊和讓使用者等待。用多種語速及停頓的樣本檢查起點，並量測緩衝、首包到達和端到端延遲。"
      },
      {
        "prompt": "Nuxt 的 hydration mismatch 怎麼找？SSR、SSG 怎麼選？",
        "guide": "比對伺服器 HTML 與瀏覽器第一次渲染，排查時間、隨機值、localStorage／視窗 API。常更新或個人化偏 SSR，穩定且可預產出偏 SSG。"
      },
      {
        "prompt": "AI 生成一段 API 串接程式，你會怎麼確認可以合併？",
        "guide": "先核對型別、契約和錯誤處理，檢查敏感資料與套件，再用正常、空資料、失敗和亂序回應測試。說清楚人工審查的部分。"
      }
    ]
  },
  {
    "id": "jiuyi",
    "name": "玖邑科技",
    "role": "前端工程師 React／TypeScript",
    "job": "96qjm",
    "notes": "未找到同職位的公開面試紀錄，以下均為模擬練習。",
    "questions": [
      {
        "prompt": "React 元件訂閱 WebSocket，怎麼用 useEffect 避免重複訂閱和卸載後更新？",
        "guide": "訂閱與 cleanup 配對，關閉連線或移除 listener 並清除 timer；控制依賴，測試 Strict Mode 的 setup／cleanup 與頁面切換。"
      },
      {
        "prompt": "兩路交易事件不同步或重複，Redux Toolkit 怎麼建模？",
        "guide": "以交易 ID 正規化資料，用具名 TypeScript 事件與序號判斷新舊。把連線狀態和交易狀態分開，建立亂序、重複與缺資料測試。"
      },
      {
        "prompt": "斷線重連期間可能漏掉交易事件，你怎麼補資料又避免畫面倒退？",
        "guide": "有游標就補差量，沒有就查快照，再套用快照後事件。重連中顯示資料可能過期；用版本防止舊快照蓋過新事件。"
      }
    ]
  }
]

const company = ref('all')
const reportedOnly = ref(false)
const filtered = computed(() => companySets
  .filter(set => company.value === 'all' || set.id === company.value)
  .map(set => ({ ...set, questions: set.questions.filter(question => !reportedOnly.value || question.source) }))
  .filter(set => set.questions.length))
const total = companySets.reduce((count, set) => count + set.questions.length, 0)
const visible = computed(() => filtered.value.reduce((count, set) => count + set.questions.length, 0))
</script>

<template>
  <section id="company-interview" class="company-bank" aria-labelledby="company-interview-title">
    <header class="bank-heading">
      <h2 id="company-interview-title">公司別面試題庫</h2>
      <p>{{ companySets.length }} 家公司、{{ total }} 題。先口答，再展開看答題方向。公開回報為求職者經驗，題目經改寫；不是官方題庫，也不代表每輪都會出題。</p>
    </header>

    <div class="bank-controls">
      <label for="company-interview-select">公司
        <select id="company-interview-select" v-model="company">
          <option value="all">全部公司</option>
          <option v-for="set in companySets" :key="set.id" :value="set.id">{{ set.name }}</option>
        </select>
      </label>
      <label class="bank-choice"><input v-model="reportedOnly" type="checkbox"> 只看公開回報</label>
      <p class="bank-count" role="status">顯示 {{ visible }} 題</p>
    </div>

    <p v-if="!filtered.length" class="bank-empty">這家公司沒有已查到的公開回報題。取消「只看公開回報」可練習模擬題。</p>
    <section v-for="set in filtered" :key="set.id" class="bank-group" :aria-labelledby="'company-bank-' + set.id">
      <h3 :id="'company-bank-' + set.id">{{ set.name }}</h3>
      <a class="source" :href="'https://www.104.com.tw/job/' + set.job" target="_blank" rel="noopener noreferrer">{{ set.role }} · 104 職缺 ↗</a>
      <p class="bank-note">{{ set.notes }}</p>
      <ol class="bank-questions">
        <li v-for="question in set.questions" :key="question.prompt">
          <details>
            <summary><span class="topic-tag">{{ question.source ? '公開回報・改寫' : '模擬題' }}</span><span>{{ question.prompt }}</span></summary>
            <div class="bank-answer">
              <h4>答題方向</h4>
              <p>{{ question.guide }}</p>
              <a v-if="question.source" class="source" :href="question.source" target="_blank" rel="noopener noreferrer">查看公開回報 ↗</a>
            </div>
          </details>
        </li>
      </ol>
    </section>
  </section>
</template>

<style scoped>
.company-bank { margin-block: 0 2rem; padding: clamp(.85rem, 3vw, 1.6rem); scroll-margin-top: 5rem; border: 1px solid var(--practice-border); border-radius: 1rem; background: var(--practice-card); }
.bank-heading h2 { font-size: clamp(1.35rem, 4vw, 1.9rem); font-weight: 750; }
.bank-heading p, .bank-note, .bank-empty, .bank-count { color: var(--practice-muted); }
.bank-heading p, .bank-note, .bank-answer p { line-height: 1.7; }
.bank-controls { display: flex; align-items: flex-end; flex-wrap: wrap; gap: .55rem 1rem; margin: .9rem 0 1.15rem; }
.bank-controls label { font-weight: 650; }
.bank-controls select { display: block; min-height: 44px; max-width: 100%; margin-top: .25rem; padding: .4rem .65rem; border: 1px solid var(--practice-border); border-radius: .5rem; background: var(--practice-card); color: var(--practice-text); }
.bank-controls .bank-choice { display: inline-flex; align-items: center; min-height: 44px; gap: .35rem; cursor: pointer; }
.bank-choice input { accent-color: var(--practice-accent); }
.bank-count { align-self: center; font-size: .9rem; }
.bank-group { border-top: 1px solid var(--practice-border); padding-block: .85rem; }
.bank-group h3 { font-size: 1.2rem; font-weight: 750; }
.source { display: inline-flex; align-items: center; min-height: 44px; color: var(--practice-accent); font-size: .91rem; text-decoration: underline; text-underline-offset: .2em; overflow-wrap: anywhere; }
.bank-questions { list-style: none; margin: .5rem 0 0; padding: 0; }
.bank-questions li { border-top: 1px solid var(--practice-border); }
.bank-questions summary { min-height: 44px; padding: .6rem .15rem; cursor: pointer; font-weight: 650; line-height: 1.6; overflow-wrap: anywhere; }
.bank-questions summary::marker { color: var(--practice-accent); }
.topic-tag { display: inline-block; margin: 0 .45rem .2rem 0; padding: .04rem .38rem; border-radius: .35rem; background: var(--practice-selected); color: var(--practice-accent); font-size: .76rem; }
.bank-answer { padding: .2rem .5rem .7rem; }
.bank-answer h4 { color: var(--practice-accent); font-weight: 750; }
.company-bank :is(a, select, input, summary):focus-visible { outline: 2px solid var(--practice-accent); outline-offset: 3px; }
</style>
