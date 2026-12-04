# 分析師備考站 — 系統架構

更新：2026-12-02

本專案是**純靜態單頁網站**。`site/index.html` 只提供固定外殼，所有頁面由 `site/assets/app.js` 依 hash route 渲染到 `#main`。內容以 `window.*` 全域物件在瀏覽器載入，沒有後端、資料庫或執行時 API 請求；效能分包檔由 Node 建置腳本事先產生，瀏覽器端不需要建置。

## 1. 系統概覽

```mermaid
flowchart TB
  subgraph Browser["瀏覽器（file:// 或靜態伺服器）"]
    direction TB
    Shell["index.html<br/>固定外殼、導覽、搜尋對話框"]
    subgraph Data["全域資料層（window.*）"]
      direction TB
      Macro["content-macro.js<br/>content-macro-2.js<br/>content-macro-3.js<br/>MACRO_SUBJECT"]
      Evolution["content-macro-evolution.js<br/>MACRO_EVOLUTION"]
      Investment["content-investment.js<br/>INVESTMENT_SUBJECT<br/>INVESTMENT_RATIO_FORMULAS<br/>INVESTMENT_OPTION_PRIORITIES"]
      Accounting["content-accounting.js<br/>content-accounting-2.js<br/>ACCOUNTING_SUBJECT"]
      Law["content-law.js<br/>LAW_SUBJECT"]
      LawArticles["content-law-articles.js<br/>LAW_ARTICLES"]
      Formula["content-formula-tex.js<br/>FORMULA_TEX"]
      Aggregate["content.js<br/>EXAM_CONTENT<br/>EXAM_SOURCES"]
      MacroDiagrams["diagrams-macro*.js<br/>MACRO_DIAGRAMS"]
      Nobel["content-nobel.js<br/>NOBEL_DATA"]
      NobelDiagrams["diagrams-nobel.js<br/>NOBEL_DIAGRAMS"]
    end
    App["app.js<br/>Hash Router · View Renderers<br/>Search · Progress · Theme · Deep Links"]
    Katex["assets/katex/<br/>離線 KaTeX"]
    Styles["assets/styles.css<br/>響應式、明暗主題、列印"]
    Views["#main 渲染結果<br/>首頁／科目／章節／模型總覽／諾貝爾／來源"]
    Store[("localStorage<br/>analyst-prep-progress-v2<br/>analyst-theme")]
    ReviewStore[("IndexedDB<br/>analyst-review-db")]
  end

  Sources["documents/*.md<br/>來源目錄與章節界線"]
  Official["官方網站與 API<br/>全國法規資料庫 · 諾貝爾 API · IFRS 等"]
  Validate["scripts/validate-content.js<br/>Node vm 載入內容並檢查"]
  Verify["scripts/verify-nobel-api.js<br/>線上比對年份與得主"]

  Sources --> Macro
  Sources --> Investment
  Sources --> Accounting
  Sources --> Law
  Official -.->|核對| Law
  Official -.->|核對| Nobel

  Macro --> Aggregate
  Investment --> Aggregate
  Accounting --> Aggregate
  Law --> Aggregate
  Aggregate --> App
  Evolution --> App
  LawArticles --> App
  Formula --> App
  MacroDiagrams --> App
  Nobel --> App
  NobelDiagrams --> App

  Evolution -.->|錨點存在檢查| MacroDiagrams
  Evolution -.->|年份存在檢查| Nobel

  Shell -->|提供掛載點| App
  Shell --> Styles
  Shell --> Katex
  App -->|innerHTML| Views
  Styles --> Views
  Katex --> App
  App <--> Store
  App <--> ReviewStore

  Validate -.->|開發時讀取| Aggregate
  Validate -.->|讀取模型圖| MacroDiagrams
  Validate -.->|讀取公式| Formula
  Validate -.->|比對目錄| Sources
  Verify -.->|讀取| Nobel
  Verify -.->|HTTPS| Official

  classDef client fill:#e8f4f2,stroke:#0f5c5c,color:#123;
  classDef data fill:#f7f1e3,stroke:#a67c00,color:#332;
  classDef source fill:#f4f4f4,stroke:#777,color:#222;
  classDef tooling fill:#f0eef8,stroke:#5b4b8a,color:#221;
  class Shell,App,Views,Store,ReviewStore client;
  class Macro,Evolution,Investment,Accounting,Law,LawArticles,Formula,Aggregate,MacroDiagrams,Nobel,NobelDiagrams data;
  class Sources,Official source;
  class Validate,Verify tooling;
```

