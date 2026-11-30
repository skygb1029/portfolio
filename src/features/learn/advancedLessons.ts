import type { Lesson } from './catalog'

export const advancedLessons: readonly Lesson[] = [
  {
    "id": "html-05",
    "topic": "html",
    "slug": "modal-dialog-focus",
    "level": "advanced",
    "title": "原生對話框與焦點管理",
    "summary": "用原生模態對話框處理初始焦點、Escape、返回與背景互動。",
    "minutes": 65,
    "prerequisites": [
      "html-04"
    ],
    "goals": [
      "以 showModal 啟動模態與背景 inert",
      "測試開啟、循序操作、關閉和焦點回復"
    ],
    "keywords": [
      "以 showModal 啟動模態與背景 inert",
      "測試開啟、循序操作、關閉和焦點回復",
      "原生對話框",
      "焦點管理"
    ],
    "demo": "html-05",
    "starter": "html-05",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "瀏覽器與 DevTools",
    "demoForms": true,
    "exercise": {
      "task": "在 app.js 接上 dialog.showModal。關閉後回到此次開啟的按鈕，測試按鈕及 Escape 兩條路徑。",
      "checks": [
        "兩個觸發器都能開啟同一個對話框。",
        "開啟後焦點在取消，Tab 不會進到背景控制。",
        "取消和 Escape 都回到正確的觸發器。"
      ],
      "hints": [
        "每次開啟時存下觸發器，並用 autofocus 指出初始控制。",
        "集中在 dialog 的 close 事件還原焦點。"
      ],
      "solution": "以 showModal 進入頂層。讓取消按鈕帶 autofocus，關閉使用 method=dialog。close 事件檢查觸發器仍掛載，再 focus。",
      "quiz": {
        "question": "哪種作法能同時啟用頂層、模態焦點與背景 inert？",
        "options": [
          "設定 dialog 的 open 屬性",
          "呼叫 dialog.showModal()",
          "加上 aria-hidden=true"
        ],
        "correct": 1,
        "feedback": "showModal 啟用原生模態行為。open 屬性只顯示非模態對話框。"
      }
    }
  },
  {
    "id": "html-06",
    "topic": "html",
    "slug": "semantic-audit-progressive-enhancement",
    "level": "advanced",
    "title": "語意審查與漸進式增強",
    "summary": "用原生地標、標題、錨點和 details 保住閱讀與操作，再加入可移除的功能。",
    "minutes": 75,
    "prerequisites": [
      "html-05"
    ],
    "goals": [
      "用地標、標題與原生控件審查結構",
      "讓 JavaScript 停用時仍能閱讀並展開資料"
    ],
    "keywords": [
      "用地標、標題與原生控件審查結構",
      "讓 JavaScript 停用時仍能閱讀並展開資料",
      "語意審查",
      "漸進式增強"
    ],
    "demo": "html-06",
    "starter": "html-06",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "瀏覽器與 DevTools",
    "exercise": {
      "task": "在 index.html 補語意地標、跳過連結和 details。把「全部展開」當成有 JS 時才出現的功能。",
      "checks": [
        "跳到主要內容可用鍵盤操作。",
        "停用 JavaScript 後，原生 details 仍可閱讀與展開。",
        "啟用時全部展開和收合皆有效，單項也能操作。"
      ],
      "hints": [
        "先製作完整的靜態文件，再找可以縮短流程的增強。",
        "在初始化完成後解除增強按鈕的 hidden。"
      ],
      "solution": "以 main、帶標題的區段及 details 建立基礎。腳本只加批次切換和狀態文字，使用 hidden 保證沒有空按鈕。",
      "quiz": {
        "question": "最適合保留無 JS 也可展開的原生控制是？",
        "options": [
          "div 加 click",
          "details 和 summary",
          "只提供顯示:none 的說明"
        ],
        "correct": 1,
        "feedback": "details 的展開與鍵盤行為由瀏覽器提供。"
      }
    }
  },
  {
    "id": "css-05",
    "topic": "css",
    "slug": "cascade-layers-governance",
    "level": "advanced",
    "title": "Cascade Layers 與元件樣式治理",
    "summary": "用明確的層順序控制第三方、元件與工具樣式的優先權。",
    "minutes": 65,
    "prerequisites": [
      "css-04"
    ],
    "goals": [
      "先判斷來源和 layer，再判斷 specificity",
      "測試一般宣告、未分層與 important 的差異"
    ],
    "keywords": [
      "先判斷來源和 layer，再判斷 specificity",
      "測試一般宣告、未分層與 important 的差異",
      "Cascade Layers ",
      "元件樣式治理"
    ],
    "demo": "css-05",
    "starter": "css-05",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "瀏覽器與 DevTools",
    "exercise": {
      "task": "把 style.css 的第三方和元件樣式移入不同 layer，讓預設樣式與工具類別優先權由層決定。",
      "checks": [
        "同樣的 HTML 可切換治理前後的衝突。",
        "一般宣告中 components 蓋過 vendor 的高權重選擇器。",
        "工具類別載入後優先，DevTools 顯示層來源。"
      ],
      "hints": [
        "在檔案開頭固定宣告層順序。",
        "一般未分層作者樣式比已分層作者樣式優先。"
      ],
      "solution": "依 vendor、components、utilities 定義順序。把所有參與治理的規則移入適當層，檢查未分層的舊規則與 important。",
      "quiz": {
        "question": "同一來源、相同 importance 但在不同層時，先比較什麼？",
        "options": [
          "class 數量",
          "layer 順序",
          "CSS 檔案大小"
        ],
        "correct": 1,
        "feedback": "一般宣告先比較 layer 順序，再比較同層內的選擇器權重。"
      }
    }
  },
  {
    "id": "css-06",
    "topic": "css",
    "slug": "layout-stability-debugging",
    "level": "advanced",
    "title": "版面位移與 CSS 除錯",
    "summary": "以固定的媒體載入條件，比較預留比例前後的版面位移。",
    "minutes": 75,
    "prerequisites": [
      "css-05",
      "html-04"
    ],
    "goals": [
      "用尺寸和 aspect-ratio 預留版面",
      "區分單一元素位移與 CLS 指標"
    ],
    "keywords": [
      "用尺寸和 aspect-ratio 預留版面",
      "區分單一元素位移與 CLS 指標",
      "版面位移",
      " CSS 除錯"
    ],
    "demo": "css-06",
    "starter": "css-06",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "瀏覽器與 DevTools",
    "exercise": {
      "task": "在 style.css 為延遲內容預留區域，執行同樣的載入腳本，記錄底下文字的位置。",
      "checks": [
        "原版可重現說明文字向下移動。",
        "預留後同樣的延遲載入位移為 0px。",
        "正常、窄視窗及重播都維持合理比例。"
      ],
      "hints": [
        "用 getBoundingClientRect 取得相同元素的頂點。",
        "預留尺寸應和真正內容的長寬比一致。"
      ],
      "solution": "在載入前就讓內容框以 aspect-ratio 佔位。使用同一份內容、同一寬度和延遲測試兩版。",
      "quiz": {
        "question": "本課量測的一段說明文字的像素位移，能否直接稱為整站 CLS？",
        "options": [
          "可以，是同一個單位",
          "要再除以圖片寬度",
          "不行，CLS 有視窗比例及事件分組規則"
        ],
        "correct": 2,
        "feedback": "元素位移是可重現的除錯證據。CLS 依視窗影響範圍、距離和位移分組計算。"
      }
    }
  },
  {
    "id": "sass-05",
    "topic": "sass",
    "slug": "public-theme-api-migration",
    "level": "advanced",
    "title": "Sass 主題套件公開介面與遷移",
    "summary": "公開設計套件需承諾的 token 和 mixin，逐步把舊樣式移到模組。",
    "minutes": 65,
    "prerequisites": [
      "sass-04"
    ],
    "goals": [
      "用 @forward show 控制公開成員",
      "驗證舊介面、品牌設定和模組遷移"
    ],
    "keywords": [
      "用 @forward show 控制公開成員",
      "驗證舊介面、品牌設定和模組遷移"
    ],
    "demo": "sass-05",
    "starter": "sass-05",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "Dart Sass",
    "exercise": {
      "task": "在 _index.scss 選出公開項目，在 lesson-5.scss 的 Sass 入口以 with 設定強調色。",
      "checks": [
        "pnpm build 產出可用的品牌樣式。",
        "公開的 accent 與 panel 可供下游使用。",
        "舊與新模式的可見色彩及內距相同。"
      ],
      "hints": [
        "用一個公開入口讓下游順利設定預設值。",
        "將可設定 token 加 !default，在首次載入模組時以 with 傳值。"
      ],
      "solution": "在 _index.scss forward 只需要公開的 token 與 mixin。讓 token 定義具 !default，下游用 @use ... with 設定，逐步替換舊來源。",
      "quiz": {
        "question": "需要讓套件入口只公開指定成員，要使用哪一個方式？",
        "options": [
          "@forward … show",
          "延長 selector",
          "為所有變數加 !important"
        ],
        "correct": 0,
        "feedback": "show 限定轉交到下游的公開成員。"
      }
    }
  },
  {
    "id": "sass-06",
    "topic": "sass",
    "slug": "css-output-regression",
    "level": "advanced",
    "title": "Sass 輸出體積、重複規則與回歸",
    "summary": "比較重複宣告和共用選擇器的實際編譯結果，保留畫面一致性。",
    "minutes": 75,
    "prerequisites": [
      "sass-05"
    ],
    "goals": [
      "比較相同選項下的原始 CSS UTF-8 位元組",
      "用多個元件樣本避免只追求小檔案"
    ],
    "keywords": [
      "比較相同選項下的原始 CSS UTF-8 位元組",
      "用多個元件樣本避免只追求小檔案"
    ],
    "demo": "sass-06",
    "starter": "sass-06",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "Dart Sass",
    "exercise": {
      "task": "先編譯 legacy.scss，再重構 lesson-6.scss 的共用宣告。用 compare.mjs 查看大小並核對示範色彩與內距。",
      "checks": [
        "兩份 CSS 用相同 expanded、無來源圖設定比較。",
        "三種狀態的內容與版面維持一致。",
        "能指出合併哪一段宣告，以及何處仍需分開。"
      ],
      "hints": [
        "把完全相同的屬性分組，差異用各自規則。",
        "比較位元組之外，檢查權重與後續覆寫。"
      ],
      "solution": "將相同的 padding、背景及邊框屬性放在群組選擇器，個別狀態仍使用專屬色彩規則。用 pnpm build 和 node compare.mjs 評估。",
      "quiz": {
        "question": "比較重構前後的 CSS 體積，應先固定什麼？",
        "options": [
          "瀏覽器頁籤名稱",
          "編譯器版本、輸出模式和 source map 設定",
          "HTML 的 h1 文案"
        ],
        "correct": 1,
        "feedback": "設定一致時，差值才能對應這次樣式變更。"
      }
    }
  },
  {
    "id": "javascript-05",
    "topic": "javascript",
    "slug": "event-loop-memory-long-tasks",
    "level": "advanced",
    "title": "事件迴圈、記憶體與長任務",
    "summary": "對照同步工作、微任務、計時器與主執行緒阻塞，檢查資源保留。",
    "minutes": 65,
    "prerequisites": [
      "javascript-04"
    ],
    "goals": [
      "辨認同步、Promise 微任務及計時器的執行順序",
      "重現長任務並用錄製檢視資源保留"
    ],
    "keywords": [
      "辨認同步、Promise 微任務及計時器的執行順序",
      "重現長任務並用錄製檢視資源保留"
    ],
    "demo": "javascript-05",
    "starter": "javascript-05",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "exercise": {
      "task": "用 app.js 重現微任務與計時器順序，檢查重設時清理已排程的測量工作。",
      "checks": [
        "順序顯示同步、微任務、計時器。",
        "阻塞測試能記錄至少約 65ms 的同步工作。",
        "快速重設後，舊計時器不應更新新畫面。"
      ],
      "hints": [
        "先執行正處理的 task，再清空微任務。",
        "保存 timeout ID，確認新實驗開始時取消舊的工作。"
      ],
      "solution": "保留計時器 handle 與最新版本。重設呼叫 clearTimeout，微任務若已入列則透過版本檢查略過。",
      "quiz": {
        "question": "同步程式設置 Promise.then 與 setTimeout(0)，在目前工作結束後通常誰先執行？",
        "options": [
          "setTimeout 回呼",
          "Promise 微任務",
          "視按鈕顏色決定"
        ],
        "correct": 1,
        "feedback": "目前工作完成後通常先處理微任務，再進下一個 task。"
      }
    }
  },
  {
    "id": "javascript-06",
    "topic": "javascript",
    "slug": "chunking-and-boundary-tests",
    "level": "advanced",
    "title": "邊界測試與高成本任務拆分",
    "summary": "讓大量清單分段處理，保持結果、取消及邊界資料一致。",
    "minutes": 75,
    "prerequisites": [
      "javascript-05"
    ],
    "goals": [
      "用同一組固定資料比較同步與分段結果",
      "測試空陣列、重複 ID、大小寫和取消"
    ],
    "keywords": [
      "用同一組固定資料比較同步與分段結果",
      "測試空陣列、重複 ID、大小寫和取消"
    ],
    "demo": "javascript-06",
    "starter": "javascript-06",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "exercise": {
      "task": "完成 filter.js 的分段版本，使用 node --test filter.test.mjs 檢查邊界並對照頁面結果。",
      "checks": [
        "同步與分段結果具有同一順序及筆數。",
        "取消時不回傳部分資料。",
        "空資料、重複 ID、大小寫都通過測試。"
      ],
      "hints": [
        "提取兩版共用的 matching predicate。",
        "在區塊間用 task 讓出執行機會，並在每一段開始前檢查 signal。"
      ],
      "solution": "沿來源順序依固定批次檢查條件，以相同 predicate 收集匹配項。批次之間用計時器讓主執行緒取得其他工作機會，取消後拋 AbortError。",
      "quiz": {
        "question": "拆分工作時，哪個操作能讓後續工作有機會在別的 task 執行？",
        "options": [
          "while 不斷迴圈",
          "await Promise.resolve() 重複排微任務",
          "使用計時器或支援的 scheduler API 讓出 task"
        ],
        "correct": 2,
        "feedback": "只排微任務仍可能讓畫面長時間無法繪製。切到新的 task 才讓瀏覽器有其他排程機會。"
      }
    }
  },
  {
    "id": "typescript-05",
    "topic": "typescript",
    "slug": "mapped-conditional-types-boundaries",
    "level": "advanced",
    "title": "映射型別、條件型別與模組邊界",
    "summary": "用 UI 派生模型串起資料契約，將欄位格式與型別在模組邊界核對。",
    "minutes": 65,
    "prerequisites": [
      "typescript-04"
    ],
    "goals": [
      "用映射型別檢查欄位格式化函式",
      "用條件型別推導數字欄位並保留執行期檢查"
    ],
    "keywords": [
      "用映射型別檢查欄位格式化函式",
      "用條件型別推導數字欄位並保留執行期檢查"
    ],
    "demo": "typescript-05",
    "starter": "typescript-05",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "TypeScript 6",
    "exercise": {
      "task": "在 contract.ts 定義 FormatterMap 和 NumericKeys，再補完整金額、筆數及區域的格式化函式。",
      "checks": [
        "每個欄位都有函式，參數型別對應原欄位。",
        "圖表只能選數字欄位，pnpm check 能拒絕文字欄。",
        "切換欄位時正確顯示貨幣、筆數和區域。"
      ],
      "hints": [
        "想想 T[K] 可否取回每個鍵對應的值。",
        "使用映射型別產生 key → formatter 並以條件型別留下數字鍵。"
      ],
      "solution": "FormatterMap 將每個 K 對應到 (value:T[K])=>string。NumericKeys 將非數字欄位映射為 never，再取聯集。",
      "quiz": {
        "question": "FormatterMap 要讓各函式收到自己的欄位型別，參數應使用什麼？",
        "options": [
          "T[K]",
          "any",
          "keyof T"
        ],
        "correct": 0,
        "feedback": "T[K] 是索引存取型別，可取得指定 K 的資料型別。"
      }
    }
  },
  {
    "id": "typescript-06",
    "topic": "typescript",
    "slug": "type-regression-incremental-migration",
    "level": "advanced",
    "title": "型別回歸測試與增量遷移",
    "summary": "以 adapter 支援兩種輸入契約，先鎖定型別再逐步移除舊格式。",
    "minutes": 75,
    "prerequisites": [
      "typescript-05"
    ],
    "goals": [
      "以 adapter 正規化已知版本的外部資料",
      "用 @ts-expect-error 鎖定必須拒絕的呼叫"
    ],
    "keywords": [
      "以 adapter 正規化已知版本的外部資料",
      "用 @ts-expect-error 鎖定必須拒絕的呼叫"
    ],
    "demo": "typescript-06",
    "starter": "typescript-06",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "TypeScript 6",
    "exercise": {
      "task": "用 adapter.ts 收斂新舊資料，並新增一條型別負向測試。再用示範核對新、舊、破損三種 payload。",
      "checks": [
        "兩種版本適配成同一個 ReportRow。",
        "破損格式顯示可讀錯誤。",
        "改鬆匯出的 API 後，原負向測試會報未使用指示。"
      ],
      "hints": [
        "先在舊服務出口加一個新介面，保留既有呼叫。",
        "在獨立測試檔把 @ts-expect-error 留在確實應錯的那一行。"
      ],
      "solution": "驗證新舊格式，再把數字與 ID 正規化成 ReportRow。以 tsc --noEmit 驗證正向及負向契約，不讓負向檔案進入瀏覽器執行。",
      "quiz": {
        "question": "要讓「原本應該報錯的呼叫變成合法」使測試失敗，可使用什麼？",
        "options": [
          "@ts-ignore",
          "@ts-expect-error",
          "在介面上加可選欄位"
        ],
        "correct": 1,
        "feedback": "當下一行沒有錯誤時，TypeScript 會回報未使用的 @ts-expect-error。"
      }
    }
  },
  {
    "id": "vue-05",
    "topic": "vue",
    "slug": "render-cost-component-boundaries",
    "level": "advanced",
    "title": "Vue 渲染成本、元件邊界與更新追蹤",
    "summary": "用真實更新計數找出變動的 prop，將提示狀態和資料元件分離。",
    "minutes": 65,
    "prerequisites": [
      "vue-04"
    ],
    "goals": [
      "以 DevTools 與開發模式追蹤響應式更新",
      "以穩定 prop 減少與資料無關的子元件更新"
    ],
    "keywords": [
      "以 DevTools 與開發模式追蹤響應式更新",
      "以穩定 prop 減少與資料無關的子元件更新"
    ],
    "demo": "vue-05",
    "starter": "vue-05",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "Vue 3",
    "exercise": {
      "task": "在 Lesson.vue 將每次 render 建立的物件改為穩定的資料引用，再按三次更新提示比較子元件計數。",
      "checks": [
        "兩版的 KPI 數值相同。",
        "原版更新提示時子元件也更新，穩定版不會。",
        "真的改變資料時，穩定版仍會正確更新。"
      ],
      "hints": [
        "從子元件收到的 props 中找在每次畫面更新時重新配置的值。",
        "讓資料物件保持同一引用，只有在資料變動時替換。"
      ],
      "solution": "將 KPI 資料獨立在 ref，經由 computed 或直接以穩定的 prop 傳入。開發模式用 onRenderTriggered 協助查找，發佈範例以 onUpdated 計數。",
      "quiz": {
        "question": "哪個行為會讓只關注資料的子元件收到看似改變的 prop？",
        "options": [
          "父元件為相同值重新建立物件",
          "保留同一資料引用",
          "把標題移到相鄰的區域"
        ],
        "correct": 0,
        "feedback": "新物件的引用不同，即使內容相同也可能觸發更新。"
      }
    }
  },
  {
    "id": "vue-06",
    "topic": "vue",
    "slug": "design-system-refactor-integration",
    "level": "advanced",
    "title": "Vue 設計系統重構與整合驗收",
    "summary": "用一致的元件契約統一兩處操作，驗證鍵盤、忙碌狀態及事件。",
    "minutes": 75,
    "prerequisites": [
      "vue-05",
      "css-05"
    ],
    "goals": [
      "把樣式變體和 native button 行為封裝",
      "以瀏覽器回歸測試核對不同使用場景"
    ],
    "keywords": [
      "把樣式變體和 native button 行為封裝",
      "以瀏覽器回歸測試核對不同使用場景"
    ],
    "demo": "vue-06",
    "starter": "vue-06",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "Vue 3",
    "exercise": {
      "task": "將兩處報表操作改用 ReportAction.vue，保留忙碌、事件和可及名稱。下載專案附瀏覽器測試。",
      "checks": [
        "兩顆按鈕都能以鍵盤啟動。",
        "忙碌時停止重複提交，到完成後恢復。",
        "保留不同事件及文字，pnpm test 通過。"
      ],
      "hints": [
        "找兩個頁面共有的行為，將文案留在使用端。",
        "組件本體用 native button 的 disabled 和 type。"
      ],
      "solution": "以 variant 控制外觀，busy 控制 disabled，將 native 啟動事件轉成明確的 action。父層處理操作本身。",
      "quiz": {
        "question": "忙碌期間要防止原生按鈕重複啟動，首先應綁定哪個屬性？",
        "options": [
          "disabled",
          "只加灰色 CSS",
          "tabindex=99"
        ],
        "correct": 0,
        "feedback": "disabled 在鍵盤與指標上都阻止原生按鈕再觸發。"
      }
    }
  },
  {
    "id": "react-05",
    "topic": "react",
    "slug": "render-tracing-large-lists",
    "level": "advanced",
    "title": "React 渲染追蹤與大型列表",
    "summary": "在固定頁面範圍下比較渲染所有列與只渲染目前範圍。",
    "minutes": 65,
    "prerequisites": [
      "react-04",
      "javascript-06"
    ],
    "goals": [
      "區分渲染時間、提交次數與 DOM 列數",
      "測試切換範圍及穩定 key 的結果一致"
    ],
    "keywords": [
      "區分渲染時間、提交次數與 DOM 列數",
      "測試切換範圍及穩定 key 的結果一致"
    ],
    "demo": "react-05",
    "starter": "react-05",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "React 19",
    "exercise": {
      "task": "完成 Lesson.jsx 的這頁資料切片，用第一頁與下一頁比較兩版的顯示及 DOM 數。",
      "checks": [
        "兩版可見範圍和 id 順序相同。",
        "最佳化模式只建立目前範圍 40 列。",
        "切換頁碼後，範圍、按鈕與可見資料皆正確。"
      ],
      "hints": [
        "用 page * pageSize 計算起點。",
        "把完整筆數留在導覽，對目前範圍做 slice。"
      ],
      "solution": "以資料 id 做 key，將目前區間的陣列傳給列表。需要捲動連續體驗時，再考量虛擬列表的高度和鍵盤行為。",
      "quiz": {
        "question": "哪一個數字最能直接核對是否只掛載目前範圍？",
        "options": [
          "檔名長度",
          "實際 DOM row 數量",
          "資料集總數"
        ],
        "correct": 1,
        "feedback": "總資料數可維持完整，實際掛載列數能顯示可見範圍策略是否生效。"
      }
    }
  },
  {
    "id": "react-06",
    "topic": "react",
    "slug": "data-boundaries-error-ui-architecture",
    "level": "advanced",
    "title": "React 資料邊界、錯誤與 UI 架構",
    "summary": "分開處理外部資料失敗與渲染例外，讓局部視圖可恢復。",
    "minutes": 75,
    "prerequisites": [
      "react-05",
      "typescript-06"
    ],
    "goals": [
      "驗證 unknown 的資料後再交給 UI",
      "以 Error Boundary 限制渲染例外並測試恢復"
    ],
    "keywords": [
      "驗證 unknown 的資料後再交給 UI",
      "以 Error Boundary 限制渲染例外並測試恢復"
    ],
    "demo": "react-06",
    "starter": "react-06",
    "starterFormat": "zip",
    "verifiedOn": "2026-11-30",
    "tools": "React 19",
    "exercise": {
      "task": "補上 report.js 的資料驗證和 Lesson.jsx 的局部 Error Boundary，驗證正常、無效資料及渲染失敗三條路徑。",
      "checks": [
        "無效資料顯示資料錯誤，仍可換成正常來源。",
        "渲染錯誤只影響報表區，頁面控制保留。",
        "恢復操作可重建報表，pnpm test 通過。"
      ],
      "hints": [
        "預期的資料失敗回傳可辨識狀態。",
        "將 boundary 放在獨立報表區，切換來源時以 key 或 reset 回到可用狀態。"
      ],
      "solution": "資料模組先驗證欄位。將可恢復渲染例外交給邊界。恢復時建立乾淨子樹，維持上層控制及可及提示。",
      "quiz": {
        "question": "哪一種錯誤最適合 React Error Boundary 在子樹內處理？",
        "options": [
          "正常的空資料",
          "子元件渲染時拋出例外",
          "網路 Promise 拒絕時尚未出現在渲染內的錯誤"
        ],
        "correct": 1,
        "feedback": "Error Boundary 處理後代渲染例外。預期的請求與資料錯誤應在資料流中處理。"
      }
    }
  }
]
