type Question = { topic: string; prompt: string; guide: string; source?: string; reference?: string }
export const topics = [
  {
    "id": "typescript",
    "label": "TypeScript"
  },
  {
    "id": "frameworks",
    "label": "框架比較與選型"
  },
  {
    "id": "realtime",
    "label": "即時資料與效能"
  },
  {
    "id": "build",
    "label": "建置與部署"
  },
  {
    "id": "api",
    "label": "API 與資料流程"
  },
  {
    "id": "ui",
    "label": "介面、設計與無障礙"
  },
  {
    "id": "delivery",
    "label": "AI、測試與團隊交付"
  },
  {
    "id": "experience",
    "label": "專案經驗與職涯"
  }
]
export const questions: Question[] = [
  {
    "topic": "typescript",
    "prompt": "TypeScript 的 interface 和 type 有什麼差異？你會怎麼選？",
    "guide": "兩者都能描述物件。interface 可用 extends 擴充，支援同名宣告合併；type 可用交集組合物件，也能命名聯集、元組和基本型別。例：會員物件可依專案慣例選；用帶有 status 的聯集表達載入、成功與失敗。",
    "reference": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces"
  },
  {
    "topic": "realtime",
    "prompt": "前端持續接收大量即時資料，每一筆都重要、不能丟。怎麼不漏資料，又不讓畫面卡住？",
    "guide": "把接收、處理與渲染拆開。用事件 ID 去重，依序號查漏；斷線以游標重播或補抓，由後端保留可重播的歷史，不能只靠前端記憶體保證不漏。事件分批處理、畫面批次更新；列表只渲染可見列，不等於丟棄事件。持續超過處理量時，要分流、限速或讓客戶端從後端游標續讀，並量測佇列積壓、處理延遲及掉幀。"
  },
  {
    "topic": "frameworks",
    "prompt": "Vue 和 React 在開發體驗、生態與維護上有什麼差異？新專案和既有專案怎麼選？",
    "guide": "Vue 的單檔元件多用模板、邏輯、樣式分區，Vue Router 與 Pinia 提供常見路線；React 多用 JSX 與 Hooks，採用廣、第三方整合選擇多，團隊要訂好元件與狀態邊界。既有專案優先沿用；新專案比較必要套件、既有元件、團隊經驗和維護成本，不用熱門度或框架名稱斷定快慢。",
    "reference": "https://vuejs.org/guide/extras/comparison.html"
  },
  {
    "topic": "build",
    "prompt": "Vite 與 Webpack 在開發和正式建置上有什麼不同？請舉一個你用過的 Vite 設定。",
    "guide": "Vite 開發時按需提供 ES modules，改檔可用 HMR 局部更新；正式環境另做打包。Webpack 也有 HMR。用一個真實設定說明它解決的問題。",
    "reference": "https://vite.dev/guide/why"
  },
  {
    "topic": "build",
    "prompt": "Vite 本機 API 正常，上線後卻是 404 或 CORS，怎麼查？",
    "guide": "先看 Network 的實際網址、方法及狀態。server.proxy 只作用於開發伺服器；上線要核對 API base、反向代理和跨來源設定。",
    "reference": "https://vite.dev/config/server-options#server-proxy"
  },
  {
    "topic": "build",
    "prompt": "測試站與正式站要用不同 API，怎麼設定？私鑰可以放 VITE_* 嗎？",
    "guide": "可依 mode 設定公開 API base，並確認建置使用了正確值。VITE_* 會暴露在前端產物，私鑰只能放在伺服器端。",
    "reference": "https://vite.dev/guide/env-and-mode"
  },
  {
    "topic": "typescript",
    "prompt": "vite build 成功，代表 TypeScript 型別都正確嗎？",
    "guide": "Vite 的 TypeScript 轉譯不是型別檢查。CI 分別執行 tsc --noEmit（React）或 vue-tsc（Vue）、測試與 build。",
    "reference": "https://vite.dev/guide/features.html#typescript"
  },
  {
    "topic": "build",
    "prompt": "部署後首頁正常，子頁重整 404，或只有 JS／CSS 載不到，怎麼分辨？",
    "guide": "先在 Network 確認失敗的是 HTML 還是資源。前者檢查主機的 SPA fallback；後者檢查 Vite base 和實際部署子路徑。"
  },
  {
    "topic": "frameworks",
    "prompt": "接手既有 React 專案，你怎麼從畫面追到元件、狀態與 API？",
    "guide": "先從使用者真正操作的流程開始，再追狀態與資料流。說清楚自己接手與修改的範圍，以及如何確認原有功能沒受影響，不把其他框架的年資算成 React 年資。"
  },
  {
    "topic": "api",
    "prompt": "React 搜尋先送 A、再送 B；A 晚回來或先跑 finally 時，怎麼讓畫面維持正確？",
    "guide": "使用 AbortController 取消 A，再用 request ID 限定只有最新的 B 能更新資料、錯誤和 loading。測試 B 先回及 A 的 finally 在 B 還在載入時執行。按鈕觸發可放事件處理，URL 或狀態驅動的查詢再考慮 Effect 或資料層。"
  },
  {
    "topic": "typescript",
    "prompt": "TypeScript 已宣告 API 型別，後端仍漏回必填欄位怎麼辦？",
    "guide": "收到的 JSON 不會因為有型別宣告就自動通過驗證。在資料入口檢查必要欄位，區分載入、成功、空結果和格式錯誤，不用 as 強行讓型別通過。"
  },
  {
    "topic": "realtime",
    "prompt": "WebSocket 重連後，怎麼處理重複、遺漏或亂序事件？",
    "guide": "先確認後端是否提供事件 ID、序號、游標或快照，再設計去重、補抓、重連退避與訂閱清理。如果案例有兩個資料來源，要講清楚哪些資訊直接進前端，哪些走雙向 WebSocket。"
  },
  {
    "topic": "ui",
    "prompt": "Figma 只有桌機稿，怎麼交付手機版？iPhone Safari 底部按鈕被遮住怎麼查？",
    "guide": "先確認內容優先順序與長字換行。檢查安全區、鍵盤、可視視窗和固定按鈕的定位，驗證鍵盤焦點，並以實機 Safari 重現，不能只靠 Chrome 縮窗。"
  },
  {
    "topic": "realtime",
    "prompt": "PixiJS 互動頁離開再回來就掉幀，你會怎麼查？",
    "guide": "先量幀率與記憶體，再查 ticker、事件與畫布有沒有重複註冊，卸載時有沒有釋放；共享貼圖則按擁有者管理。用反覆進出前後的量測驗證，不把 PixiJS 和 Live2D 當成同一套。",
    "reference": "https://pixijs.com/8.x/guides/concepts/render-loop"
  },
  {
    "topic": "delivery",
    "prompt": "怎麼證明 AI 輔助開發能少出錯？如果你負責分工，會怎麼交付前端、後端與 QA？",
    "guide": "先讓 AI 草擬圖文規格與驗收案例，人確認後再分配畫面狀態、API 契約與 QA 驗收。以候補表單示範禁止重複送出、失敗可重試、頁面關閉重開後不接納舊回應。區分本機測試與正式驗收。"
  },
  {
    "topic": "api",
    "prompt": "實作｜用 React＋TypeScript 做搜尋清單，包含載入、空結果、失敗重試與亂序保護。",
    "guide": "用可控制回應順序的假 API。驗證 B 先完成時 A 的回應無法覆蓋 B；A 被取消時 B 仍顯示載入中；空結果有提示，B 失敗後可重試。用鍵盤完成輸入和送出。"
  },
  {
    "topic": "experience",
    "prompt": "為什麼離開上一份工作？",
    "guide": "說明實際離職背景，再把重點拉回下一份希望長期負責的產品與工程問題。",
    "source": "https://interview.tw/i/6864aa1d08e2db761e0eddd1"
  },
  {
    "topic": "api",
    "prompt": "前後端分離的優缺點是什麼？",
    "guide": "獨立開發與部署，但增加 API 契約、版本相容、跨域和偵錯成本。補充你怎麼跟後端定義錯誤與驗收規則。",
    "source": "https://interview.tw/insights/article/bc5be4f1-88b4-4be7-ba3d-7608a651b36a"
  },
  {
    "topic": "frameworks",
    "prompt": "你用過哪些狀態管理工具？在什麼情況才需要全域狀態？",
    "guide": "以 Pinia 為例，分清楚元件狀態、跨頁狀態和伺服器資料。講一個 store 邊界與清理狀態的例子。",
    "source": "https://interview.tw/insights/article/bc5be4f1-88b4-4be7-ba3d-7608a651b36a"
  },
  {
    "topic": "ui",
    "prompt": "當時為什麼導入 Ant Design？如果是你，會怎麼評估 UI 套件？",
    "guide": "按實際經驗回答。比較覆蓋需求、無障礙、主題客製、包體和遷移成本，說清楚怎麼驗證。",
    "source": "https://interview.tw/i/677ba42756382f22ba088902"
  },
  {
    "topic": "api",
    "prompt": "搜尋 API 亂序回來，怎麼避免舊結果蓋掉新結果？",
    "guide": "用 AbortController 取消舊請求，再用 request ID 檢查是否仍是最新回應。測試慢的舊請求晚到，以及清空搜尋和換頁。"
  },
  {
    "topic": "api",
    "prompt": "購物車價格和結帳 API 不同，怎麼處理？怎麼防止重複送單？",
    "guide": "結帳以伺服器重算為準，有差異時列出變動並讓使用者重新確認。按鈕防連點只是 UX，重試仍應共用同一筆冪等鍵。"
  },
  {
    "topic": "realtime",
    "prompt": "大促時商品頁變慢，你怎麼分辨是圖片、API 還是渲染的問題？",
    "guide": "先看真實使用者的 LCP／INP 與長尾，再用網路瀑布和效能 trace 對照。分段量測，灰度發布，比較修正前後的同類流量。"
  },
  {
    "topic": "experience",
    "prompt": "請挑一個履歷上的專案，說明你實際負責哪一段，遇到什麼問題？",
    "guide": "用即時語音的例子，區分收音、傳輸、後端回傳和介面更新。講清楚個人決策、與同事怎麼驗證，不把語音串流說成攝影機實績。",
    "source": "https://interview.tw/i/69d8b5cf85a7e60b09001e76"
  },
  {
    "topic": "realtime",
    "prompt": "比較 WebRTC、WebSocket 搭配 WebCodecs、MSE 三種瀏覽器影音方案。",
    "guide": "WebRTC 偏即時通訊；WebSocket 是傳輸，WebCodecs 提供低階解碼，播放排程需自己負責；MSE 則把相容的媒體片段追加到瀏覽器緩衝區。比較延遲、開發成本與相容性。",
    "source": "https://interview.tw/i/69d8b5cf85a7e60b09001e76"
  },
  {
    "topic": "realtime",
    "prompt": "低延遲操作要選 WebRTC 還是 HLS？為什麼？",
    "guide": "互動回饋優先時先考慮 WebRTC；大量觀眾、接受片段延遲時可評估 HLS，低延遲 HLS 也要實測端到端延遲。先問延遲預算與設備支援。"
  },
  {
    "topic": "realtime",
    "prompt": "RTSP 攝影機要讓瀏覽器觀看，閘道和前端各負責什麼？",
    "guide": "閘道接收 RTSP，視來源做轉封裝或轉碼，輸出瀏覽器支援的格式。前端選擇播放方式、監控狀態並處理重連；WebSocket 本身不負責解碼。"
  },
  {
    "topic": "realtime",
    "prompt": "影像愈播愈慢，如何定位是網路、解碼、緩衝還是渲染？",
    "guide": "比較接收、解碼、呈現時間戳，記錄封包遺失、幀率、佇列長度和掉幀。先重現再只改一個變數，驗證延遲與畫質的取捨。"
  },
  {
    "topic": "ui",
    "prompt": "多品牌、多語系、多幣別的商城，共用元件和品牌差異怎麼拆？如何測價格格式與 SEO？",
    "guide": "共用元件保留語意和行為，品牌差異放在樣式 token、配置和插槽。使用 Intl 格式化；測不同 locale、貨幣和 URL 的 canonical／hreflang。"
  },
  {
    "topic": "delivery",
    "prompt": "AI 從 Figma 產生商品卡，你在合併前怎麼驗證？",
    "guide": "檢查 DOM 語意、焦點和鍵盤、文字對比、手機版與圖片尺寸。用 Playwright 驗主要流程，人工確認讀屏，再回頭改善提示或共用元件。"
  },
  {
    "topic": "realtime",
    "prompt": "In 60 seconds, explain a frontend performance refactor: what changed, how you measured it, and what the result does not prove.",
    "guide": "Use problem, decision, measurement and limitation. For example: rendering only the active page reduced the DOM rows; the controlled Chrome benchmark is not real-user INP."
  },
  {
    "topic": "api",
    "prompt": "門市網路不穩，在手機上送出訂單後又按一次，如何避免重複建立並讓他知道結果？",
    "guide": "為同一意圖保留冪等鍵；送出中、成功、失敗和結果未知分開顯示。結果未知先查訂單狀態，不用新鍵盲重送。"
  },
  {
    "topic": "api",
    "prompt": "同一張採購單分兩批出貨，中途缺貨、事後更正驗收，介面怎麼設計？",
    "guide": "分開訂單、明細、出貨批次與驗收狀態。保留原數量、已交量與更正歷程，確認角色權限及並發更新。"
  },
  {
    "topic": "realtime",
    "prompt": "Vue／Pinia 的大型採購列表很卡，你怎麼重構又確保總計正確？",
    "guide": "先量測資料計算和 DOM 渲染成本；彙總單次掃描，列表分頁或虛擬化。用固定樣本比較總計與畫面一致性，驗證鍵盤和手機行為。"
  },
  {
    "topic": "frameworks",
    "prompt": "Vue 和 React 在元件更新、狀態與可複用邏輯上的差異是什麼？",
    "guide": "比較 Vue 的響應式相依追蹤與 React 的狀態更新／重新渲染，舉 composable 與 hook 的例子，最後依團隊與產品條件比較。",
    "source": "https://interview.tw/i/6a8e9139e01d0f5c4a09f82a"
  },
  {
    "topic": "realtime",
    "prompt": "即時語音為什麼要保留前置緩衝？怎麼驗證沒有切掉首字？",
    "guide": "區分保留觸發前的音訊和讓使用者等待。用多種語速及停頓的樣本檢查起點，並量測緩衝、首包到達和端到端延遲。"
  },
  {
    "topic": "frameworks",
    "prompt": "Nuxt 的 hydration mismatch 怎麼找？SSR、SSG 怎麼選？",
    "guide": "比對伺服器 HTML 與瀏覽器第一次渲染，排查時間、隨機值、localStorage／視窗 API。常更新或個人化偏 SSR，穩定且可預產出偏 SSG。"
  },
  {
    "topic": "delivery",
    "prompt": "AI 生成一段 API 串接程式，你會怎麼確認可以合併？",
    "guide": "先核對型別、契約和錯誤處理，檢查敏感資料與套件，再用正常、空資料、失敗和亂序回應測試。說清楚人工審查的部分。"
  },
  {
    "topic": "realtime",
    "prompt": "React 元件訂閱 WebSocket，怎麼用 useEffect 避免重複訂閱和卸載後更新？",
    "guide": "訂閱與 cleanup 配對，關閉連線或移除 listener 並清除 timer；控制依賴，測試 Strict Mode 的 setup／cleanup 與頁面切換。"
  },
  {
    "topic": "realtime",
    "prompt": "兩路交易事件不同步或重複，Redux Toolkit 怎麼建模？",
    "guide": "以交易 ID 正規化資料，用具名 TypeScript 事件與序號判斷新舊。把連線狀態和交易狀態分開，建立亂序、重複與缺資料測試。"
  },
  {
    "topic": "realtime",
    "prompt": "斷線重連期間可能漏掉交易事件，你怎麼補資料又避免畫面倒退？",
    "guide": "有游標就補差量，沒有就查快照，再套用快照後事件。重連中顯示資料可能過期；用版本防止舊快照蓋過新事件。"
  }
]

export function resolveTopic(value: unknown): string {
  return typeof value === 'string' && topics.some(group => group.id === value) ? value : 'all'
}

export function groupQuestions(value: unknown, reportedOnly: boolean) {
  const topic = resolveTopic(value)
  return topics
    .filter(group => topic === 'all' || group.id === topic)
    .map(group => ({ ...group, questions: questions.filter(question => question.topic === group.id && (!reportedOnly || question.source)) }))
    .filter(group => group.questions.length)
}