## 2. 載入順序與分包

`index.html` 先載入 `bootstrap.js`；bootstrap 依目前 hash 決定需要的 bundle，下載完成後才載入 KaTeX 與 `app.js`。首頁與考前猜題只需要核心 bundle；章節、年度考古題、法規全文、圖表與搜尋索引再按路由載入。所有 script 使用 `async=false`：可平行下載，但依插入順序執行。

```mermaid
flowchart LR
  HTML["index.html"] --> B["bootstrap.js<br/>路由判斷／載入缺少 bundle"]
  B --> Core["content-core-bundle.js<br/>科目內容＋考前猜題＋統計"]
  Core --> App["katex.min.js → app.js"]
  B -.->|章節| Chapter["content-chapter-data-<id>.js"]
  B -.->|年度| Year["content-past-exams-year-YYYY.js"]
  B -.->|全部年度| All["content-past-exams.js"]
  B -.->|法規| Law["content-law-articles-<id>.js"]
  B -.->|圖表| Diagrams["diagrams-*.js"]
  B -.->|按需| Search["content-past-exam-search.js"]
```

核心 bundle 由 `build-core-bundle.js` 合併並以 esbuild minify（`--charset=utf8`）；年度、章節、法規與搜尋索引分別由 `build-practice-year-bundles.js`、`build-chapter-data-bundles.js`、`build-law-article-bundles.js`、`build-past-search-index.js` 產生。

## 3. 執行時請求與跨 bundle 切換

```mermaid
sequenceDiagram
  autonumber
  actor U as 使用者
  participant H as index.html
  participant B as bootstrap.js
  participant D as 全域資料
  participant A as app.js
  participant S as localStorage

  U->>H: 開啟 index.html#/chapter/law-01
  H->>B: 載入 bootstrap.js
  B->>B: requiredBundlesFor(hash)
  B->>D: 載入核心、章節、法規全文、圖表、KaTeX、app.js
  A->>D: hydrateData() 建立科目／章節／練習索引
  A->>A: renderChapter()
  A->>S: 讀取進度與主題
  U->>B: 點擊年度或另一章節（hashchange）
  B->>B: 只載入缺少的 bundle
  B->>A: __softRefreshApp()
  A->>D: 重新 hydrate，不重新載入頁面
  A->>A: render() 新路由
```

跨 bundle 導覽不再 `location.reload()`；bootstrap 以 `stopImmediatePropagation()` 暫停 app 對舊資料的 render，待缺少 bundle 載入後呼叫 `window.__softRefreshApp()`。章節資料註冊於 `window.CHAPTER_DATA`、年度資料註冊於 `window.PAST_EXAMS_YEAR_BUNDLES`，因此切回已載入的章節或年度仍能取得正確資料。載入失敗時保留重試與最後的整頁重新載入 fallback。

### 3.1 考古題搜尋與篩選的原地更新

`#/past-exams` 的題庫模糊搜尋框位於右側 `.exam-search-detail` 內、練習面板上方，年度／科目篩選整合在 `.past-exam-filter-shell`；搜尋結果列在左側 sidebar。切換篩選條件時**不走 hash 路由**：`practiceSetYear()` 直接更新 `practiceState`、年度晶片與摘要，並以 `history.replaceState()` 同步 `?year=`，因此不會觸發 `hashchange`、`render()`、`#route-loader` 或 `#main` 替換。

