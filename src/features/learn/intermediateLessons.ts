import type { Lesson } from './catalog'

export const intermediateLessons: readonly Lesson[] = [
  {
    "id": "html-03",
    "topic": "html",
    "slug": "form-validation-feedback",
    "level": "intermediate",
    "title": "表單約束與可及的錯誤回饋",
    "summary": "用原生欄位約束、錯誤訊息和焦點管理完成報名表。",
    "minutes": 45,
    "prerequisites": [
      "html-02"
    ],
    "goals": [
      "用 required、type、min 等約束描述表單",
      "用 aria-describedby、aria-invalid 與焦點說明錯誤"
    ],
    "keywords": [
      "用 required、type、min 等約束描述表單",
      "用 aria-describedby、aria-invalid 與焦點說明錯誤"
    ],
    "demo": "html-03",
    "demoForms": true,
    "starter": "html-03",
    "starterFormat": "zip",
    "tools": "瀏覽器與 DevTools",
    "verifiedOn": "2026-11-29",
    "exercise": {
      "task": "打開練習專案，把報名 Email 和數量加上原生約束，並讓欄位與錯誤說明相連。",
      "checks": [
        "空表單送出後焦點移到 Email。",
        "Email 格式錯誤或數量 0 時，訊息指出哪一欄需要修正。",
        "有效 Email 和數量 1 通過，修正後移除錯誤狀態。"
      ],
      "hints": [
        "從 input 的 required、type、min 開始，查看 validity。",
        "錯誤文字放在有 id 的元素，再以 aria-describedby 連到欄位。"
      ],
      "solution": "用 novalidate 避免瀏覽器在自訂回饋前攔截。送出時讀取 validity，更新欄位的 aria-invalid 與相鄰錯誤文字，聚焦第一個無效項目。",
      "quiz": {
        "question": "自訂錯誤訊息要如何與欄位建立可讀關聯？",
        "options": [
          "用 aria-describedby 指向錯誤文字 id",
          "只把邊框改紅",
          "把 placeholder 清空"
        ],
        "correct": 0,
        "feedback": "aria-describedby 讓輔助技術可以取得欄位的描述和錯誤文字。"
      }
    }
  },
  {
    "id": "html-04",
    "topic": "html",
    "slug": "responsive-images-and-tables",
    "level": "intermediate",
    "title": "響應式圖片與可閱讀的資料表",
    "summary": "讓圖像依容器與裝置載入合適資源，並保留表格欄列關係。",
    "minutes": 50,
    "prerequisites": [
      "html-03",
      "css-02"
    ],
    "goals": [
      "用 srcset、sizes 提供同一圖片不同寬度",
      "用 caption、scope 與可捲動容器保留表格語意"
    ],
    "keywords": [
      "用 srcset、sizes 提供同一圖片不同寬度",
      "用 caption、scope 與可捲動容器保留表格語意"
    ],
    "demo": "html-04",
    "starter": "html-04",
    "starterFormat": "zip",
    "tools": "瀏覽器與 DevTools",
    "verifiedOn": "2026-11-29",
    "exercise": {
      "task": "補上同一張圖片的兩種寬度、sizes、比較表標題和欄表頭。縮到 360 px，再用鍵盤捲動表格。",
      "checks": [
        "圖片有實際的 320w 與 640w 檔案及替代文字。",
        "比較表有 caption、scope=col 與產品列標題。",
        "表格本身可捲動，整個頁面沒有橫向溢出。"
      ],
      "hints": [
        "srcset 的 w 必須和影像實際寬度一致。",
        "表格外套一層有可及名稱與 tabindex=0 的溢出區。"
      ],
      "solution": "以 srcset 提供 320w、640w 和 sizes，保留 src 作為預設來源。比較表加上 caption、thead、th scope=col，產品名稱列使用 th scope=row。容器設定 overflow:auto。",
      "quiz": {
        "question": "這兩個 w 值應對應什麼？",
        "options": [
          "CSS 最大寬度",
          "圖檔的實際像素寬度",
          "表格列數"
        ],
        "correct": 1,
        "feedback": "瀏覽器會依 sizes、圖檔實際寬度和裝置像素密度挑選候選項。"
      }
    }
  },
  {
    "id": "css-03",
    "topic": "css",
    "slug": "container-queries-fluid-sizing",
    "level": "intermediate",
    "title": "容器查詢與流動尺寸",
    "summary": "讓同一張商品卡在側欄與寬主欄依各自的可用空間調整。",
    "minutes": 45,
    "prerequisites": [
      "css-02"
    ],
    "goals": [
      "設定具名的 inline-size 查詢容器",
      "用 clamp 與 cqi 管控元件的流動字級"
    ],
    "keywords": [
      "設定具名的 inline-size 查詢容器",
      "用 clamp 與 cqi 管控元件的流動字級"
    ],
    "demo": "css-03",
    "starter": "css-03",
    "starterFormat": "zip",
    "tools": "瀏覽器與 DevTools",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "css",
    "exercise": {
      "task": "補上 style.css 的容器宣告與查詢，切換 260px 與 560px 查看同一張卡。",
      "checks": [
        "窄卡採上下堆疊。",
        "容器至少 420px 時改為左右排列。",
        "縮放外層視窗，卡片標題與長資訊不溢出。"
      ],
      "hints": [
        "查詢要寫在受限制的父容器，樣式作用在後代。",
        "用 container: product / inline-size 與 @container product (min-width: 420px)。"
      ],
      "solution": "在 .slot 宣告 container: product / inline-size。預設單欄，當具名容器達 420px 改為兩欄，字級使用 clamp 限制 cqi 的最小與最大值。",
      "quiz": {
        "question": "容器查詢的斷點依照哪個寬度？",
        "options": [
          "整個視窗",
          "瀏覽器縮放比例",
          "指定容器的可用行內寬度"
        ],
        "correct": 2,
        "feedback": "inline-size 查詢讀取所屬容器的行內尺寸，讓每個元件可獨立反應。"
      }
    }
  },
  {
    "id": "css-04",
    "topic": "css",
    "slug": "theme-tokens-and-motion",
    "level": "intermediate",
    "title": "自訂屬性、配色與動態偏好",
    "summary": "透過可繼承的色彩變數切換主題，並遵從減少動態效果設定。",
    "minutes": 50,
    "prerequisites": [
      "css-03"
    ],
    "goals": [
      "以語意色彩 token 管理明暗主題",
      "用 prefers-reduced-motion 與可見焦點處理互動"
    ],
    "keywords": [
      "以語意色彩 token 管理明暗主題",
      "用 prefers-reduced-motion 與可見焦點處理互動"
    ],
    "demo": "css-04",
    "starter": "css-04",
    "starterFormat": "zip",
    "tools": "瀏覽器與 DevTools",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "css",
    "exercise": {
      "task": "補齊 style.css 的明暗變數、卡片引用及減少動態規則。",
      "checks": [
        "切換明暗時，卡片和背景一起更新。",
        "兩套主題的文字都可閱讀，鍵盤焦點清楚。",
        "開啟減少動態後，卡片不做位移動畫。"
      ],
      "hints": [
        "讓 body 提供 --surface、--text、--accent。",
        "在 [data-theme=dark] 改寫 token，將 transition 包在 no-preference Media Query。"
      ],
      "solution": "元件只消費 var(--surface) 等語意值。使用 data-theme 覆寫變數，位移與 transition 僅在 no-preference 條件下啟用。",
      "quiz": {
        "question": "哪種做法能讓切換主題時元件跟著更新？",
        "options": [
          "用可繼承的 CSS 自訂屬性",
          "把所有顏色換成固定十六進位值",
          "執行一次 Sass 後移除所有變數"
        ],
        "correct": 0,
        "feedback": "自訂屬性由瀏覽器計算，祖先的值改變時，後代可重新取得對應值。"
      }
    }
  },
  {
    "id": "sass-03",
    "topic": "sass",
    "slug": "sass-modules",
    "level": "intermediate",
    "title": "Sass 分檔、@use 與 @forward",
    "summary": "整理設計值、混入工具和元件的模組邊界，並檢查編譯輸出。",
    "minutes": 45,
    "prerequisites": [
      "sass-02"
    ],
    "goals": [
      "用 @forward 集中公開項目",
      "用 @use 命名空間辨識設計值與混入來源"
    ],
    "keywords": [
      "用 @forward 集中公開項目",
      "用 @use 命名空間辨識設計值與混入來源"
    ],
    "demo": "sass-03",
    "starter": "sass-03",
    "starterFormat": "zip",
    "tools": "Dart Sass",
    "verifiedOn": "2026-11-29",
    "exercise": {
      "task": "在 _index.scss 開放設計值及工具，再於 lesson-3.scss 透過同一命名空間取用。",
      "checks": [
        "pnpm build 可輸出 CSS。",
        "標題取得設計色，標記使用共用圓角和間距。",
        "改動 token 後兩個使用處一致更新。"
      ],
      "hints": [
        "先從單一模組取得 token，再接上入口。",
        "以 @forward 'tokens' 和 @forward 'tools' 定義入口。"
      ],
      "solution": "把公開項目集中於 _index.scss，lesson-3.scss 用 @use 'index' as kit，透過 kit.$ink 與 @include kit.badge 指定來源。",
      "quiz": {
        "question": "要讓下游只引入單一入口就讀到多份模組的公開項目，入口要使用什麼？",
        "options": [
          "@import",
          "@forward",
          "@media"
        ],
        "correct": 1,
        "feedback": "@forward 將目標模組的公開成員轉交給載入入口的下游。"
      }
    }
  },
  {
    "id": "sass-04",
    "topic": "sass",
    "slug": "mixins-and-runtime-tokens",
    "level": "intermediate",
    "title": "Sass Mixin 與執行期主題",
    "summary": "分辨編譯期產生 CSS 的工具與瀏覽器即時替換主題的 token。",
    "minutes": 50,
    "prerequisites": [
      "sass-03",
      "css-04"
    ],
    "goals": [
      "用帶參數的 mixin 共用宣告",
      "用 CSS 自訂屬性保留即時主題切換"
    ],
    "keywords": [
      "用帶參數的 mixin 共用宣告",
      "用 CSS 自訂屬性保留即時主題切換"
    ],
    "demo": "sass-04",
    "starter": "sass-04",
    "starterFormat": "zip",
    "tools": "Dart Sass",
    "verifiedOn": "2026-11-29",
    "exercise": {
      "task": "用 mixin 產生兩個不同內距的區塊，讓明暗主題在瀏覽器即時更新。",
      "checks": [
        "兩張卡片內距不同，圓角一致。",
        "主題按鈕更新兩張卡片的背景與文字。",
        "CSS 輸出保留 var(--panel) 等自訂屬性。"
      ],
      "hints": [
        "mixin 接受密度參數。",
        "mixin 產生 padding，元件色彩仍引用 var()。"
      ],
      "solution": "用 @include panel(12px) 與 @include panel(24px) 產生排版宣告。把主題 token 留給瀏覽器，以 data-theme 覆寫。",
      "quiz": {
        "question": "哪個值適合留為 CSS 自訂屬性？",
        "options": [
          "編譯時決定的檔案入口",
          "使用者按按鈕切換的面板背景",
          "Sass 命名空間"
        ],
        "correct": 1,
        "feedback": "面板背景需要在執行期依祖先屬性更新，瀏覽器可重新計算 CSS 自訂屬性。"
      }
    }
  },
  {
    "id": "javascript-03",
    "topic": "javascript",
    "slug": "modules-promises-async-await",
    "level": "intermediate",
    "title": "ES Modules、Promise 與 async/await",
    "summary": "拆開資料服務和呈現，讓載入與錯誤有明確的交接。",
    "minutes": 45,
    "prerequisites": [
      "javascript-02"
    ],
    "goals": [
      "用 export、import 分隔資料服務與 DOM",
      "用 await、try/catch/finally 管理請求狀態"
    ],
    "keywords": [
      "用 export、import 分隔資料服務與 DOM",
      "用 await、try/catch/finally 管理請求狀態"
    ],
    "demo": "javascript-03",
    "starter": "javascript-03",
    "starterFormat": "zip",
    "tools": "瀏覽器與 DevTools",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "js-ts",
    "exercise": {
      "task": "在 app.js 接上 service.js。載入中禁用重複操作，完成後顯示筆數，失敗時恢復按鈕。",
      "checks": [
        "成功時顯示 3 項商品。",
        "模擬失敗時顯示錯誤，按鈕恢復。",
        "重複操作仍能從錯誤回到成功。"
      ],
      "hints": [
        "先找可重用的非同步函式。",
        "將清除忙碌狀態放在 finally。"
      ],
      "solution": "從 service.js 匯入 loadSample。開始時按鈕 disabled，try await 後更新資料，catch 顯示錯誤，finally 還原按鈕。",
      "quiz": {
        "question": "哪個區塊適合放無論成功或失敗都要執行的清理？",
        "options": [
          "finally",
          "catch",
          "只有 try 裡 await 之前"
        ],
        "correct": 0,
        "feedback": "finally 會在 try 正常完成或 catch 處理錯誤後執行。"
      }
    }
  },
  {
    "id": "javascript-04",
    "topic": "javascript",
    "slug": "fetch-cancellation-retry",
    "level": "intermediate",
    "title": "Fetch、取消與失敗重試",
    "summary": "重現快慢請求競態，明確判斷 HTTP 失敗並保留重試條件。",
    "minutes": 50,
    "prerequisites": [
      "javascript-03"
    ],
    "goals": [
      "辨別 fetch 的 HTTP 失敗與取消",
      "結合 AbortController、請求版本與重試"
    ],
    "keywords": [
      "辨別 fetch 的 HTTP 失敗與取消",
      "結合 AbortController、請求版本與重試"
    ],
    "demo": "javascript-04",
    "demoForms": true,
    "starter": "javascript-04",
    "starterFormat": "zip",
    "tools": "瀏覽器與 DevTools",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "js-ts",
    "exercise": {
      "task": "補上 app.js 的取消與版本判斷。用快速比較按鈕和故障模式測試。",
      "checks": [
        "慢請求先發、快請求後發，最後只顯示快結果。",
        "HTTP 503 進錯誤狀態，重試保留同一條件。",
        "被替換的請求不顯示一般錯誤。"
      ],
      "hints": [
        "先在每次請求開始時撤銷上一個 controller。",
        "只接受版本仍是最新的結果，也要保護 catch。"
      ],
      "solution": "用遞增版本辨認目前請求，傳 controller.signal 給 Fetch。對 !response.ok 明確報錯。過期、取消的結果與錯誤都略過，重試走相同搜尋函式。",
      "quiz": {
        "question": "fetch 收到 HTTP 503 時通常會怎樣？",
        "options": [
          "Promise resolve，需要檢查 response.ok",
          "一定 reject",
          "自動換網址重試"
        ],
        "correct": 0,
        "feedback": "Fetch 對收到的 HTTP 回覆通常履行 Promise，網路錯誤等才會拒絕。應檢查 response.ok。"
      }
    }
  },
  {
    "id": "typescript-03",
    "topic": "typescript",
    "slug": "generics-and-state-unions",
    "level": "intermediate",
    "title": "泛型與可辨識的介面狀態",
    "summary": "用同一種狀態容器處理不同資料，並在切換分支時核對型別。",
    "minutes": 45,
    "prerequisites": [
      "typescript-02"
    ],
    "goals": [
      "用泛型保留不同資料的型別",
      "用可辨識聯集建模載入、成功、空資料及錯誤"
    ],
    "keywords": [
      "用泛型保留不同資料的型別",
      "用可辨識聯集建模載入、成功、空資料及錯誤"
    ],
    "demo": "typescript-03",
    "starter": "typescript-03",
    "starterFormat": "zip",
    "tools": "TypeScript",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "js-ts",
    "exercise": {
      "task": "補齊 lesson-3.ts 的四種狀態，使用 switch 呈現商品清單。",
      "checks": [
        "四個按鈕可重現四種狀態。",
        "只有成功分支可以讀取 data。",
        "加入一個未處理的 kind 時，never 檢查會在 pnpm check 時失敗。"
      ],
      "hints": [
        "讓成功、錯誤等分支各自攜帶必要欄位。",
        "switch 處理完所有分支後，用 never 驗證。"
      ],
      "solution": "定義 LoadState<T>，以 kind 辨識分支。將商品資料設為 LoadState<Product[]>，只在 success 使用 data，其餘分支有各自訊息。",
      "quiz": {
        "question": "哪一種模型能表達「只有 success 一定有資料」？",
        "options": [
          "isDone 加上一堆可選欄位",
          "以 kind 分隔的可辨識聯集",
          "把整份狀態標成 any"
        ],
        "correct": 1,
        "feedback": "可辨識聯集縮小後可保證 success 有 data，其他分支也能明確限制欄位。"
      }
    }
  },
  {
    "id": "typescript-04",
    "topic": "typescript",
    "slug": "unknown-api-validation",
    "level": "intermediate",
    "title": "以 unknown 驗證 API 回傳",
    "summary": "在資料進入 UI 前逐筆驗證結構，將錯誤轉成可讀的狀態。",
    "minutes": 50,
    "prerequisites": [
      "typescript-03",
      "javascript-04"
    ],
    "goals": [
      "從 unknown 驗證頂層容器與每筆記錄",
      "維持有效空陣列與無效資料的區別"
    ],
    "keywords": [
      "從 unknown 驗證頂層容器與每筆記錄",
      "維持有效空陣列與無效資料的區別"
    ],
    "demo": "typescript-04",
    "starter": "typescript-04",
    "starterFormat": "zip",
    "tools": "TypeScript",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "js-ts",
    "exercise": {
      "task": "在 lesson-4.ts 實作 isProduct 和 parseProducts，測試正常、空陣列及缺欄位的回應。",
      "checks": [
        "正常回應顯示筆數，空陣列顯示空資料。",
        "缺欄位與錯誤型別進入錯誤回饋。",
        "保留 unknown 與 type predicate，通過 pnpm check。"
      ],
      "hints": [
        "用 Array.isArray 確認容器形狀後逐筆檢查。",
        "驗證 price 是有限、非負數字，name 是非空字串。"
      ],
      "solution": "由 Array.isArray 和 every(isProduct) 驗證資料。先確認 object 且非 null，再以 in 與 typeof 驗證欄位。錯誤 payload 明確擲出例外。",
      "quiz": {
        "question": "把外部資料寫成 json as Product[] 會做什麼？",
        "options": [
          "瀏覽器自動驗證商品欄位",
          "只影響 TypeScript 的靜態判斷",
          "會把錯的價格轉成數字"
        ],
        "correct": 1,
        "feedback": "型別斷言不新增執行期驗證，介面前仍須檢查資料。"
      }
    }
  },
  {
    "id": "vue-03",
    "topic": "vue",
    "slug": "router-composables-pinia",
    "level": "intermediate",
    "title": "Vue Router、組合式函式與 Pinia",
    "summary": "用網址管理可分享的分類，將跨頁選取狀態放進 Pinia。",
    "minutes": 50,
    "prerequisites": [
      "vue-02",
      "javascript-03"
    ],
    "goals": [
      "拆解 Vue Router、composable、Pinia 的資料責任",
      "在清單與摘要兩個路由維持同一份篩選與選取"
    ],
    "keywords": [
      "拆解 Vue Router、composable、Pinia 的資料責任",
      "在清單與摘要兩個路由維持同一份篩選與選取"
    ],
    "demo": "vue-03",
    "starter": "vue-03",
    "starterFormat": "zip",
    "tools": "Vue 3",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "vue",
    "exercise": {
      "task": "接上 Lesson.vue 的分類 select 與 useCatalogQuery。切換摘要再返回，核對分類和選取筆數。",
      "checks": [
        "選分類後清單轉成正確資料。",
        "到摘要再返回仍保有分類。",
        "品項選取由 Pinia 持有，兩頁讀到同一筆數。"
      ],
      "hints": [
        "先判斷要能分享的是分類，哪個狀態只屬於目前使用者。",
        "從 useRoute 讀 query，用 router.push 更新，Pinia 以 storeToRefs 取得共享狀態。"
      ],
      "solution": "在 composable 用 computed 正規化分類並以 router.push 更新 query。透過 RouterLink 將分類傳到摘要。Pinia store 負責選取狀態及 toggle。",
      "quiz": {
        "question": "在貼網址給同事後也需要保留的分類，該存在哪裡？",
        "options": [
          "只有元件的 ref",
          "路由的 query",
          "只有 Pinia 記憶體"
        ],
        "correct": 1,
        "feedback": "query 屬於網址，同一個連結可以重建分類狀態。"
      }
    }
  },
  {
    "id": "vue-04",
    "topic": "vue",
    "slug": "async-form-and-component-tests",
    "level": "intermediate",
    "title": "Vue 表單、非同步與元件測試",
    "summary": "讓表單結果進入明確狀態，並測試載入、空資料、錯誤與重試。",
    "minutes": 50,
    "prerequisites": [
      "vue-03",
      "typescript-03",
      "javascript-04"
    ],
    "goals": [
      "用 v-model 與 submit.prevent 收集條件",
      "以實際畫面狀態設計元件互動測試"
    ],
    "keywords": [
      "用 v-model 與 submit.prevent 收集條件",
      "以實際畫面狀態設計元件互動測試"
    ],
    "demo": "vue-04",
    "demoForms": true,
    "starter": "vue-04",
    "starterFormat": "zip",
    "tools": "Vue 3",
    "verifiedOn": "2026-11-29",
    "practiceTopic": "vue",
    "exercise": {
      "task": "補齊提交邏輯與狀態呈現，執行下載內的 pnpm test 核對表單及重試。",
      "checks": [
        "按 Enter 或按鈕都觸發同一個提交。",
        "錯誤後點重試保留已送出的關鍵字。",
        "測試透過標籤、按鈕及可見結果觀察介面。"
      ],
      "hints": [
        "區分還沒送出的 draft 和最近一次 submitted。",
        "在 loading、empty、error 與 success 區塊呈現不同文字。"
      ],
      "solution": "submit 時保存目前 draft，再交給 load。用版本或取消控制過期結果。retry 使用已提交條件，測試用 getByLabel、getByRole 做和使用者相同的動作。",
      "quiz": {
        "question": "按重試時，畫面上尚未送出的新文字應該影響哪一筆查詢？",
        "options": [
          "重試最近一次已送出的條件",
          "一律送畫面上的新文字",
          "讓兩筆查詢一起更新畫面"
        ],
        "correct": 0,
        "feedback": "重試延續失敗的請求。尚未送出的輸入要留到下一次提交。"
      }
    }
  },
  {
    "id": "react-03",
    "topic": "react",
    "slug": "lifting-state-context-routing",
    "level": "intermediate",
    "title": "React 狀態提升、Context 與路由",
    "summary": "把篩選放在網址，讓清單與摘要共用跨頁選取狀態。",
    "minutes": 50,
    "prerequisites": [
      "react-02",
      "javascript-03"
    ],
    "goals": [
      "讓共同父元件擁有跨頁選取狀態",
      "組合 hash 路由和 Context 提供一致的清單與摘要"
    ],
    "keywords": [
      "讓共同父元件擁有跨頁選取狀態",
      "組合 hash 路由和 Context 提供一致的清單與摘要"
    ],
    "demo": "react-03",
    "starter": "react-03",
    "starterFormat": "zip",
    "tools": "React 19",
    "verifiedOn": "2026-11-29",
    "exercise": {
      "task": "補齊 CatalogContext 和路由連結，驗證從摘要回來後仍保留條件與選取。",
      "checks": [
        "選「桌面」後顯示對應清單。",
        "進出摘要仍保留分類與選取數。",
        "單獨開啟分享的分類網址能還原分類。"
      ],
      "hints": [
        "將選取狀態提升給共同的父元件。",
        "透過 Context 分發選取和切換函式，路由值從 hash 解析。"
      ],
      "solution": "將選取 set 存在 Provider 所在的父元件，將選取與 toggle 放入 Context。使用 hashchange 讀取網址，路由分支各取得同樣的條件。",
      "quiz": {
        "question": "當清單和摘要都需要修改同一份選取時，狀態應放在哪裡？",
        "options": [
          "各自保留一份",
          "放在兩者共同父元件並授權共享",
          "寫在靜態 JSX"
        ],
        "correct": 1,
        "feedback": "共同父元件擁有單一資料來源，Context 可把狀態交給不同深度的讀取者。"
      }
    }
  },
  {
    "id": "react-04",
    "topic": "react",
    "slug": "effects-cleanup-and-tests",
    "level": "intermediate",
    "title": "React Effect、請求清理與元件測試",
    "summary": "讓查詢條件啟動非同步工作，快速切換時只呈現最新結果。",
    "minutes": 50,
    "prerequisites": [
      "react-03",
      "javascript-04",
      "typescript-03"
    ],
    "goals": [
      "用 Effect 隨查詢與重試版本執行",
      "測試取消、空狀態、錯誤和重試"
    ],
    "keywords": [
      "用 Effect 隨查詢與重試版本執行",
      "測試取消、空狀態、錯誤和重試"
    ],
    "demo": "react-04",
    "demoForms": true,
    "starter": "react-04",
    "starterFormat": "zip",
    "tools": "React 19",
    "verifiedOn": "2026-11-29",
    "exercise": {
      "task": "補上 Effect 的 AbortController 清理與重試版本，執行 pnpm test 驗證。",
      "checks": [
        "用「測試請求競態」後只看到快請求結果。",
        "模擬失敗後能用相同關鍵字重試。",
        "取消上一筆或離開元件時，不顯示上一筆的錯誤。"
      ],
      "hints": [
        "回傳 cleanup，取消前一個 effect 的工作。",
        "Effect 依賴 query 和 retryVersion。"
      ],
      "solution": "每次 Effect 建立 controller。Promise 完成前檢查 signal，cleanup abort。重試更新 retryVersion。測試等待畫面更新，並等待慢請求原本的回傳時間。",
      "quiz": {
        "question": "下一輪查詢或元件卸載時，Effect 如何清理前一筆工作？",
        "options": [
          "讓 useEffect 回傳 cleanup 函式",
          "直接修改 state 陣列",
          "把依賴陣列清空"
        ],
        "correct": 0,
        "feedback": "React 會在重新執行 Effect 前，或卸載時呼叫 cleanup。"
      }
    }
  }
]
