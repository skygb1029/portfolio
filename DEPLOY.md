# 部署與 CI/CD 指南

## 正式網址

正式 Vercel 網址為 [jrjim-portfolio.vercel.app](https://jrjim-portfolio.vercel.app/)，由 `jr-jim-projects` 管理。

綁定自訂網域後，請同步更新：

- `index.html`（canonical、og:url、JSON-LD）
- `public/sitemap.xml`
- `public/robots.txt`
- `src/config/site.ts` 的 `siteUrl`

---

## 第一次上線

### 1. Git 初始化（若尚未執行）

```bash
git init
git add .
git commit -m "Initial portfolio website"
```

### 2. 建立 GitHub Repository

1. 前往 https://github.com/new
2. Repository name：`portfolio`
3. 選擇 **Public**
4. 不要勾選 README（本地已有專案）

```bash
git remote add origin https://github.com/skygb1029/portfolio.git
git branch -M main
git push -u origin main
```

### 3. Vercel 部署

1. 登入 https://vercel.com（使用 GitHub 帳號）
2. **Add New Project** → Import `skygb1029/portfolio`
3. 設定（通常會自動偵測）：
   - Framework: **Vite**
   - Install Command: `pnpm install`
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
   - Node.js Version: **22**

專案已包含 `vercel.json`，Vercel 會自動套用上述設定。

### 4. 自訂網域（選用）

Vercel → Project → **Settings** → **Domains**

可綁定例如：`xzhijun.com`、`skygb.dev`、`xzhijun.dev`

---

## CI/CD 流程

| 觸發 | 行為 |
|------|------|
| Push / PR 到 `main` | GitHub Actions 執行 `pnpm install` + `pnpm build` |
| Push 到 `main`（已連結 Vercel） | Vercel 自動建置並部署 |

### 日常更新

```bash
git add .
git commit -m "update"
git push
```

---

## V3 環境變數

複製 `.env.example` 為 `.env`（本機）或在 Vercel 設定：

- `VITE_GA_MEASUREMENT_ID` — Google Analytics 4
- `VITE_CLARITY_PROJECT_ID` — Microsoft Clarity
- `VITE_WAITLIST_FORM_ACTION` — Google Form `formResponse` URL
- `VITE_WAITLIST_ENTRY_NAME` / `EMAIL` / `PRODUCT` — 表單 entry ID

## 前端教學學習統計

- 正式環境使用 `SUPABASE_URL` 和 `SUPABASE_SECRET_KEY`，也相容既有的 `SUPABASE_SERVICE_ROLE_KEY`。先執行 [資料庫結構](supabase/schema.sql)，資料表只供伺服器角色讀寫。學習事件使用 `analytics_events` 的 `learning:v1:` 前綴。金鑰只存於伺服器。
- Vercel 的 Supabase 整合只連接 `portfolio` 的 Production 環境。新增或更新整合環境變數後，透過 `main` 觸發新部署，讓正式函式載入設定。
- 若使用 Vercel 的 Storage → Query 執行遷移，請把 SQL 中的 `begin;` 與 `commit;` 交易包裝改為單一 `do $$ begin … end; $$;` 區塊。執行後核對三張表都已啟用資料列層級安全性，並將查詢編輯器切回唯讀。
- `/admin/learning-analytics` 的讀取權限由 Portfolio GA4 資源的唯讀授權驗證。也可設定僅供伺服器讀取的 `LEARNING_ANALYTICS_ADMIN_SECRET` 提供管理者登入；不要加上 `VITE_` 前綴。
- 報表以近 7、28 或 90 天的課程開啟次數為分母，統計同次閱覽中的測驗答對率。範例啟動失敗率以實際載入頁內範例的閱覽次數為分母；同一閱覽重試仍只計一次失敗。報表發佈後開始累積資料。

---

## 驗證清單

- [ ] GitHub Actions `Portfolio CI` 顯示綠色
- [ ] Vercel Deployment 成功
- [ ] 網站 HTTPS 可開啟
- [ ] 修改內容 push 後網站自動更新