尚未載入的年度分包由 bootstrap 暴露的 `window.__loadPastYear(year)` 直接載入（`pastAll` 或 `pastYear:<year>`），不使用全螢幕 loader；載入期間在現有摘要顯示「正在載入…」，篩選列加上 `aria-busy` 與 `is-loading`，完成後才 `hydrateData()` 並更新摘要、面板與搜尋結果。科目在年度切換時保留、次別重設為全部次別、精確關鍵字清除；搜尋字串、搜尋框節點、篩選列容器與捲動位置保留。載入失敗會回復切換前狀態並顯示提示。

年度／科目／次別只更新現有按鈕的 `is-active`／`aria-pressed` 與選單選項，不重建整個篩選列；搜尋提示列獨立於 `#past-exam-filter-rows`，因此輸入或清除搜尋字串也不會重建篩選列。`check-ui.js` 會比對切換前後的 `#main` 子節點、搜尋框、篩選列、面板節點與 `scrollY`，並確認沒有 route loader。

同一套 sidebar／detail 版面也用於 `#/past-exams/written`：年度／科目在 `.past-exam-filter-shell`，搜尋框位於右側 `.exam-search-detail` 內、`.written-card` 上方；只索引 348 題計算／申論題，結果點選會展開 `.written-card` 並捲動到該題。年度／科目切換更新 `#written-search-results`、`#written-search-detail`、`#written-filter-summary` 與 `#written-filter-rows`，不呼叫 `render()` 或替換 `#main`；搜尋字串保留。

## 4. 路由與視圖

| Hash route | 渲染函式 | 主要資料來源 |
| --- | --- | --- |
| `#/` | `renderHome()` | `EXAM_CONTENT` |
| `#/subject/:id` | `renderSubject()` | 科目內容、模型圖、學派演進圖、投資學公式 |
| `#/chapter/:id` | `renderChapter()` | 章節內容、KaTeX、法規全文、模型圖、`CHAPTER_DATA` |
| `#/past-exams` | `renderPastExams()` | 年度分包、`PAST_EXAMS_YEAR_BUNDLES`、統計 |
| `#/past-exams/written` | `renderWrittenExams()` | `PAST_EXAMS_WRITTEN`、版型；年度／科目／次別篩選 |
| `#/exam-forecast` | `renderExamForecastPage()` | 核心 `EXAM_FORECAST`、`EXAM_FORECAST_ANSWERS`；總經時事入口卡片 |
| `#/investment/formulas` | `renderInvestmentFormulasPage()` | 比例公式、核心公式庫、選擇權評價 |
| `#/investment/technical` | `renderInvestmentTechnicalPage()` | 技術分析 5 類 50 指標 |
| `#/macro-current` | `renderMacroCurrentEvents()` | `MACRO_CURRENT_EVENTS`；由考前猜題頁卡片進入，麵包屑掛在「考前猜題」下 |
| `#/models/macro` | `renderMacroModels()` | `MACRO_DIAGRAMS`、`NOBEL_DATA`、`NOBEL_DIAGRAMS` |
| `#/nobel` | `renderNobelPage()` | `NOBEL_DATA`、`NOBEL_DIAGRAMS` |
| `#/sources` | `renderSources()` | `EXAM_CONTENT.sources` |
| `#/about` | `renderAbout()` | 靜態說明與 `localStorage` 進度 |
| `#/review` | `renderReviewPage()` | `analyst-review-db`（IndexedDB）的複習題清單；全站題目卡加入按鈕 |

深層連結由 `render()` 在寫入 `#main` 後處理：

