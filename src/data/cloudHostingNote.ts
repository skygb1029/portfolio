import type { BlogPost } from './blog.ts'

export const fx = 33.04
export const referenceBill = 15.25
export const referenceMemory = 15.04
export const cutoverTarget = 4.75
export const schedulerSample = 2.52
export const monthDays = 31
export const schedulerJobs = 5
export const jobSeconds = schedulerJobs * 5 * 60 * monthDays
export const extraSchedulerCost = (jobs: number, freeSlots: number) =>
  Math.max(0, jobs - freeSlots) * 0.10
export const toTwd = (usd: number) => usd * fx
const twd = (usd: number) => 'NT$' + toTwd(usd).toFixed(2)
const usd = (amount: number) => 'US$' + amount.toFixed(2)
const relative = (amount: number) => (100 * amount / referenceBill).toFixed(1) + '%'
export const cloudSqlSample = 0.0105 * 730
export const neonPaidSample = 50 * 0.106 + 0.35
const costRow = (name: string, amount: number, note: string) =>
  [name, usd(amount), twd(amount), relative(amount), note]

export const cloudHostingNote: BlogPost = {
  id: 'cloud-hosting-postgres-cost',
  title: 'PostgreSQL 要放哪？從 LINE 股票秘書比較 Railway、GCP 與免費方案',
  category: '架構與成本',
  excerpt: '拆開資料庫、API、排程與檔案儲存，逐一比較七個工具。附台幣換算、月費比例、架構圖與切換前的驗收清單。',
  related: { to: '/product/stock-secretary', label: '股票秘書作品' },
  relatedNotes: ['stock-ai'],
  sections: [
    {
      heading: '先選你需要的能力，再選託管平台',
      body: 'PostgreSQL 是關聯式資料庫，GCP 是雲端平台，Cloud SQL 才是 GCP 上代管 PostgreSQL 的服務。把 PostgreSQL 從 Railway 搬到 Cloud SQL 或 Neon，原則上是更換託管方式；從 PostgreSQL 搬到 D1，才是連資料庫引擎也換掉。',
      diagram: { caption: '圖 1｜同一個 LINE 產品，其實有四種不同工作', steps: [
        '前台：Vercel 頁面顯示晨報及資料狀態', '即時入口：LINE → Webhook → 快速確認收到',
        '背景排程：準備行情 → 驗證 → 保存 → 依訂閱推播', '持久資料：PostgreSQL 保存訂閱、結果與紀錄；大檔另存'
      ] },
      paragraphs: [
        '用一個股票秘書情境看：自選清單要能按使用者查；收盤驗證要按交易日和標的查；同一份晨報不該因為重試就發兩次。表格、唯一約束和交易可以幫忙維護這些規則，但資料庫的唯一鍵不能單獨保證外部推播只送一次。',
        'PDF、匯出報表、圖片與備份檔可以放 Drive 或物件儲存；應用中的查詢、交易與權限狀態依然交給資料庫。純前端也不該拿資料庫管理金鑰直接連線。'
      ]
    },
    {
      heading: '把帳單拆開：錢花在哪，不等於哪個資料庫最貴',
      body: '以一筆小型多服務負載作匿名參考：整期 US$15.25，其中記憶體 US$15.04，約占 98.6%。這是整個工作區的歷史比例，不是 PostgreSQL 的單項費用，也不是這個月的最新用量。',
      chart: { caption: '圖 2｜歷史帳單的資源費構成', unit: 'USD', max: 15.25, bars: [
        { label: '記憶體（98.6%）', value: referenceMemory, kind: 'observed' },
        { label: '其餘與四捨五入差（1.4%）', value: 0.21, kind: 'observed' }
      ] },
      paragraphs: [
        '成本分成四層：平台最低費、運算與儲存、跨平台流量、AI 模型與 LINE 主動推播。即使模型沒有被呼叫，開著的 API、資料庫和背景程序仍可能用記憶體；搬掉主機也不會歸零模型與推播費。',
        '以 Railway 公開的等比例月費示意：若常駐進程平均握著 0.25 GB，一整月單記憶體約 US$2.50；改成每天共執行 25 分鐘，假設執行時用量相同，這一項約 US$0.04，未加 CPU、啟動與重試。這是原理解釋，不是節費驗收。'
      ]
    },
    {
      heading: 'Railway：同平台維運，分開即時入口和批次工作',
      body: '適合已有 Node.js、PostgreSQL 和多服務部署、短期想控制上線風險的專案。API 用內網連資料庫，批次工作改成單次啟動後退出，避免每個工作都為了等時間而常駐。',
      diagram: { caption: 'Railway 的部署方式', steps: ['LINE Webhook → 常駐 API', 'Railway Cron → 單次 Node.js 任務 → 結束程序', '兩者以私有連線讀寫同一 PostgreSQL'] },
      paragraphs: [
        '優點：不用同時搬資料、重設外部入口或拆開原先的同平台監控。Hobby US$5/月含 US$5 資源用量；若當期資源量為 US$4.75，一般仍付 US$5，不是 US$9.75，也不是 US$4.75。',
        '缺點：在此方案上不能把月實付降到 US$5 以下；Free 的服務和資源限制不同，不能直接拿它承接多專案配置。Cron 若前一回沒結束，下一回可能被跳過。要有超時、結束資料庫連線、漏跑告警和交易日補跑規則。',
        '實作順序：先把每個批次包成可單次執行的入口，用測試資料跑；再以相同期間比對計費的記憶體與 CPU；最後確認即時服務不因停用常駐排程而受影響。'
      ]
    },
    {
      heading: 'Google Cloud Run：用容器跑 API 或單次 Job',
      body: '適合想維持 Node.js 容器、不想自己照顧常駐主機的專案。Cloud Run Service 接 HTTP；Cloud Run Jobs 則執行到完成就退出。兩者用途與納入免費額度的方式不同。',
      diagram: { caption: 'Google Cloud 的容器與排程如何搭配', steps: ['Cloud Scheduler 發出排程觸發', 'Cloud Run Job 取得資料、驗證並寫入', '持久狀態寫資料庫；不靠容器的臨時檔案'] },
      paragraphs: [
        '優點：可以循序只搬批次，原本 Express API、LINE 入口和資料庫先不動；日後需要才搬 API。可依設定限制執行時間和並行數，部署與服務身分可分開管理。',
        '缺點：零個熱實例可能冷啟動，外接資料庫也可能先喚醒。Webhook 要按 LINE 的 2 秒回應要求設計，先確認事件可可靠接手，再把耗時工作移出回應路徑。一般還要納入容器映像、日誌及網路資料傳輸；最低實例與長時間工作不應當作零成本。',
        '估算：5 次/日 × 5 分鐘 × 31 日 = ' + jobSeconds.toLocaleString('en-US') + ' 容器秒。若用 1 vCPU／0.5 GiB，為 46,500 vCPU 秒、23,250 GiB 秒。在可用的 Cloud Run Jobs 免費用量內才有機會不付這筆運算費，實際還受啟動、重試、區域的折抵方式與同帳戶其他工作影響。Job 每個執行個體至少計 1 分鐘。',
        'Cloud Scheduler 是獨立產品：每個帳單帳戶有 3 個免費工作，額外每個約 US$0.10／31 日。5 個工作若全有 3 個免費名額是 US$0.20；若免費額已被用完就是 US$0.50。一天執行 5 次不等於一定要建 5 個工作；不同時點、觸發權限與監控需求才決定怎麼拆。'
      ]
    },
    {
      heading: 'Google Cloud SQL：保留 PostgreSQL，交給 Google 代管',
      body: '適合已有 GCP 部署、希望備份維護和權限集中，且願意承擔常態資料庫費用的產品。把 API 與資料庫放在相容區域，設定服務身分、資料庫最小權限與連線池，再用備份或遷移工具搬資料。',
      diagram: { caption: 'Cloud SQL 的資料路徑', steps: ['Cloud Run API／Job', '受控的 Cloud SQL 連線', 'PostgreSQL 資料＋依設定維護與備份'] },
      paragraphs: [
        '優點：保留 PostgreSQL 的資料模型與大部分應用查詢；Google 提供代管、備份和高可用等不同選項，適合從 GCP 生態統一治理。',
        '缺點：資料庫主機不是跟著 Cloud Run 一起變成免費。官網列示共享核心 $0.0105／小時的示例，730 小時約 US$7.67，還沒算磁碟、備份和區域差；該共享核心類型沒有 Cloud SQL SLA。這不是台灣區報價，也不是任何區域都可用的最低保證。',
        '使用前確認 PostgreSQL 版本、擴充、連線數和還原演練；預算要用期望區域、執行個體類型、儲存量和備援設定重算。'
      ]
    },
    {
      heading: 'Neon：把輕量 PostgreSQL 喚醒成本換成按用量付費',
      body: '適合低流量、間歇查詢，且想保留 PostgreSQL 的作品或單一產品。API 和排程可以在 Cloud Run 或其他主機，Neon 負責資料。',
      diagram: { caption: 'Neon 的典型使用方式', steps: ['應用以 TLS 及池化連線連入', '閒置時暫停運算資源，資料仍保留', '下一筆請求喚醒；要量測回應與額度'] },
      paragraphs: [
        '優點：12/9 查詢時的 Free 每專案含 100 CU 小時、1 GB PostgreSQL 資料與 5 GB 傳輸；閒置運算可縮到零，適合低使用率的資料層，不用先改寫成另一種 SQL 引擎。',
        '缺點：Free 用盡運算或傳輸額度會暫停運算至下期；超過儲存額度會限制增加資料。長連線、頻繁探活和高流量都可能吃掉免費空間。正式切換前需試連線池、備份、跨平台延遲和額度警報。',
        '付費例：Launch 運算 US$0.106／CU 小時、儲存 US$0.35／GB 月；若付費用量是 50 CU 小時與 1 GB 月，兩項為 US$5.65，流量等另算。不要拿「先扣免費的 100 小時」當成付費計算公式。'
      ]
    },
    {
      heading: 'Supabase：需要登入、檔案、即時功能時才更有價值',
      body: 'Supabase 也提供 PostgreSQL，並整合登入、物件儲存與即時更新。如果要做有登入的作品和資料權限，這些工具能省掉一些自建時間；只為了存幾張表，則不一定需要整套。',
      diagram: { caption: 'Supabase 的應用邊界', steps: ['瀏覽器用 Auth 登入、依資料列權限讀寫', '後端執行管理任務，不把管理金鑰放前端', '檔案走 Storage，結構化資料走 PostgreSQL'] },
      paragraphs: [
        '優點：開發登入和權限原型方便；依需求可只用 PostgreSQL，也可逐步接 Auth 或 Storage。若提供用戶直連資料 API，仍要逐角色測資料列權限，不是套了登入就自動安全。',
        '缺點：Free 官網目前列 500 MB 資料庫空間，低活躍約一週可能暫停；Pro US$25/月起，額外運算、專案與超額資源視規格另計。電話客服、交易日排程或正式多人遊戲不能把閒置後仍可用視為免費方案保證。',
        '使用方式：把測試與正式分開，用測試帳號驗證同角色和跨使用者隔離；要搬既有資料時先對照擴充、資料列權限、登入綁定與備份還原，不可直接以正式資料做演練。'
      ]
    },
    {
      heading: 'Cloudflare Workers＋D1：輕量新功能可用，不是 PostgreSQL 原樣遷移',
      body: 'Workers 適合小型 API、驗簽入口或靜態站旁的函式；D1 用 SQLite 語意。若是既有 PostgreSQL＋Prisma 專案，不要把 D1 當成換一條連線字串就能部署。',
      diagram: { caption: 'Workers 與 D1 的最小搭配', steps: ['靜態網站 → Workers 短請求', 'Workers 以綁定存取 D1', '報表等重工作另用容器或批次流程'] },
      paragraphs: [
        '優點：不需要常駐 Node 主機做很小的工作。Workers Free 每日 10 萬次請求；D1 Free 目前為每日 500 萬列讀取、10 萬列寫入、合計 5 GB 儲存，適合有索引的輕量資料。',
        '缺點：Workers 免費方案每次執行 CPU 限制 10 毫秒，免費 Cron 也不是把現有的多段 Node 報告原樣搬過去的地方；D1 額度按列掃描/寫入而非單純 API 次數。Workers Paid 至少 US$5/月。',
        '使用方式：先挑無副作用的入口或新建輕量資料，確認 SQLite 語意、索引、併發、資料匯出及配額；不要為了一張試算表的 $0 一次重寫整個使用者資料層。'
      ]
    },
    {
      heading: 'Drive、物件儲存和本機都能放資料，用法不一樣',
      body: 'Drive 適合原稿、圖片與人要操作的共享資料夾；物件儲存適合網站需上傳、下載、控權或保存備份的檔案。它們都不應直接當成需要交易與關聯查詢的主資料庫。',
      diagram: { caption: '劇本或報表的檔案與應用資料', steps: ['Drive／物件儲存：原稿、素材、備份', '資料庫：版本、索引、存取權、結構化結果', '使用前驗檔與固定版本；使用中不依賴原稿連結'] },
      paragraphs: [
        '例如多人開團可在建立房間前載入有權限的素材、驗證並固定版本，再讓跑團讀該版本。玩家端只拿已公開的資訊。這既保留原始檔的便利，也不把網路斷線變成跑到一半才發現。',
        '本機 PostgreSQL 或 SQLite 適合開發和可重複的隔離測試；家用電腦不上線時，Webhook 和排程就無法提供同樣的服務。自管 VPS 可以把 API 與 PostgreSQL 放一起，但升級、TLS、還原、監控、備份與故障得自己處理，本篇不把它當作零成本等價方案。'
      ]
    },
    {
      heading: '月費、台幣與比例：哪些能直接比較？',
      body: '統一使用 2026/12/08 臺銀美元即期賣出收盤 NT$33.04／US$1 作換算，不是刷卡實扣價，也未包含銀行手續費或稅。比例以歷史多服務帳單 US$15.25 為 100%；不同範圍的方案分別標示，避免把一項資料庫或單一作品的費用當成整站帳單。',
      chart: { caption: '圖 3｜已觀測多服務帳單 vs 保留 Railway 的最低費（不是同量實測）', unit: 'USD', max: referenceBill, bars: [
        { label: '歷史多服務帳單', value: referenceBill, kind: 'observed' },
        { label: 'Railway Hobby 月費下限', value: 5, kind: 'plan' }
      ] },
      table: { caption: '月費快速換算；每列的範圍與條件不同', columns: ['項目', '美元／月', '約台幣／月', '相對歷史帳單', '數字性質'], rows: [
        costRow('歷史多服務帳單', referenceBill, '實際歷史參考，不是最新帳單'),
        costRow('Railway Hobby 下限', 5, '工作區固定下限，含用量額度'),
        costRow('Railway 驗收線', cutoverTarget, '資源用量目標，不是實付'),
        costRow('原股票排程', schedulerSample, '歷史子項，不是保證可省金額'),
        costRow('GCP 排程：5 個工作，3 個可免費', extraSchedulerCost(5, 3), '只算 Cloud Scheduler'),
        costRow('GCP 排程：5 個工作，無免費名額', extraSchedulerCost(5, 0), '只算 Cloud Scheduler'),
        costRow('Cloud SQL 共享核心示例', cloudSqlSample, '只算資料庫運算，不含磁碟'),
        costRow('Neon Launch 示例', neonPaidSample, '50 CU 小時＋1 GB 月，非最低費'),
        costRow('Supabase Pro', 25, '基本方案起價'),
        costRow('Workers Paid', 5, '帳戶月費下限，不含外部系統')
      ] },
      afterTable: [
        '若整個工作區從 US$15.25 降到 US$5，差 US$10.25，約 ' + twd(10.25) + '，相當於減少 67.2%；這是達標時的差額，不是已經省下來的錢。',
        'US$4.75 的資源驗收線約 ' + twd(cutoverTarget) + '，折成 31 日約 US$0.153／日；但 Hobby 帳單底線仍是 ' + twd(5) + '。如果額外開 5 個 GCP 排程並保留 Railway，單是平台下限加排程即約 US$5.20–5.50（' + twd(5.2) + '–' + twd(5.5) + '），還沒算外部流量或映像費，並非一定更省。'
      ]
    },
    {
      heading: '怎麼搭配：先改排程，真的要低於 $5 才重拆託管',
      body: '我的第一步是保留 Railway 的 LINE API 與 PostgreSQL，只把常駐批次改成單次作業。要驗的是能不能用更少資源完成同樣的任務，不是只看主機有沒有省電。',
      table: { caption: '搭配路線與停止條件', columns: ['目的', '建議搭配', '先證明什麼'], rows: [
        ['現有服務正常，總額接近 US$5', 'Railway API＋PostgreSQL＋Cron', '至少一個含交易日與週末的代表週；按相同窗口對照；核下一期帳單'],
        ['只替換背景排程', 'API 和 DB 留 Railway；Cloud Run Jobs 作備案', '算跨平台流量及排程費；只搬有明確節省的工作'],
        ['單一低流量產品盡量接近免費', 'Cloud Run＋Neon；先用隔離環境', '量冷啟動、資料大小、連線池、用量上限及備援'],
        ['全工作區實付低於 US$5', '盤點剩餘服務並逐個遷出或重組', '移除 Railway 固定底費後仍要算 AI、LINE、備份與流量；未驗收不切換'],
        ['正式服務需要更高可靠性', '按 SLA、還原要求決定付費資料層', '預算允許備援、恢復和告警，不只選最便宜方案']
      ] }
    },
    {
      heading: '從驗收到可回退：不要拿推播當測試煙火',
      body: '先在獨立環境用合成帳號、固定交易日和假推播端試跑，不改正式收件人。逐項保留結果、日期、量測窗口和回退條件，功能與成本一起驗收。',
      table: { caption: '最少要過的六道關卡', columns: ['測試', '可接受結果'], rows: [
        ['LINE 閒置後首次來訊', '首個 webhook 在規範時限確認，後續回覆完成；不能只看健康頁'],
        ['正式收盤資料', '舊日期、同日暫定資料、錯標的或 NAV 都不能替代正式成交收盤'],
        ['重試與重啟', '同一期同一收件人不重複；外部結果不明先對帳，不產生一筆新的發送'],
        ['停推播與跨產品隔離', '已退出與其他產品的對象不發送；排程重啟與回退也不能恢復停推設定'],
        ['資料遷移與復原', '備份能在隔離環境還原、重要查詢結果一致，失敗能回到原版本而不重送'],
        ['費用門檻', '相同天數比較全工作區用量，保留週末與交易日；另列新平台費、用量上限與下一期帳單']
      ] },
      afterTable: ['本文的價格與比例是評估紀錄。方案會變動；上線前以官方定價、你的帳戶剩餘額度和當期帳單為準。']
    }
  ],
  sources: [
    { label: '臺灣銀行｜歷史美元即期牌告匯率', url: 'https://rate.bot.com.tw/xrt/quote/ltm/USD/spot/' },
    { label: 'Railway｜定價與用量', url: 'https://docs.railway.com/pricing/plans' },
    { label: 'Railway｜帳單與最低月費', url: 'https://docs.railway.com/pricing/understanding-your-bill' },
    { label: 'Railway｜Cron Jobs', url: 'https://docs.railway.com/cron-jobs' },
    { label: 'Google Cloud｜Cloud Run 定價', url: 'https://cloud.google.com/run/pricing' },
    { label: 'Google Cloud｜Cloud Scheduler 定價', url: 'https://cloud.google.com/scheduler/pricing' },
    { label: 'Google Cloud｜Cloud SQL 定價', url: 'https://cloud.google.com/sql/pricing' },
    { label: 'Neon｜方案與免費額度', url: 'https://neon.com/pricing' },
    { label: 'Supabase｜定價', url: 'https://supabase.com/pricing' },
    { label: 'Supabase｜免費專案暫停', url: 'https://supabase.com/docs/guides/platform/free-project-pausing' },
    { label: 'Cloudflare｜Workers 定價與限制', url: 'https://developers.cloudflare.com/workers/platform/pricing/' },
    { label: 'Cloudflare｜Workers 限制', url: 'https://developers.cloudflare.com/workers/platform/limits/' },
    { label: 'Cloudflare｜D1 定價與額度', url: 'https://developers.cloudflare.com/d1/platform/pricing/' },
    { label: 'LINE｜Webhook 逾時與錯誤', url: 'https://developers.line.biz/en/docs/messaging-api/check-webhook-error-statistics/' },
    { label: 'LINE｜推播計費方式', url: 'https://developers.line.biz/en/docs/messaging-api/pricing/' },
    { label: 'LINE｜重試與識別鍵', url: 'https://developers.line.biz/en/docs/messaging-api/retrying-api-request/' }
  ]
}