- `#/subject/macro?evolution=1` → `#macro-evolution`
- `#/models/macro?model=model-macro-06-0` → 指定 `.models-entry`，短暫加上 `.is-targeted`
- `#/nobel?year=YYYY` → 該年份所屬 `#nobel-module-nobel-XX`，切換屆別後捲動（模組頂端對齊）
- `#/nobel?group=nobel-XX` → `#nobel-module-nobel-XX`（模型模組頂端；`#nobel-group-nobel-XX` 錨點保留在屆別資料內）
- `#/nobel?table=1` → `#nobel-table`
- `#/nobel?models=1` → `#nobel-models`
- `#/chapter/:id?section=N` → `#section-N`

諾貝爾頁依 58 屆資料呈現 17 張模型模組，每組預設第一屆；模組在桌機為左右 1:1，左側是模型標題、說明、屆別晶片、目前屆別資料與 SVG，右側是 `figcaption` 圖說與 `.nobel-year-model-side` 的變數／參數 details，900px 以下改為單欄。上方年份下拉為依年份排序的單一清單，選項顯示所屬模型與得主；`handleNobelChange()` 會以年份反查模型、呼叫 `setNobelModuleYear()` 後捲動。圖上的屆別晶片是 `button[data-nobel-year-chip]`，由 `handleNobelClick()` 原地更新該模組的屆別資料與晶片狀態，不變更 hash、也不改變捲動位置。`?year=` 外部連結由 `render()` 反查年份所屬模型、切換該模組再捲動。

### 4.1 SEO、無 JavaScript 與 AI 搜尋

`index.html` 是唯一的實體入口，`head` 提供 title、meta description、canonical、robots、Open Graph、Twitter Card，以及 `WebSite`、`EducationalOrganization`、四科 `LearningResource` `ItemList` 與 `FAQPage` JSON-LD。首頁「常見問題」與 FAQ JSON-LD 使用同一組 6 題內容。`main` 內含無 JavaScript 的靜態摘要與主要入口，app 啟動後由 `render()` 取代。

`render()` 會依路由更新 document title、meta description、og:title／og:description 與 twitter:title／twitter:description；章節頁會帶入章名、科目與章節內容。`robots.txt` 指向 `sitemap.xml`；`llms.txt` 提供 AI 搜尋可讀的站點摘要。因為站點使用 hash routing，`#/...` 不是獨立 URL，`sitemap.xml` 只列實體路徑，不列 fragment URL。

方案 A 另由 `scripts/build-static-landing-pages.js` 從現有內容資料產生 82 個靜態頁：4 個科目頁（`/subjects/macro/` 等）、`/chapters/` 章節索引、73 個章節頁（`/chapters/<chapter-id>/`）與 `/past-exams/`、`/exam-forecast/`、`/macro-current/`、`/nobel/`。每頁有 self canonical、完整 metadata、`LearningResource`／`BreadcrumbList`／`FAQPage` JSON-LD、章節或主題清單，並連回 hash SPA 的互動頁；章節頁另有各節導讀、名詞、考試重點、公式、考古題題數與上一章／下一章。`sitemap.xml` 由同一腳本產生 83 個實體 URL，不列 fragment URL。

### 4.2 站內路由動畫與 `no-entry-animation`

一般 render 後，`.page > *` 會播放 `rise-in 420ms` 的淡入與 `translateY(10px)`。若使用者點擊站內 hash 路由連結（`a[href^="#/"]`，含 header、快速章節導覽、章節卡與 footer），`app.js` 會在 `hashchange` 前設定 `suppressNextPageAnimation`；`render()` 寫入 `#main` 後替換成含 `no-entry-animation` 的 `.page`：

```css
.page.no-entry-animation > * {
  animation: none;
  opacity: 1;
  transform: none;
}
```

路由切換同時以 `scrollPageToTopInstant()` 將 `scrollY` 設為 `0`，不經過 CSS 平滑捲動。class 只存在於目前的 `.page`，下一次 render 會被替換；不寫入儲存空間，也不套用於靜態頁的完整載入。`data-scroll-to` 等 `preventDefault()` 的原頁錨點不會設定此標記。完整設計契約見 [`specs/006-site-design/spec.md`](../specs/006-site-design/spec.md)。

## 5. 資料契約與單一來源

| 全域物件 | 定義檔案 | 用途 |
| --- | --- | --- |
| `window.EXAM_CONTENT` | `content.js` | 四科目聚合、首頁文案、來源清單、學習流程 |
| `window.MACRO_SUBJECT` | `content-macro*.js` | 總體經濟學 13 章與 50 個學習單元 |
| `window.INVESTMENT_SUBJECT` | `content-investment.js` | 投資學 16 章與 48 個學習重點 |
| `window.ACCOUNTING_SUBJECT` | `content-accounting*.js` | 會計學 23 章與 64 個單元 |
| `window.LAW_SUBJECT` | `content-law.js` | 證券法規 21 章、21 節 |
| `window.LAW_ARTICLES` | `content-law-articles.js` | 15 部官方 1,507 條法規全文與外部法令摘要 |
| `window.FORMULA_TEX` | `content-formula-tex.js` | 以「章節 ID::節名」綁定的 KaTeX 公式 |
| `window.INVESTMENT_RATIO_FORMULAS` | `content-investment.js` | 投資學 32 條比例分析公式的單一來源 |
| `window.INVESTMENT_OPTION_PRIORITIES` | `content-investment.js` | 7 項選擇權評價優先順序與 30 條公式 |
| `window.INVESTMENT_FORMULA_LIBRARY` | `content-investment-formulas.js` | 10 類 66 條投資學核心公式 |
| `window.INVESTMENT_TECHNICAL_INDICATORS` | `content-investment-technical.js` | 5 類 50 種技術分析指標 |
| `window.MACRO_DIAGRAMS` | `diagrams-macro*.js` | 34 張總體章節模型圖（含 1 張教學流程圖、1 張 NFIA 觀念圖、1 張洛侖士曲線圖、5 張學派模型補充與 4 張題庫導向圖），鍵為 `chapterId#sectionIndex` |
| `window.MACRO_EVOLUTION` | `content-macro-evolution.js` | 6 階段、10 節點、模型錨點與諾貝爾年份 |
| `window.MACRO_CURRENT_EVENTS` | `content-macro-current.js` | 15 個總經時事、12 個主題公式（26 條）、20 則 TOP 20 摘要整合、8 大主題、5 題申論與官方參考資料 |
| `window.NOBEL_DATA` | `content-nobel.js` | 58 屆諾貝爾年表、17 個圖組 |
| `window.NOBEL_DIAGRAMS` | `diagrams-nobel.js` | 17 組諾貝爾模型 SVG |
| `window.EXAM_FORECAST` | `content-exam-forecast.js` | 97 題組／118 個部分、38 條整合公式、27 個主題公式對應（74 個題組） |
| `window.PAST_EXAM_STATS` | `content-past-exam-stats.js` | 章節／年度／科目題數統計（核心） |
| `window.PAST_EXAMS_YEAR_BUNDLES` | `content-past-exams-year-*.js` | 已載入年度題庫，供年度切換合併 |
| `window.CHAPTER_DATA` | `content-chapter-data-*.js` | 各章考古題／申論題／解題 |
| `window.PAST_EXAM_SEARCH_INDEX` | `content-past-exam-search.js` | 3,710 題考古題搜尋索引（按需） |
| `window.LAW_ARTICLES` | `content-law-articles-*.js` | 法規全文；章節分包載入時合併 |
| （載入時追加） | `content-exam-gap-supplements.js` | 在 35 個既有節次追加 42 個補充小節與名詞；不新增章節、不改 `chapterId#sectionIndex` |

單一來源規則：

- 章節頁與模型總覽都讀同一份 `MACRO_DIAGRAMS`；模型總覽不複製內容。
- 學派演進圖不複製模型名稱或諾貝爾得主，而是用錨點與年份反查 `MACRO_DIAGRAMS`、`NOBEL_DATA`。
- 諾貝爾頁 `#/nobel` 讀取 `NOBEL_DATA`、`NOBEL_DIAGRAMS`，將 58 屆資料整理成 17 張模型模組；模型總覽只呈現章節模型，不重複列諾貝爾模型。
- 投資學比例公式與選擇權公式各自只有一份資料，章節頁與科目頁共用。
- 驗證腳本以 Node `vm` 載入同一批 `site/assets/*.js`，不維護第二套內容模型。
- 模組化資料維持「單一來源」：年度與章節分包只是同一份完整題庫的切片；搜尋索引由完整題庫產生，不改寫題目。
- 考古題題目、選項、答案與解析只有一份正式來源；複習清單只保存題目識別與加入時間，`#/review` 每次以 `examQuestionMap` 與 `PAST_EXAM_EXPLANATIONS` 反查，不保存或顯示內容快照。契約見 [`specs/007-question-bank-single-source/spec.md`](../specs/007-question-bank-single-source/spec.md)。

### 5.1 SVG 曲線繪製規範

- **理論曲線**：有明確函數或教科書曲線時，以解析路徑或 cubic Bézier 近似；不得任意以離散資料插值取代已知的理論曲線。
- **離散資料曲線**：先保留原始資料點；需要平滑時採單調三次插值（PCHIP，Fritsch–Carlson 斜率），再轉為 cubic Bézier 控制點。不得使用會過衝的一般 cubic spline 或 Catmull–Rom 直接平滑，除非圖說明確標示並經複核。
- **面積填色**：A/B 等面積路徑沿用同一條曲線的控制點，只在端點補垂直線與底線；不得另畫折線近似曲線邊界。
- **座標比例**：0–100% 雙軸與 45° 參考線使用 1:1 正方形繪圖區；SVG 的 45° 線 `dx=dy`，軸線可延伸但資料區必須等長。
- **資料誠實**：平滑是視覺插值，圖說與 `note` 必須說明不代表未觀測的中間值；原始資料點以圓點保留。
- **子區塊綁定**：`section.subsections[].diagramKey` 可將模型圖移到該子區塊內容下方；同一 key 只能綁定一次，`renderSection()` 會排除已綁定的圖，避免節尾重複渲染。
- **可及性**：延續 `viewBox`、`role="img"`、`aria-labelledby`、`<title>`／`<desc>` 與唯一 ID。
- **目前實作**：`macro-01#4` 洛侖士曲線以 2023 年五等分位累積點做 PCHIP 平滑，A/B 面積與曲線共用 cubic Bézier 路徑，繪圖區 340×340。

## 6. 驗證與開發工具

```mermaid
flowchart LR
  Sources["documents/*.md<br/>章節目錄與界線"] --> Validate["validate-content.js"]
  Assets["site/assets/*.js<br/>content、diagrams、formula"] --> Validate
  Validate --> Checks["195,435 項結構檢查<br/>章節／公式／模型／法規／分包／繁中守門"]
  Checks -->|失敗| Fail["非 0 結束碼<br/>列出失敗訊息"]
  Checks -->|通過| Pass["結束碼 0<br/>可提交"]
  Nobel["content-nobel.js"] --> Verify["verify-nobel-api.js"]
  API["Nobel Prize API"] --> Verify
  Verify --> Result["年份與得主比對結果"]
```

- `validate-content.js`：離線執行，檢查章節界線、來源引用、公式綁定、模型圖、學派演進圖、法規全文與繁體中文守門。
- `verify-nobel-api.js`：需要網路，只比對諾貝爾年表的年份與得主，不檢查公式或模型圖。
- 這兩個腳本只在開發／驗證時執行，不會被 `index.html` 載入，也不會增加瀏覽器執行時負擔。

## 7. GitHub Actions 與 Cloudflare Worker 部署

完整設定與 rollback／快取說明見 [`cloudflare-deployment.md`](cloudflare-deployment.md)；大型效能項目見 [`performance-backlog.md`](performance-backlog.md)。

```mermaid
flowchart LR
  Dev["push main"] --> Actions["GitHub Actions<br/>npm ci + verify.sh"]
  Actions --> Verify["JS 語法／內容／SEO<br/>site/version.json"]
  Verify --> Deploy["npx wrangler deploy"]
  Deploy --> Assets["Worker static assets<br/>directory: site/"]
  Assets --> Live["https://analysis.ragdemo.win"]
```

- GitHub 托管原始碼並執行 GitHub Actions；Cloudflare 只托管 Worker 與 static assets，Workers Builds 的 Git 自動部署已停用，避免同一個 push 重複建置。不部署 GitHub Pages，也不做鏡像；GitHub Pages 已停用（Pages API 回 404）。
- 根目錄 `wrangler.toml` 定義 Worker `analysis`、`[assets] directory = "./site"` 與 `not_found_handling = "404-page"`。
- `.github/workflows/deploy.yml` 在 push `main` 後執行 `npm ci`、`bash site/scripts/verify.sh` 與 `npx wrangler deploy`；Runner 為 `ubuntu-latest`、Node 22、npm cache。`CLOUDFLARE_API_TOKEN` 放在 GitHub Actions secret，`CLOUDFLARE_ACCOUNT_ID` 放在 repository variable。
- `package.json`／`package-lock.json` 固定 `wrangler@4.169.0` 與 `esbuild@0.28.2`；`build-core-bundle.js` 優先使用本地 `node_modules/.bin/esbuild`。
- `verify.sh` 會建置核心 bundle、靜態頁，檢查 JavaScript 語法、內容與 SEO，最後產生 `site/version.json`；驗證失敗即停止部署，舊版繼續留在線上。
- `site/404.html` 使用站點根路徑載入樣式與回首頁連結；Worker 以 `not_found_handling = "404-page"` 提供 404 頁面。
- 部署完成後可用 `bash site/scripts/check-live.sh` 比對 `https://analysis.ragdemo.win/version.json` 與目前 commit；需要回復舊版時，在 Cloudflare Deployments 選擇前一個版本 Rollback。
- 所有 CSS、JavaScript、SVG 與 KaTeX 字型都使用相對路徑，因此可直接在 `file://` 或任何靜態主機閱讀。

## 8. 倉庫目錄分層

| 目錄 | 角色 | 瀏覽器執行時載入 |
| --- | --- | --- |
| `site/` | 靜態網站、內容模組、圖表、樣式與驗證腳本 | 是（`site/scripts/` 除外） |
| `documents/` | 來源目錄、校對紀錄、官方核對與架構文件 | 否 |
| `specs/` | 功能規格與需求文件 | 否 |
| `.specify/` | Spec Kit 工作流程、範本與整合設定 | 否 |
| `research/` | 研究資料與摘要 | 否 |

## 9. 設計限制

- 執行時無建置步驟、無框架、無後端；分包檔由 Node 腳本事先產生，`file://` 可直接開啟。
- 所有內容與 SVG 都內嵌在 JavaScript 或分包檔，執行時不 `fetch` 本地資料；跨 bundle 切換以動態 `<script>` 載入。
- 只有外部來源連結與 `verify-nobel-api.js` 需要網路。
- 進度與主題存在 `localStorage`；複習題存在 IndexedDB `analyst-review-db`（`questions` store），IndexedDB 不可用時才退回 `localStorage`；清除瀏覽器資料即重置。
- 模型圖是概念示意，不提供互動拖曳或數值模擬。
- 官方公告與正式教材仍是最終依據；網站驗證通過不代表官方認證。
