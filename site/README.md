# 分析師備考站

為「證券投資分析人員」與「期貨交易分析人員」考試整理的靜態學習網站，分成證券四科與期貨三科共七個獨立科目，並附 **105–115 年歷屆考古題練習庫**。各科章節另整合 107–115 年計算／申論題與代表性選擇題的解題過程，以「讀完即可解題」為主。沒有前端框架、沒有後端；效能分包由 Node 腳本事先產生，所有內容都存在 JavaScript／分包檔，直接開啟 `index.html` 也能閱讀。全站中文採臺灣繁體中文；英文只保留得主姓名、專有名詞、公式符號、縮寫與技術名稱。

## 章節來源與界線

| 科目 | 權威來源 | 範圍 | 章節呈現方式 |
| --- | --- | --- | --- |
| 總體經濟學 | `documents/gross_economics_contents.md` | Parts 1–2，第 1–14 章，61 節（54 個來源節次＋1 個景氣訊號燈＋6 個進階補給） | 章名、節名、順序與頁碼依來源；Part 標題不顯示頁碼，因為來源未提供 |
| 投資學 | `documents/investment_contents.md` | Parts 1–5，共 16 個列出的章（第 1–11 章、第 13–17 章） | Part、章號與章名依來源；章內「學習重點」是本站複習單元 |
| 會計學 | `documents/accounting_toc.md` | 第 1–23 章，共 41 個具名節次 | 有列節名的章節照原節名呈現；未列節名的章節以「學習重點」標示。財務分析圖表內容另參考 `documents/accounting_contents.md` |
| 證券交易相關法規與實務 | `documents/ExamScope.md`、`documents/securities_law_contents.md`、全國法規資料庫 Open API | 21 章、52 節 | 14 頁提供官方逐條全文（15 部法規、1,507 條）；7 頁以自律規範或主管機關連結與摘要呈現 |
| 歷屆考古題練習庫 | 證基會歷屆試題下載、公開題庫鏡像、Google Drive 公開備份 | 證券四科 107–115 年 3,836 題與期貨三科 105–115 年 3,563 題選擇題＋105–115 年七科 666 題計算／申論題 | 選擇題可依考試、年度／科目篩選，並可用上方題庫模糊搜尋（前綴、錯字容忍、相關度排序）；每題在公布答案後顯示逐選項參考解析；計算／申論題可依年度／科目篩選，並使用相同格式的題庫模糊搜尋；兩頁的「熱門題型排行」依目前年度／科目統計利率、外匯、通膨等題型題數並依高低排序，點選題型可篩選 sidebar；附完整參考解答並完成題意檢核；每題標示章節出處與考試次別，科目頁顯示各章出題次數與頻率；解題過程另整合進各科對應章節。 |
| 複習題清單 | 使用者在本機加入的題目 | 全站選擇題、計算／申論題、考前猜題與章節題目卡 | 每題旁有「加入複習題」按鈕；`#/review` 以「全部／總體經濟學／投資學／會計學／證券法規」科目 tabs 篩選，左側以一行一題列出該科目題號，每列右側 hover／鍵盤 focus 顯示刪除按鈕，右側顯示題目、選項、答案與參考解答；上方 fuzzy 搜尋可切換「目前清單／全題庫」，預設搜尋目前科目篩選後的複習清單，全題庫模式可搜尋並加入新題；清單存於瀏覽器 IndexedDB（`analyst-review-db`），不送到後端。 |
| 近二年總經時事 | 公開官方資料與 114–115 年試題 | 15 個國際金融與臺灣政策主題 | 美國對等關稅、Fed FOMC 與利率、全球物價、公債市場穩定、黃金、安倍三箭、加密貨幣監理、美元穩定幣、CBDC、AI、歐債、臺灣貨幣政策；12 個主題另附 KaTeX 公式與官方參考資料。20 則美國重大經濟新聞 TOP 20 摘要已整合至對應主題卡，另有 8 大優先主題與 5 題綜合申論。 |
| 2026 年 12 月考前猜題 | 官方資料、歷屆命題邏輯與時事 | 總體 34、投資 33、會計 15、法規 15；97 題組／118 個部分；6 組整合 | 依 2026-10-23 資訊整理的單一題庫模擬猜題；同主題重複題已整併為 21 組多部分題組；含 118 個部分完整參考解答、39 條整合公式、2 組敏感度分析、8 項時事指標與準備順序；非官方題目。 |

七個考試科目各自成篇，不共用章節；另設統計學共同基礎：

- 總體經濟學使用 `gross_economics_contents.md` 的 Parts 1–2（Part 1「總體經濟學」第 1–11 章、Part 2「金融市場」第 12–14 章）；Part 2 仍屬總體經濟學科目，不與投資學共用。
- 投資學只使用 `investment_contents.md` 的 Parts 1–5，不使用總體經濟學的章節（包含其 Part 1 與 Part 2）。
- 投資學來源沒有第十二章，網站保留第十一章到第十三章之間的編號跳號，不自行補章。
- 投資學來源只提供 Part 起始頁，沒有各章頁碼；畫面顯示的是 Part 頁碼，不是推測的章頁碼。
- 投資學來源沒有節名；章內單元標為「學習重點」，不冒充原書的「第 N 節」。
- 會計學使用 `accounting_toc.md` 的第 1–23 章；第 1–7、12–15、20 章有來源節名，依原順序呈現，其餘章節只列章名，章內單元標為「學習重點」。財務分析總架構與四表連結的圖表內容參考 `accounting_contents.md`，分別掛在 `accounting-15#0`、`accounting-23#1`；杜邦分析改以 KaTeX 公式呈現，不再使用流程圖 SVG。
- 會計學第 23 章來源註明原書章號印刷為 22，本站依順序列為第 23 章，並在章節與使用說明保留註記。
- 證券交易相關法規與實務依 `ExamScope.md` 的 21 項測驗範圍整理為 21 頁；官方 15 部法規逐條呈現（1,507 條），公會自律規範與「其他主管機關法令」以官方連結與摘要呈現；法規適用仍以全國法規資料庫與主管機關最新公告為準。
- 歷屆考古題練習庫收錄證券四科 107–115 年 30 次、3,836 題選擇題，以及期貨三科 105–115 年 34 次、3,563 題選擇題；題目與官方選擇題解答分開保存，練習時先作答再看答案。證券題與期貨題均以 `sourceIds`／`sourceRefs` 標示章節出處與考試次別；期貨題的章節出處依題幹、選項與三科章節內容比對建立，作為複習導覽，不代表官方命題分類。另收錄 105–115 年七科 666 題計算／申論題（證券四科 360 題、期貨三科 306 題），全部為參考解答；期貨題的表格與圖形另以 HTML 表格及 inline SVG 重建，公式以 KaTeX 呈現；官方解答 PDF 只有選擇題答案，故不宣稱參考解答或逐選項解析為官方答案。107–115 年計算／申論題與代表性選擇題的解題過程另整合進各科章節（`window.EXAM_SOLUTIONS`），以 `chapterId::sectionIndex` 綁定，合計 344 節次、613 個例題（360 題計算／申論＋253 題代表選擇題）。
- 考古題以證基會公告的選擇題解答為準；115 年第 2、3 次直接連結證基會官方檔案，115 年第 1 次連結公開鏡像，107–114 年因官方頁面只保留近期試題，試題連結公開題庫鏡像；107–108 年解答連結公開文字版 PDF，109–114 年解答連結鏡像 PDF，並在每次考試保留試題與解答連結供對照。
- 107–108 年已納入自動練習庫：選擇題解答由使用者提供的逐題轉錄檔（MD／JSON）匯入，並與公開解答 PDF 及原始 JPG 解答抽查核對；兩題官方接受多個答案（108Q3 法規第 28 題 C、D；108Q3 會計第 28 題 B、D）已保留。
- 考古題出處以章節為單位：每題的 `sourceId` 指向同一科目的章節，題目卡可直接連到該章內容；章節頁列出 107–115 年（期貨三科 105–115 年）出現的考試次別與題數。科目首頁的章節列顯示「出題次數」與「頻率」，頻率＝該章題數 ÷ 該科總題數。出處依題幹、選項與章節內容比對後建立，作為複習導覽，不代表官方命題分類。證券四科 3,836 題與期貨三科 3,563 題均有逐選項參考解析（本站整理，非官方）；期貨解析以章節知識、官方答案與選項文本組成，公式以 KaTeX 呈現。

目前規模：8 個學習科目（7 個考試科目＋統計學）、137 章、343 個學習單元、2,604 張名詞卡、169 組學習單元 KaTeX 公式（另含比例 32 條、核心公式 66 條、技術指標 50 種、選擇權 30 條、諾貝爾 58 屆）、1,507 條證券法規條文列與 812 條期貨法規條文列（含刪除條文）、69 張章節教學圖（總體經濟 37、投資學 23、會計學 9；含 6 張 Mermaid 新推導圖）、32 條投資學比例分析公式、66 條投資學核心公式、50 種技術分析指標、7 項選擇權評價優先順序、17 組諾貝爾模型模組（58 屆資料）、1 個總體經濟學派演進圖（6 階段、10 個節點、23 個模型連結、15 個諾貝爾里程碑）、統計學 45 個知識概念、152 條公式、42 筆公式推導、152 題自編計算練習與 155 題人工確認的考古題關聯、31 個資料來源、64 次考古題（7,399 題；證券 3,836 題與期貨 3,563 題均標示章節出處、出題頻率與逐選項參考解析）、期貨三科 51 章複習架構（期貨法規 20 章，其中 14 章、812 條官方全文）、666 題計算／申論題（105–115 年七科，全部提供完整參考解答）、107–115 年章節解題（344 節次、613 個例題：360 題計算／申論＋253 題代表選擇題）與 1 個總經時事頁、1 個考前猜題頁（97 題組／118 個部分、五個科目分頁、21 組多部分題組、39 條整合公式、DCF／債券敏感度矩陣、13 個章節進階補給）；並有 1 個總體經濟模型總覽頁、1 個學派演進圖區塊、1 個諾貝爾獎模型頁、1 個投資學公式總表頁、1 個題組解析頁（7 科 8,065 題）、1 個技術分析指標頁、1 個考古題練習庫（證券四科與期貨三科）。總體經濟 21 張既有模型圖、新增 5 張學派模型圖與 29 條投資／總體公式已完成公開教材核對，狀態為「通過（教材）」；另 2 張新增國民所得教學圖（國民所得會計帳流程圖、NFIA 觀念圖）、投資學 23 張教學圖與會計學 9 張教學圖（會計循環、主要財務報表架構、借記／貸記常用項目、交易到報表流程、財務分析總架構、四表連結、現金流量三分類、資本化／減損／處分；杜邦分析另以 KaTeX 公式與 Mermaid 圖呈現）為依教材概念繪製的示意圖，已通過結構與章節綁定驗證，尚未逐條對照公開教材。另有 16 張 Mermaid × Pele 圖表（`#/lab/mermaid`）：10 張既有流程／樹狀圖保留原 SVG 作為 SVG 版，6 張新推導圖使用建置時產生的靜態 SVG；切到 MMD 時才以 Pele 即時 render，不替換原章節的預設 SVG。31 張量化曲線圖、1 張 BS 公式概念圖與 1 張速查表以「相關圖表」連到對應的 MMD 地圖或總覽（共 33 組）。這不是官方認證整站。

## 檔案結構

```text
site/
├── index.html                  # 靜態外殼、SEO metadata、JSON-LD、無 JS 摘要與腳本載入
├── 404.html                    # Cloudflare 未知路徑導回站點根目錄
├── robots.txt                  # 爬蟲允許範圍與 sitemap
├── sitemap.xml                 # 站點入口、9 個總覽頁與 74 個章節頁（建置產生）
├── llms.txt                    # AI 搜尋／LLM 可讀的站點摘要與主要入口
├── subjects/                   # 4 個科目靜態落地頁（macro／investment／accounting／law）
├── chapters/                   # 74 章章節索引與各章靜態頁
├── past-exams/                 # 考古題練習庫靜態落地頁
├── exam-forecast/              # 考前猜題靜態落地頁
├── macro-current/              # 近二年總經時事靜態落地頁
├── nobel/                      # 諾貝爾經濟學獎模型靜態落地頁
├── diagrams/mermaid/           # Mermaid 母檔、manifest、靜態 SVG 與圖表說明
├── _headers                    # Cloudflare 快取與 version.json no-store 設定
├── .assetsignore               # 不上傳 scripts/、README、SOURCES 等開發檔
├── README.md
├── SOURCES.md                  # 來源清單與校對原則
├── scripts/
│   ├── build-core-bundle.js    # 合併／minify 核心科目資料
│   ├── build-asset-manifest.js # 產生 assets JS 的 content hash manifest
│   ├── build-practice-year-bundles.js # 產生年度考古題分包與輕量統計
│   ├── build-futures-explanations.js  # 產生期貨三科章節出處與逐選項解析
│   ├── build-futures-written.js       # 併入期貨三科申論／計算題與參考解答
│   ├── data/futures-written-questions.json # 期貨三科 297 題申論／計算題來源
│   ├── data/futures-written-answers.json   # 期貨三科 297 題參考解答來源
│   ├── build-chapter-data-bundles.js  # 產生章節專用考古題／申論題／解題
│   ├── build-statistics-question-index.js # 從人工確認關聯產生統計頁精簡題目索引
│   ├── build-law-article-bundles.js   # 產生法規章節全文分包
│   ├── build-past-search-index.js     # 產生 8,065 題考古題搜尋索引
│   ├── validate-content.js     # 章節界線、來源引用、模型圖與內容結構驗證
│   ├── validate-seo.js         # canonical、OG、JSON-LD、Sitemap、robots.txt 與 llms.txt 驗證
│   ├── build-static-landing-pages.js # 產生 150 個靜態頁與 151 個 URL 的 sitemap
│   ├── build-mermaid-sources.js # 由 .mmd／manifest 產生 assets/diagrams-mermaid.js
│   ├── build-mermaid-static.mjs # 為新推導圖產生靜態 SVG fallback（需 npm）
│   ├── build-minisearch-bundle.mjs # 重建 MiniSearch 瀏覽器 bundle（需 npm）
│   ├── build-pele-bundle.mjs   # 重建樹搖後的 Pele flowchart vendor bundle（需 npm）
│   ├── check-js-syntax.js     # 單一 Node 進程檢查 JS 語法；.mjs 交給 node --check
│   ├── check-links.js         # 檢查靜態 HTML 的站內 href/src
│   ├── check-ui.js            # Chrome CDP runtime 檢查（390／1280、深淺主題）
│   ├── serve-static.js        # 本機 Node 靜態伺服器（HTTP/1.1、keep-alive、no-store）
│   ├── verify.sh              # 建置、內容／SEO 驗證與 version.json
│   ├── write-version.js       # 產生 site/version.json
│   ├── check-live.sh          # 正式站狀態與 version.json 比對
│   └── verify-nobel-api.js     # 諾貝爾官方 API 年份與得主比對（需網路）
└── assets/
    ├── asset-manifest.js       # 建置產生的 JS content hash manifest（不長快取）
    ├── app.js                  # hash routing、搜尋、進度、主題、考古題練習與列印
    ├── styles.css              # 響應式與明暗主題樣式
    ├── favicon.svg
    ├── og-cover.jpg            # 1200×630 社群分享圖
    ├── content.js              # 考試資訊、31 個來源、八科目聚合（七考試科目＋統計學）
    ├── content-macro.js        # 總體經濟學第 1–6 章（Part 1，含古典學派）
    ├── content-macro-2.js      # 總體經濟學第 7–11 章（Part 1）
    ├── content-macro-3.js      # 總體經濟學第 12–14 章（Part 2）
    ├── content-macro-evolution.js # 總體經濟學派演進圖（6 階段、10 節點、15 個諾貝爾里程碑）
    ├── content-investment.js   # 投資學 16 章（Parts 1–5）
    ├── content-accounting.js   # 會計學第 1–12 章
    ├── content-accounting-2.js # 會計學第 13–23 章
    ├── content-law.js          # 證券交易相關法規與實務 21 章、52 節
    ├── content-statistics.js   # 統計學 5 階段、12 章、45 個學習重點
    ├── content-statistics-formulas.js # 統計學 152 條公式與 45 個知識概念；概念含適用條件與跨學科應用
    ├── content-statistics-links.js # 統計概念與考古題的人工確認關聯（155 題）
    ├── content-statistics-exercises.js # 統計學 152 題自編公式計算練習；非官方考古題
    ├── content-statistics-question-index.js # 統計頁面用的精簡題目索引（建置產生）
    ├── content-law-articles.js # 官方 15 部證券法規逐條全文（1,507 條）與自律規範／其他法令連結
    ├── content-futures-law-articles.js # 期貨法規官方全文（17 部、812 條）與公會自律查詢
    ├── content-formula-tex.js  # 165 個學習單元的 KaTeX 公式與說明
    ├── content-macro-formulas.js # 總體經濟學 14 章、45 條章節公式專區
    ├── content-investment-chapter-formulas.js # 投資學 16 章、92 條章節公式專區
    ├── content-investment-formulas.js # 投資學 32 條比率、66 條核心公式與 30 條選擇權公式
    ├── content-investment-technical.js # 技術分析 5 類、50 種指標
    ├── content-macro-formula-derivations.js # 總體經濟學 21 筆公式推導
    ├── content-investment-formula-derivations.js # 投資學 48 筆公式推導
    ├── content-statistics-formula-derivations.js # 統計學 42 筆公式推導
    ├── content-formula-references.js # 先備公式、推導引用關係與公式別名
    ├── content-nobel.js        # 58 屆諾貝爾經濟學獎年表與 17 個圖組
    ├── content-futures.js      # 期貨三科 51 章複習架構與名詞、考試重點
    ├── content-past-exams.js   # 證券四科 107–115 年與期貨三科 105–115 年、64 次、7,399 題選擇題、章節出處與解答（全部年度用）
    ├── content-past-exams-year-<年度>.js # 年度分包（107–115，共 9 檔；註冊 PAST_EXAMS_YEAR_BUNDLES）
    ├── content-past-exam-stats.js # 章節題數統計（科目頁用，核心載入）
    ├── content-chapter-data-<章節>.js # 章節專用考古題／申論題／解題（註冊 CHAPTER_DATA；含 statistics-01–12）
    ├── content-law-articles-<章節>.js # 證券法規章節全文分包（載入時合併）
    ├── content-futures-law-articles-<章節>.js # 期貨法規章節全文分包（載入時合併）
    ├── content-past-exams-explanations.js # 證券四科 3,836 題逐選項參考解析（本站整理，非官方）
    ├── content-past-exams-written.js # 105–115 年七科計算／申論題（666 題完整參考解答）
    ├── content-written-layouts.js # 計算／申論題的表格與分段版型（49 題）
    ├── content-exam-solutions-115.js # 章節解題（115→107 年共 9 檔、343 節次、601 例題）
    ├── content-macro-current.js # 近二年國際金融時事與臺灣總經政策
    ├── content-exam-forecast.js # 單一題庫：97 題組／118 個部分、level／topic／type、39 條整合公式與敏感度
    ├── content-exam-forecast-answers.js # 118 個部分完整參考解答
    ├── content-core-bundle.js  # 核心科目資料合併／minified bundle（建置產生）
    ├── content-past-exam-search.js # 8,065 題考古題搜尋索引（預設背景載入；選擇題與計算／申論題題幹、選項、答案與參考解答）
    ├── bootstrap.js            # 路由分包載入器與跨 bundle 原地重整；首頁核心 1.19 MB
    ├── content-chapter-supplements.js # 13 個章節進階補給（總體 6、投資 5、法規 2）
    ├── content-exam-gap-supplements.js # 題庫導向補充：macro 14 節、investment 15 節、accounting 4 節、law 2 節；42 個小節
    ├── diagrams-macro.js       # 總體模型圖：第 1、2、5 章
    ├── diagrams-macro-2.js     # 總體模型圖：第 6、7 章
    ├── diagrams-macro-3.js     # 總體模型圖：第 8、9 章
    ├── diagrams-macro-4.js     # 總體模型圖：第 10、11、12 章
    ├── diagrams-macro-5.js     # 總體模型圖：第 13、14 章
    ├── diagrams-investment.js # 投資學教學圖：10 張（另有 4 張 Mermaid 推導圖）
    ├── diagrams-accounting.js # 會計學教學流程圖：7 張
    ├── diagrams-nobel.js       # 諾貝爾圖組的 17 張 SVG 模型圖
    ├── diagrams-mermaid.js     # 16 張 Mermaid 圖的來源與相關連結（建置產生）
    ├── diagrams-mermaid-static.js # 6 張新推導圖的靜態 SVG fallback（建置產生）
    ├── mermaid-lab.js          # SVG／MMD 切換、Pele 延遲載入、設定選單、全站風格與 .mmd 下載
    ├── vendor/pele-flow.min.js # 樹搖後的 Pele flowchart bundle（約 58 KB gzip）
    ├── vendor/pele-LICENSE.txt # Pele MIT 授權
    ├── vendor/minisearch.min.js # 第一次開啟搜尋時才載入的 MiniSearch（約 6 KB gzip）
    ├── vendor/minisearch-LICENSE.txt # MiniSearch MIT 授權
    └── katex/                  # KaTeX 0.19.0 的 JS、CSS、字型與授權
```

系統分層、載入順序與資料流圖見 [`documents/architecture.md`](../documents/architecture.md)。

## SEO 與 AI 搜尋

- 首頁 `index.html` 使用唯一的 `<title>`、精簡 meta description、canonical、`robots`、Open Graph 與 Twitter Card；社群分享圖為 `assets/og-cover.jpg`（1200×630）。
- 首頁 `head` 內含 `WebSite`、`EducationalOrganization`、四科 `ItemList`（`LearningResource`）與 `FAQPage` JSON-LD；FAQ 內容與首頁「常見問題」同步。
- `robots.txt` 允許一般搜尋與主要 AI 爬蟲（GPTBot、ClaudeBot、Google-Extended、CCBot），並指向 `sitemap.xml`。
- `sitemap.xml` 列出站點入口、8 個科目頁、章節索引、137 個章節頁與考古題、考前猜題、總經時事、諾貝爾等頁面，共 151 個實體 URL；`llms.txt` 提供 AI 搜尋／LLM 可讀的站點摘要、主要入口、內容範圍與資料界線。
- 靜態頁由 `scripts/build-static-landing-pages.js` 從現有內容資料產生：8 個科目頁（含統計學）、`/chapters/` 索引、137 個章節頁與 4 個專題頁，共 150 頁。每頁有真實路徑、self canonical、title／description、OG／Twitter、`LearningResource`／`BreadcrumbList`／`FAQPage` JSON-LD、章節或主題清單，並連回互動版。首頁頁尾也連到這些靜態入口。
- 章節頁包含章節摘要、各節導讀、名詞速查、考試重點、公式、考古題題數、上一章／下一章與回互動版章節的 CTA。公式以建置時 KaTeX 渲染顯式 `\(...\)`；混合中英公式字串以 HTML `<sup>`／`<sub>` 呈現，名詞、考試重點與摘要以 Unicode 上下標轉換，靜態頁不顯示原始 LaTeX、`^` 或 `_`。
- `index.html` 的 `<main>` 內建無 JavaScript 的靜態摘要與連結；啟用 JavaScript 後由 app 取代，兼顧無 JS 使用者與不執行 JavaScript 的爬蟲。
- `render()` 會依路由更新 `document.title`、meta description、og:title／og:description 與 twitter:title／twitter:description；章節頁會帶入章名與科目。
- 限制：本站互動頁使用 hash routing，`#/...` 不會變成獨立的實體 URL；搜尋引擎主要索引站點入口、4 個科目頁、`/chapters/` 索引與 73 個章節頁。`sitemap.xml` 只列實體路徑，不列 fragment URL，避免產生不存在的頁面。
- 內容更新後可用 `curl` 檢查 `robots.txt`、`sitemap.xml`、`llms.txt` 與 `og-cover.jpg` 均回傳 200；JSON-LD 需保持合法 JSON。

## 本機預覽

建議用內建的 Node 靜態伺服器（HTTP/1.1、keep-alive、no-store）：

```bash
npm run serve
# 或 node site/scripts/serve-static.js
# 期貨申論題完整性快速檢查（306 題／666 題／版型）
npm run check:futures-written
```

開啟 <http://127.0.0.1:8765/>。

不建議使用 Python 3.9 的 `python3 -m http.server`：它預設 HTTP/1.0 且連線佇列只有 5，Chrome 平行載入章節分包時可能出現 `ERR_CONNECTION_RESET`。本機 Node 伺服器可避免這個問題；`--port`、`--host`、`--directory` 可調整參數。

### 本機 `ERR_CONNECTION_RESET` 根因

2026-11-29 以壓力測試重現：Python 3.9.6 `http.server` 的 `SimpleHTTPRequestHandler.protocol_version` 為 `HTTP/1.0`、`ThreadingHTTPServer.request_queue_size` 為 5；對 `diagrams-macro-2.js` 連發 500 次請求，concurrency 6／12／50 分別出現 306／411／321 次 `ECONNRESET`。同一個檔案改用 HTTP/1.1＋backlog 128 的 Python server，或 `site/scripts/serve-static.js` 的 Node server，三種 concurrency 都是 0 次。這是本機伺服器的連線關閉與佇列問題，不是章節 JS 或 `check-ui.js` 的錯誤；遇到時請改用 `npm run serve`。

也可以直接開啟 `site/index.html`。內容全部內嵌，不需要 `fetch`，所以 `file://` 可正常顯示；只有外部資料來源連結需要網路。

## Cloudflare Worker 部署

線上網站：<https://analysis.ragdemo.win/>

GitHub 托管原始碼並執行 GitHub Actions 建置；推送 `main` 後由 `.github/workflows/deploy.yml` 驗證與部署。Cloudflare 只托管 Worker 與 static assets，Workers Builds 的 Git 自動部署已停用，不部署 GitHub Pages，也不做鏡像。

GitHub Actions 設定：

| 設定 | 值 |
| --- | --- |
| Workflow | `.github/workflows/deploy.yml` |
| Trigger | push `main`、`workflow_dispatch` |
| Node version | 22（`actions/setup-node`，npm cache） |
| Build command | `npm ci && bash site/scripts/verify.sh` |
| Deploy command | `npx wrangler deploy` |
| Secret | `CLOUDFLARE_API_TOKEN` |
| Variable | `CLOUDFLARE_ACCOUNT_ID` |

根目錄 `wrangler.toml` 定義 Worker `analysis` 與 static assets：

```toml
name = "analysis"
compatibility_date = "2026-11-26"

[assets]
directory = "./site"
not_found_handling = "404-page"
```

`verify.sh` 依序建置核心 bundle、靜態頁，檢查 JavaScript 語法、內容、SEO 與站內連結，最後產生 `site/version.json`。驗證失敗時 GitHub Actions 會停止，舊版繼續留在線上。部署成功後可用 `bash site/scripts/check-live.sh` 比對正式站版本、首頁、robots、sitemap、核心 bundle 與 404。

`site/_headers` 將 HTML／CSS 設為 `max-age=0, must-revalidate`，`/assets/*.js` 設為 `max-age=31536000, immutable`；`bootstrap.js` 與 `asset-manifest.js` 例外 revalidate；`/version.json` 為 `no-store`，KaTeX CSS／字型 7 天；並加上 `Referrer-Policy`、`Permissions-Policy`、`X-Frame-Options` 與 `X-Content-Type-Options`；`site/.assetsignore` 排除 `scripts/`、README／SOURCES，以及只供建置使用的 `content-*.js` 原始檔與 `content-exam-solutions-*.js`（約 2.7MB），避免開發檔被當成 static assets 上傳；runtime bundle 不受影響。

`site/404.html` 使用站點根路徑載入樣式與回首頁連結；Worker 以 `not_found_handling = "404-page"` 提供 404 頁面。所有資產使用相對路徑。GitHub Pages 已停用，`analysis.solo4study.workers.dev` 與預覽 URL 也已關閉，只保留自訂網域。

## 路由

- `#/`：首頁
- `#/subject/statistics`：統計學共同基礎科目（5 階段、12 章、45 個學習重點；含知識概念、公式、已人工確認的相關考古題與返回原題）
- `#/chapter/statistics-02`：統計學章節頁（以 `statistics-01`–`statistics-12` 存取；章節內的統計概念可開 tooltip，題目關聯可反向連回考古題）
- `#/statistics/formulas`：統計學公式專區（12 章、152 條；依章節順序排列、重複公式只保留第一次出現；每條可連回所屬章節與學習重點；標有「推導」的公式可開啟推導步驟）
- `#/subject/macro`：總體經濟學章節地圖（含學派演進圖 CTA）
- `#/macro/evolution`：總體經濟學學派演進圖獨立頁
- `#/macro/formulas`：總體經濟學公式專區（14 章、45 條；依章節順序排列、重複公式只保留第一次出現；每條可連回所屬章節與節次；標有「推導」的公式可開啟推導步驟）
- `#/subject/macro?evolution=1`：舊網址，仍會開啟學派演進圖獨立頁
- `#/subject/law`：證券交易相關法規與實務章節地圖
- `#/lab/mermaid`：Mermaid × Pele 圖表總覽（17 張流程／樹狀／推導圖的 SVG／MMD 對照、.mmd 下載與全站風格切換）
- `#/lab/mermaid?diagram=accounting-cycle`：直接跳到指定 MMD 圖表
- `#/models/macro`：總體經濟模型總覽（14 章分組、37 張章節圖；含 1 張教學流程圖、1 張 NFIA 觀念圖、1 張 MMD 總體模型地圖、1 張洛侖士曲線圖、5 張學派模型補充與 4 張題庫導向圖；桌面模型圖與變數表採 1:1，手機改為直向堆疊）
- `#/models/macro?model=model-macro-06-0`：直接跳到模型總覽的指定模型卡，並短暫標示
- `#/nobel`：歷年諾貝爾經濟學獎（17 組模型模組；每組預設第一屆，桌機左右 1:1）
- `#/nobel?group=nobel-01`：跳到指定諾貝爾模型模組
- `#/nobel?year=2026`：切換到包含該年份的模型模組，並捲動到模組
- `#/nobel?table=1`：跳到 17 組模型區
- `#/nobel?models=1`：跳到 17 組模型索引
- `#/subject/investment`：投資學章節地圖
- `#/investment/formulas`：投資學公式總表（比例分析 32 條、核心公式 66 條、選擇權評價優先順序 7 項）
- `#/investment/chapter-formulas`：投資學公式專區（16 章、92 條；依章節順序排列、重複公式只保留第一次出現；每條可連回所屬章節與節次；標有「推導」的公式可開啟推導步驟）
- `#/investment/technical`：技術分析 50 指標（5 類；舊網址 `#/investment/technical-indicators` 也可開啟）
- `#/subject/accounting`：會計學第 1–23 章章節地圖
- `#/subject/futures-law`、`#/subject/futures-risk`、`#/subject/futures-derivatives`：期貨三科 20／13／18 章複習架構；`#/past-exams`：歷屆考古題練習庫（證券四科 107–115 年 3,836 題與期貨三科 105–115 年 3,563 題選擇題）；左側 sidebar 未搜尋時顯示目前篩選題目、搜尋後顯示結果，右側顯示練習／瀏覽面板；考試、年度、次別與科目選擇會記住到下一個變更（`analyst-past-exam-filter-v1`，含 `session`）；次別 chips 依目前考試與年度顯示第 1、2、3、4 次（含「全部次別」），切換考試或年度時若該次別不存在會自動回到全部次別，也支援 `?session=3` 查詢參數；「熱門題型排行」按鈕展開依題數排序的題型 chips，點選可篩選
- `#/past-exams/written`：105–115 年計算／申論題（666 題；可依年度／次別／科目篩選；全部完整參考解答；次別 chips 同樣依年度與科目顯示可用次別）；左側 sidebar 未搜尋時顯示全部題目、搜尋後顯示結果，右側顯示選取題卡並預設展開參考解答；「熱門題型排行」按鈕展開題型 chips，點選可篩選
- `#/macro-current`：近二年重要國際金融時事與臺灣總經政策（15 個主題；12 個主題含 KaTeX 公式；20 則美國重大經濟新聞摘要已整合至主題卡，另有 8 大主題與 5 題綜合申論；入口與麵包屑皆在考前猜題下）
- `#/question-groups`：題組解析（7 科 8,065 題考古題先依科目、再依章節與出題概念分組；每科最前方另有一個「專有」章節，集中具名理論、人物、準則、制度與事件題；每組分成選擇題與計算題（含申論題），以小型題號按鈕呈現，滑入 100ms 後，選擇題顯示題幹與選項並以顏色標示正確選項，計算題顯示完整題目並一併渲染表格／圖表，點選後在按鈕區下方展開題目、解答與應用公式；公式有推導時可直接開啟；「其他」集中在科目最後，可用章節／題組下拉選單與「決定分組」手動調整，或建立新題組；自訂分組存在 `analyst-question-group-overrides-v1`；工具列另提供 fuzzy 搜尋框，可搜尋本科題幹、選項、章節與題組，點選結果會跳到該題並展開）
- `#/exam-forecast`：2026 年 12 月四科單一題庫（97 題組／118 個部分、74 個題組含「本題公式」、21 組多部分題組、6 組整合、39 條整合公式、2 組敏感度；分頁只有全部／總體／投資／會計／法規；標題下方有「近二年時事 · 總經政策」入口卡片）
- `#/review`：複習題（IndexedDB；全部／總體／投資／會計／法規 tabs；上方 fuzzy 搜尋可切換「目前清單／全題庫」，預設搜尋目前科目篩選後的複習清單；左側一行一題的題號或搜尋結果、右側題目與參考解答；`?question=` 可直接選題）
- `#/chapter/<id>`：章節內容
- `#/sources`：資料來源
- `#/about`：使用說明與進度重置

## Mermaid × Pele 圖表（第 2–5 步完成）

- 16 張 MMD 圖表：
  - 10 張既有流程／樹狀圖：`macro-01#0`、`macro-01#0-2`、`macro-01#2`、`macro-05#0`、`macro-11#0`、`accounting-14#0`、`accounting-14#0-2`、`accounting-14#0-4`、`accounting-15#0`、`accounting-23#1`。
  - 6 張新推導圖：`macro-06#0-2` 總體模型地圖、`investment-05#1-2` CAPM／SML、`investment-07#2-2` 債券利率風險、`investment-09#0` 選擇權定價地圖、`investment-09#4-2` Black–Scholes 推導、`accounting-15#2` 杜邦三階段／五階段。
- 原章節與模型總覽的既有圖仍以 SVG 為預設；切到「MMD」時才載入 Pele 並即時 render。新推導圖的 SVG 版是建置時產生的靜態 Pele SVG，MMD 版則是執行時 Pele 重排。
- `.mmd` 母檔與 manifest 在 `site/diagrams/mermaid/`；修改後執行 `node site/scripts/build-mermaid-sources.js` 產生 `site/assets/diagrams-mermaid.js`。新推導圖的靜態 SVG 用 `node site/scripts/build-mermaid-static.mjs` 產生（需網路與 npm）。Pele bundle 可用 `node site/scripts/build-pele-bundle.mjs` 重建（需網路與 npm；網站執行時不需要 npm）。
- 右上角 **⚙ 設定**（齒輪）按鈕集中兩個外觀功能：外觀模式可選淺色／深色，全站風格可選紙感、藍圖、極簡、高對比、森林、海洋、夕陽、櫻花、終端機、薰衣草，以及 Apple、Google、Microsoft、Amazon、Meta、Netflix、NVIDIA、Tesla、OpenAI、Anthropic 十種科技品牌靈感風格；**預設為 Apple**。設定選單以 `#settings-toggle`／`#settings-menu` 呈現，點選外部、按 Escape 或選擇項目後關閉，並將焦點移回設定按鈕；原本獨立的 `#theme-toggle` 與 `#pele-style-toggle` 已移除。切換風格時會設定 `data-site-style` 同步套用全站 CSS，並注入 `<style id="pele-style-runtime">`；destroy 既有 Pele 實例後重新 mount。外觀模式寫入 `localStorage` 的 `analyst-theme`，全站風格寫入 `analyst-site-style`（舊鍵 `analyst-pele-style` 仍可讀取）。`styles.css` 內含其餘十九種非預設風格的 light／dark 變體；靜態落地頁也會在 `<head>` 讀取同一個鍵，導覽到靜態頁時仍維持風格。
- 31 張量化曲線圖、1 張 BS 公式概念圖與 1 張速查表以原生 SVG／表格呈現，並以 33 組「相關圖表」連到對應的 MMD 地圖或總覽（總體模型、CAPM／SML、債券風險、選擇權定價、BS 推導、會計循環）。
- `investment-09#4-3` 是原生 SVG 的 BS 公式概念圖：以常態分配曲線、陰影與 callout 拆解 `S₀N(d₁)` 現貨項、`Ke^{-rT}N(d₂)` 履約成本項，以及 `N(−d₂)`／`N(−d₁)` 的賣權對應項；圖下另連到 `investment-bs-derivation` MMD 推導圖。
- 公式顯示原則：SVG 內用原生 `<tspan>` 上標或 Unicode 上下標；頁面文字公式以 `\(...\)` 交 KaTeX 排版。全站可見文字掃描不含 raw `^` 或 LaTeX 反斜線。
- 每張 MMD 模型圖右上角有「顯示 MMD 碼」按鈕：按下後自動切到 MMD，桌面在 MMD SVG 右側顯示 `.mmd` 原始碼；980px 以下改為上下堆疊，切回 SVG 時自動收合。
- 科技品牌靈感風格參考 [getdesign.md](https://getdesign.md/claude/design-md) 的 DESIGN.md 分析方式與各品牌公開網站的視覺語彙，只取配色、字體氣質、圓角與密度，不使用商標或Logo；不代表任何公司官方。
- 只有 `pele/core` 與 `pele/diagrams/flowchart` 被打包，約 58 KB gzip；全量 Pele 約 264 KB gzip。
- 限制：`classDef fill:var(--...)` 會讓 Pele 解析失敗，因此 `.mmd` 內使用固定色 fallback 的 `classDef`，網站再以 `!important` 的 CSS 變數覆寫。連續函數曲線、精確座標與 T 字帳／速查表仍保留原格式。

## 快速搜尋（MiniSearch 第一階段）

- 精確搜尋由 `app.js` 的 `performSearch()` 負責：正規化字串、對章節／單元／名詞／考前猜題與 8,065 題考古題的題幹、選項、答案與計算／申論參考解答做線性掃描與欄位評分；章節索引另包含 `highlights`、`formulaNote`、表格、圖表、名詞與解題內容。
- 章節索引除標題、正文、表格與名詞外，也納入每個學習重點的 `subsections`（標題、正文、表格、公式）、`points`、`memory`、`formula`、`FORMULA_TEX` 註記、比率公式、圖表標題／圖說／變數／參數與章節解題策略；小節與圖表各自成為可點回該節的結果，因此「跨代利他」「兩期預算限制」這類只出現在小節正文的詞也能搜到。
- 搜尋面板上方提供「全部／章節名詞／考古題」三個範圍按鈕；切換後精確搜尋、MiniSearch 與字元 bigram 結果都會依結果類型過濾。章節名詞包含章、節、重點、小節、圖表與名詞；考古題只保留考古題；考前猜題只在「全部」顯示。按鈕以 `aria-pressed` 表示目前範圍，關閉再開啟會保留上次選擇。
- 章節搜尋結果會附帶 `highlight`；小節、名詞卡與圖表另附 `target`。點選後直接跳到對應位置或章節內容的第一個命中處，並以 `mark.search-highlight` 標示查詢字串；標記為白色底＋細邊框，淺色主題保留原字色，深色主題改深字以維持對比。標示最多 30 處，會跳過 KaTeX、SVG、`sr-only` 與既有標記，避免破壞公式與無障礙文字。
- 8,065 題考古題索引預設在首頁完成 render 後以 `requestIdleCallback` 背景載入；第一次開啟搜尋面板也會觸發載入，不需要再按「載入考古題搜尋」。
- 索引包含題目 ID、題型、題幹全文、選項、答案、年度、科目與場次；計算／申論題另含 `kind` 與完整參考解答。原始索引約 4.27 MB，gzip 約 1.23 MB；選擇題與計算／申論題的題幹、選項、答案與參考解答都可被搜尋。
- 精確結果依「題幹命中 → 科目／場次命中 → 題幹或選項命中 → 出現次數」排序；模糊結果依 MiniSearch 分數與字元 bigram 相似度排序。
- MiniSearch 作為第一層模糊補位，索引核心條目與全部考古題；另以字元 bigram coverage／Dice 作為 CJK 錯字後援，例如「比較利益定率」可找到「比較利益定律」。
- 精確結果優先，模糊結果另外標示「相似結果（模糊搜尋 · 依相關度）」；查詢長度 ≥ 2 時啟用模糊搜尋。
- MiniSearch 只在第一次開啟搜尋面板時才動態載入 `assets/vendor/minisearch.min.js`，不影響首頁初始載入。
- 參數：`prefix: true`、`fuzzy: 0.2`、`combineWith: "AND"`、`boost: { title: 2, sub: 1.2 }`；結果上限 24 筆。
- 索引在第一次開啟搜尋時建立；重建 MiniSearch bundle 可用 `node site/scripts/build-minisearch-bundle.mjs`（需網路與 npm）。
- 若 MiniSearch 載入或建立失敗，精確搜尋仍可正常使用，不會阻斷搜尋面板。
- 搜尋面板有 focus trap：開啟時背景 header／main／footer 設為 `inert`，Tab 與 Shift+Tab 只在 dialog 內循環；按 Esc 或關閉鈕後，焦點回到 `#search-open`，並同步 `aria-expanded`。`#search-open` 具 `aria-haspopup="dialog"`、`aria-controls="search-overlay"`。

## 無障礙與主題對比

- 深淺主題以 `--on-accent`、`--on-accent-hover`、`--on-danger` 決定 accent／danger 底色上的文字；Meta、Anthropic、NVIDIA 淺色與 Netflix 深色另有品牌 override，避免淺色強調色配白字或深色強調色配深字。
- 20 種風格 × 淺色／深色 × accent／hover／danger 共 120 組文字對比實測皆 ≥ 4.5:1；淺色 paper 的 `--muted` 調整為 `#5b686b`、`--gold` 調整為 `#945a1c`，投資學 accent 調整為 `#945522`，讓小字在 tinted surfaces 也 ≥ 4.5:1。
- 互動版長行內公式只在實際超出容器時才成為可捲動區域；1–2px 的次像素誤差不再建立 scroll container。可捲動的公式、表格與圖表會動態加上 `tabindex="0"`、`role="group"` 與可讀的 `aria-label`，並有 `:focus-visible` 外框；關閉的 `<details>` 內公式待開啟後才標記。`.forecast-formula-math` 等公式容器以 `overflow-y: clip`／`overflow-clip-margin` 避免垂直捲軸溝壓縮寬度，造成假性橫向溢出。
- axe 4.10.2：靜態章節頁 `investment-09` 與首頁在 1280px／390px、深淺主題皆 0 violations；互動版 `#/chapter/investment-09`、`#/exam-forecast` 在 1280px／390px、深淺主題與 `file://` 也皆為 0，且所有可捲動區域都有 `tabindex`，未產生多餘 Tab stop。
- 390px 靜態頁 164 個頁面狀態 0 水平溢出；`file://` 開啟時 KaTeX 字型正常載入。

### 章節考古題：法規與其他科目

- 法規章節把「法條與考古題」放在章節重點之前，依官方條號排序；每條之後列出題目或解答明確引用該條的考古題。
- 總體經濟、投資學與會計學章節在每一節末尾加入「相關考古題」，列出該節的選擇題；章末加入「本章申論／計算題」，列出該章所有申論與計算題。這 52 章共 3,019 題選擇題與 340 題申論／計算題，全部使用與法規相同的 `law-article-questions` 題目卡；題目卡本身不連到考古題練習頁。
- 「相關考古題 N 題」區塊本身也是 `<details>`，預設只顯示一行「相關考古題　N 題」，點擊後才展開題目列表；四個科目的所有章節一致。
- 題目預設收合，收合時只顯示「場次 · 題號 · 題型」；第一次點選才展開相關條文（法規）或完整題幹與選項，題目下方再點「完整參考解答」才會顯示答案。選擇題的解答會直接在原選項標示「正解／非正解」與逐選項說明，解答 summary 同步顯示官方答案，不再於下方重複建立選項列表；逐選項解析仍按需載入。申論／計算題直接顯示本站參考解答。
- 四個科目首頁（互動版與靜態版）在每章卡顯示「選擇題 N 題 · 頻率 X%」與「申論題 N 題 · 頻率 X%」；頻率分別以該科選擇題總數與申論題總數為分母。靜態科目頁由 `build-static-landing-pages.js` 依 `PAST_EXAM_STATS` 產生。
- 法規章節未明確引用本章條號的題目集中在「本章其他考古題」，同樣預設收合；沒有逐條全文的自律規範章節（如 law-14–18、law-20、law-21）以「本章考古題」或官方外部連結呈現。
- 題目若問的是其他法規、內文卻引用本章條號，`sourceRefs` 可用 `articleNo` 明確指定實際條號；`lawQuestionArticleRefs()` 會優先採用這個指定，避免被題幹中的其他法條誤導。例：`114Q1-law-23` 問的是「發行人募集與發行有價證券處理準則」第 17 條，雖然題幹引用證交法第 139 條，仍應掛在 law-03 第 17 條。
- 非法規章節的「本章申論／計算題」會出現在章節導覽最後一項；題目卡本身不連到考古題練習頁，所有題目與解答都在章節內展開。章節上方的「前往考古題練習庫」仍是獨立入口。條文引用以全國法規資料庫版本為準，題目與解答的條號對應僅供複習定位。

## 內容結構

```js
Subject {
  id, name, english, colorClass, tagline, description,
  parts?, note?, chapters
}

Chapter {
  id, number, label?, part?, partTitle?, title, page, summary,
  sourceIds, sections
}

Section {
  title, body, terms, points, memory, formula
}

MacroDiagramMap {
  "chapterId#sectionIndex": {
    sectionTitle, title, caption, svg, variables, parameters, note
  }
}

NobelData {
  meta: { title, english, period, sourceNote, officialUrl },
  groups: [{ id, title, description }],
  rows: [{ year, laureates, field, formula, conclusion, group }]
}

NobelDiagramMap {
  "nobel-XX": {
    title, caption, svg, variables, parameters, note
  }
}

InvestmentRatioFormula[] {
  { id, category, name, formula, latex, note, chapterId, sectionTitle }
}

InvestmentOptionPriority[] {
  { priority, topic, goal, summary, formulas: [{ label, latex }], variables: [{ symbol, definition }], note }
}

PastExamData {
  meta: { title, examName, updated, years, sessionCount, questionCount, subjectCount, scopeNote, sourceNote, officialPageUrl, disclaimer },
  subjects: [{ id, name, short, colorClass }],
  sessions: [{ id, year, session, label, shortLabel, sourceName, questionUrl, answerUrl, questionCount, counts }],
  questions: [{ id, sessionId, year, session, subject, number, stem, options, answer }]
}

ExamSolutionData[] {
  { year, label,
    sections: { "chapterId::sectionIndex": { focus, strategies, examples: [{ questionId, steps, takeaway, trap? }] } } }
}
```

- 考古題資料集中於 `site/assets/content-past-exams.js` 的 `window.PAST_EXAMS`；年度分包另註冊 `window.PAST_EXAMS_YEAR_BUNDLES`，章節分包註冊 `window.CHAPTER_DATA`，切換年度或章節時由 `app.js` 重新 hydrate，不整頁重新載入；`answer` 是官方可接受答案的字母陣列，例如 `["B", "C"]` 代表 B、C 均給分，`["A", "B", "C", "D"]` 代表 A–D 均給分。練習時選到任一個官方可接受答案都算答對。逐選項解析另存於 `content-past-exams-explanations.js` 的 `window.PAST_EXAM_EXPLANATIONS`，以題目 id 為鍵；練習模式按「看答案」、瀏覽模式按「顯示答案」後顯示，官方答案仍以 `PAST_EXAMS.answer` 為準。解析由官方答案、題幹與章節內容整理，部分批次以自動化工具輔助產生並經結構與抽樣檢核，屬本站參考解析，不是官方公告。
- 章節解題資料集中於 `site/assets/content-exam-solutions-107.js`–`-115.js` 的 `window.EXAM_SOLUTIONS`，依年度載入（115→107）；章節頁再由 `CHAPTER_DATA` 取得當前章節的解題，避免切換章節後被其他章節覆寫；`app.js` 以 `chapterId::sectionIndex` 聚合各年資料，`strategies` 去重、`focus` 保留第一筆；`examples` 只存 `questionId`、解題步驟、學習重點與常見錯誤（`trap`），題幹與答案仍由既有題庫提供。計算／申論例題標示「本站參考解答（非官方）」，代表選擇題則連結官方答案。
- 考古題練習進度存在 `localStorage` 的 `analyst-past-exam-progress-v1`，只記錄每題最後一次選擇的字母；不記錄個資、不送到後端。切換年度、科目或搜尋時，練習與瀏覽模式會保留，按「開始練習」才切回練習模式並跳到目前範圍第一題未作答的題目。
- 複習題存在瀏覽器 IndexedDB 的 `analyst-review-db` 資料庫、`questions` 物件倉庫，以題目 key（`exam::<id>`、`forecast::<題組>::<部分>`、`integrated::<id>`）為主鍵，存題幹、選項、答案、參考解答與來源；只留在本機、不送到後端。IndexedDB 不可用時才退回 `localStorage` 的 `analyst-review-questions-v1`。<code>#/review</code> 左側只列題號（CSS `white-space: nowrap`＋ellipsis，一行一題），右側顯示完整題目內容；上方 fuzzy 搜尋預設只搜尋目前科目篩選後的複習清單，切到「全題庫」才載入完整選擇題與計算／申論題分包，索引只用於當次瀏覽，不寫入 IndexedDB。
- `terms` 是 `[名詞, 定義]` 陣列。
- `table` 可省略；有值時為 `{ title, columns, rows, note }`，在正文後渲染為比較表。桌面版保留表格，390px 改為卡片堆疊；`columns` 與每一列的長度必須一致，表格標題與內容也會併入搜尋索引。`layout: "table-only"` 的單元只渲染正文與 `table`，不輸出名詞速查、公式總表、解題方法、考試重點與相關考古題；目前用於 investment-17 第 2 單元。
- `formula` 可為空字串；非空時由 `content-formula-tex.js` 的 KaTeX 公式資料渲染。
- **公式一律用 KaTeX**：127 個學習單元的公式集中於 `window.FORMULA_TEX`，以 `章節 ID::節名` 綁定；比例分析 32 條、選擇權 30 條與諾貝爾 58 屆的公式也由 KaTeX 渲染。KaTeX 0.19.0 已放在 `site/assets/katex/`，不依賴 CDN，`file://` 可離線顯示。變數的數字下標寫成 `P_0`、`D_1`、`E_2`，上標寫在整個變數後，例如 `\sigma_p^2`、`w_1^2`；共變異數與變異數使用 `\operatorname{Cov}`、`\operatorname{Var}`。總體經濟學／投資學章節頁的公式區塊由 `boxedFormulaTex()` 轉成 `\boxed` 垂直堆疊（`formula-stack`），移除 KEY FORMULA 標籤與外層卡片；`gathered`／`aligned` 會逐行拆開，`\qquad` 分隔的公式各自成盒。
- **未標記的數學子句自動 KaTeX 化**：`renderWrittenAnswer()` 內建 `autoMathProseToHtml()`／`clauseToTex()`，會把正文、名詞、考試重點、記憶卡、解題策略、參考解答、章節摘要、科目說明、圖表說明與考古題題幹／選項中的全形運算子、上下標、希臘字母與常見變數轉成 TeX；超過 240 字元的表格型題幹維持原樣，避免手機版溢出。因此資料檔可保留原始文字，顯示時仍統一為 KaTeX。
- **投資學比例公式只有一份**：`window.INVESTMENT_RATIO_FORMULAS` 同時供 `#/investment/formulas` 的「比例分析公式列表」與對應章節使用：`investment-14` 顯示 26 條財務比率，`investment-17` 顯示 6 條風險調整績效與市場時機指標，`investment-04` 的 Sharpe 公式則以 `ratioFormulaId` 引用同一筆資料。每條公式以 `chapterId` 與 `sectionTitle` 綁定章節；修改名稱、公式、LaTeX、說明或綁定位置，公式總表頁與章節頁會同步更新。驗證器會檢查章節／節次是否存在、公式是否重複，以及綁定節次不得另有 `formula` 字串，避免雙來源。比例公式的分數以 `\dfrac` 排版，避免 KaTeX 行內模式把分子、分母縮成 0.7 倍，讓公式文字與表格其他欄位同級。第 17 章第 2 單元已改為九項風險調整指標比較表，公式仍保留在公式總表頁。
- **選擇權評價優先順序只有一份**：`window.INVESTMENT_OPTION_PRIORITIES` 提供 `#/investment/formulas` 的 7 項準備順序、30 條 KaTeX 公式、54 項變數定義與說明；二項式（含 Put）、Black-Scholes、買賣權平價的公式與變數都從這份資料渲染。
- **投資學核心公式庫只有一份**：`window.INVESTMENT_FORMULA_LIBRARY` 以 10 類、66 條公式整理貨幣時間價值、投資報酬與風險、投資組合、資產定價、股票評價、債券分析、衍生性商品與 Greeks、風險管理、績效評估與資本結構；每筆有 `latex`、`note`、`priority`、`examSkill`、`variables` 與選填 `chapterId`，公式總表頁與技術分析章節可共用。
- **總體經濟學公式專區只有一份**：`window.MACRO_FORMULA_LIBRARY` 依第 1–14 章順序整理 45 條公式，涵蓋國民所得會計、古典學派、簡單凱因斯、貨幣與銀行、IS-LM、AD-AS、成長、失業與通膨、開放經濟、金融體系、利率與金融工具；每筆有 `latex`、`note`、`sectionTitle`，以正規化後 TeX 去重，重複公式只保留第一次出現的章節。`#/macro/formulas` 由同一份資料分章渲染，總體經濟學快速導覽最後新增「公式專區」按鈕，靜態 `/subjects/macro/` 與章節頁同步。
- **投資學各章公式專區只有一份**：`window.INVESTMENT_CHAPTER_FORMULA_LIBRARY` 依投資學章節順序整理 16 章、92 條公式，涵蓋金融市場、金融工具、報酬與風險、投資組合、CAPM、效率市場、債券、股票、選擇權、期貨、其他衍生性商品、總體與產業分析、財務比率、技術指標、投資策略與績效評估；每筆有 `latex`、`note`、`sectionTitle`，以正規化後 TeX 去重，重複公式只保留第一次出現的章節。`#/investment/chapter-formulas` 由同一份資料分章渲染，投資學快速導覽最後新增「公式專區」按鈕，靜態 `/subjects/investment/` 與章節頁同步；既有的 `#/investment/formulas` 仍保留依主題分類的公式總表。
- **統計學公式專區由現有公式庫分章產生**：不另存一份公式清單，`statisticsChapterFormulaLibrary()` 讀取 `window.STATISTICS_FORMULAS` 的 152 條公式與 `window.STATISTICS_CONCEPTS` 的 `chapterId`／`sectionIndex`，依 12 章、45 個學習重點分組，帶出公式名稱、TeX、適用條件與所屬節次；`#/statistics/formulas` 沿用章節公式頁的 KaTeX 表格、12 章索引與 `?section=` 深連結，重複公式以正規化後 TeX 去重。統計學快速導覽最後新增「公式專區」按鈕，科目頁另顯示公式專區 CTA，靜態 `/subjects/statistics/` 與各章靜態頁同步；42 筆統計公式推導另存於 `content-statistics-formula-derivations.js`，公式頁與章節頁只對有推導或別名的公式顯示「推導」按鈕。
- **統計學計算練習是獨立資料層**：`window.STATISTICS_EXERCISES`（`content-statistics-exercises.js`）收錄 152 題本站自編練習，涵蓋統計學全部 152 條公式，並補齊 28 條目前沒有直接官方考古題的公式；每題有穩定的 `id`、`formulaId`、`conceptId`、難度、已知條件、答案、`answerTex`、至少兩個計算步驟、常見錯誤與 tags。`#/statistics/practice` 依章節分組渲染，預設不顯示答案，點開 `<details>` 才顯示答案、步驟與常見錯誤；頁面明確標示「本站自編、非官方考古題」。統計學科目頁與靜態總覽的知識覆蓋率面板同步顯示「152 / 152 公式有專屬練習」與「28 / 28 零題目公式已補練習」，並可展開 28 條零官方題目且已有練習的公式清單。驗證器會檢查練習 id 不重複、formulaId／conceptId 存在且一致、答案與步驟完整、所有 TeX 可編譯，並要求每個零官方題目公式至少有一題練習；新增題目不得改動既有 id 或官方考古題內容。
- **公式推導集中在 `window.FORMULA_DERIVATIONS`**：`content-macro-formula-derivations.js` 收 21 筆總體經濟學推導、`content-investment-formula-derivations.js` 收 48 筆投資學推導、`content-statistics-formula-derivations.js` 收 42 筆統計學推導，合計 111 筆、399 個步驟，以公式 id 為鍵，分開存放避免把大量推導文字塞進公式清單。每筆格式為 `{ title, lead, steps: [{ title, body, latex }], result, note }`；`body`／`note` 使用 `\(...\)` 行內數學，`latex`／`result` 使用 TeX。只有需要推導的公式才收錄，定義式不強行補推導。`content-formula-references.js` 另存 `FORMULA_REFERENCES`（先備數學公式）、`FORMULA_DERIVATION_REFERENCES`（每筆推導引用的先備公式）與 `FORMULA_DERIVATION_ALIASES`（同一公式在不同公式庫的 id 對應）；modal 會在推導步驟上方列出「先備公式」，被引用的公式可再開啟自己的推導並返回上一頁。公式按鈕覆蓋章節公式專區、章節正文的公式區塊（以「本節推導」chip）、統計學章節與公式專區、`#/investment/formulas` 的比率／核心公式、`#/investment/technical` 與選擇權公式；只有存在推導或別名的公式才可點擊。modal 支援 Escape、點擊背景關閉、焦點返回原公式、Tab 焦點限制與先備公式返回，不改變路由。驗證器會檢查 key 對應的公式存在、步驟欄位完整、引用與別名目標存在，以及所有推導／先備公式 TeX 可編譯。
- **題組解析以考古題原始資料即時分組**：`#/question-groups` 先選科目，再依章節順序列出題組。選擇題以 `sourceRefs[0].chapterId`、計算／申論題以 `sourceIds[0]` 找主章節；組名先套用投資學第 7、8、9、10、11、14、15、16、17 章的關鍵字規則（例如存續期間、高登成長模型、二項式定價、基差、夏普比率等），其餘以章節節次名稱或「本章綜合」呈現；題幹含「誰、提出者、代表人物、學者、諾貝爾」等關鍵字時歸入「理論及代表人物」。每組先列選擇題，再列計算題（含申論題）；選擇題按鈕為「年 次 題號」，計算題為「年 題號」並加註次別，全部以小按鈕排列；滑入 100ms 後，選擇題顯示題幹與選項並以顏色標示正確選項，計算題顯示完整題目並一併渲染表格／圖表，點選後才在按鈕區下方延遲渲染題目、解答與公式；公式會從題目、解析與本節公式庫萃取，若有推導資料可直接開啟 modal。找不到章節的題目放入科目最後的「其他」；每題展開後有「調整分組」：選章節、選題組、按「決定分組」，或選「建立新題組」輸入名稱。自訂分組存在 `analyst-question-group-overrides-v1`；工具列提供 fuzzy 搜尋框，搜尋本科題幹、選項、章節與題組，點選結果會跳到該題並展開。七科最前方另有一個自動「專有」章節，放在第 1 章之前，只收具名學派、理論、人物、準則、制度、協定與事件題，排除一般計算與模型應用題：總體經濟學為「學派、代表人物與國際貨幣事件／專有學派名詞及代表人物事件」（46 題），投資學為「理論、人物與市場重要概念／專有名詞、理論與代表人物」（32 題），會計學為「準則、制度與重要事件／專有名詞、準則與重要事件」（20 題），證券法規與期貨法規為「制度、修法與重要事件／專有名詞、制度與重要事件」（16、17 題），風險管理為「模型、協定與代表人物事件／專有名詞、模型與代表人物」（24 題），期貨衍生性商品為「理論、模型與代表人物事件／專有名詞、理論與代表人物」（32 題）。投資學、會計學與兩科法規以「具名關鍵字＋概念題問法－計算題」規則自動判別；風險管理與期貨衍生性商品因模型關鍵字會大量吸入計算題，改用 curated 題目 ID。手動把題目移到「專有」章節時，章節與題組下拉會使用該科自己的專有名稱。設定只存在目前瀏覽器，不會改寫資料檔。
- **統計學是第 8 個學習科目，但不是第 8 個考古題科目**：`content-statistics.js` 建立 5 階段、12 章、45 個學習重點，依序為統計學、資料與抽樣；敘述統計與報酬率；指數與成長率；機率與期望值；共變異數與相關；常見機率分配；抽樣、估計與信賴區間；假設檢定與變異數分析；簡單線性迴歸與 CAPM；多元迴歸與因子模型；時間序列；風險值、期望損失與績效指標。`content-statistics-formulas.js` 另存 152 條公式與 45 個知識概念，公式含 `variables`、`conditions`、`assumptions`、`commonMistakes`，概念含 `chapterId`／`sectionIndex`（1 起算）／`applications`，由 `FORMULA_TEX` 統一供章節頁渲染；統計章節的公式與總體、投資相同，採 stacked KaTeX 呈現。`content-statistics-links.js` 只收人工確認的 155 題關聯，`build-statistics-question-index.js` 從完整題庫產生精簡題目索引（含 155 題的選項、答案、逐選項解析與計算／申論參考解答）；統計章節在每個學習重點下方顯示「本節相關考古題」按鈕，hover 顯示題目與選項，點擊就地展開答案、摘要與選項分析，章末只保留概念總覽與各概念直接題數；考古題與題組詳情顯示「統計觀念」chip，點擊開啟 tooltip（定義、公式、變數、適用條件、完整單元連結），並以 `?from=` 保存原題路由，章節頁提供「返回原題」。統計學不進入題組解析、複習題、考前猜題的科目 tabs；互動路由維持 hash routing，內容沿用 JS lazy bundle，不新增 JSON fetch 或後端服務。
- **技術分析指標只有一份**：`window.INVESTMENT_TECHNICAL_INDICATORS` 以 5 類、50 種指標整理趨勢、動能、波動率與通道、成交量與資金流、支撐壓力與複合指標；每筆有公式、參數、限制、優先級與選填章節連結，供獨立的 `#/investment/technical` 頁面與投資學第十五章使用；公式總表不再重複顯示技術指標。
- `variables` 與 `parameters` 都是 `[符號, 名稱, 說明]` 陣列；`svg` 為內嵌的 SVG 字串。
- 模型圖放在 `diagrams-macro*.js`（總體經濟 32 張，含 1 張教學流程圖、1 張 NFIA 觀念圖與 5 張學派模型補充）、`diagrams-investment.js`（投資學 15 張）與 `diagrams-accounting.js`（會計學 9 張）；另有 1 張總體與 4 張投資 Mermaid 推導圖由 `diagrams-mermaid.js` 建立，以「章節 ID#節次索引」對應；同一節次需要多張圖時，可用 `章節 ID#節次索引-序號`，渲染器會依序顯示。`sectionTitle` 由驗證器比對，避免節次搬動後把圖掛錯位置；總體圖只掛總體章節，投資圖只掛投資章節，會計圖只掛會計章節。
- 模型圖是概念示意，不是原始教材的掃圖；SVG 直接內嵌，`file://` 也能顯示，不會發出外部圖片請求。
- **模型資料只有一份**：章節頁的 `renderSection()` 透過 `getDiagrams()` 讀取 `window.MACRO_DIAGRAMS`、`window.INVESTMENT_DIAGRAMS` 與 `window.ACCOUNTING_DIAGRAMS`，同一節次有後綴圖時會依序渲染；`#/models/macro` 的 `renderMacroModels()` 透過 `getDiagram()` 讀取 `window.MACRO_DIAGRAMS` 的主要圖，總覽頁不複製第二份內容。修改 `diagrams-macro*.js`、`diagrams-investment.js` 或 `diagrams-accounting.js` 中的 SVG、標題、圖說、變數、參數或提醒後，重新載入章節頁都會同步；新增或移除總體模型圖也會自動反映在總覽頁。
- **學派演進圖只有一份**：`window.MACRO_EVOLUTION`（`content-macro-evolution.js`）只保存階段、學派名稱、提出者、摘要、模型錨點與諾貝爾年份；模型名稱由 `macroModelGroups()` 反查 `MACRO_DIAGRAMS`，諾貝爾年份、得主與領域由 `NOBEL_DATA` 反查，不另存副本。演進圖位於獨立頁 `#/macro/evolution`，總體經濟學首頁保留一張整張可點擊的 CTA；每個模型名稱連到 `#/models/macro?model=<anchor>`，路由會捲動到該模型卡並加上短暫高亮；每個諾貝爾里程碑連到 `#/nobel?year=YYYY`。修改模型圖或諾貝爾資料後，演進圖會同步更新；驗證器會檢查每個錨點與年份都存在。
- **諾貝爾資料只有一份**：`#/nobel` 讀取 `window.NOBEL_DATA` 與 `window.NOBEL_DIAGRAMS`；58 屆資料依 17 個圖組整理成 17 張模型模組，每組預設顯示第一屆。每張模組在桌機為左右 1:1：左側依序是模型標題、說明、屆別晶片、目前屆別資料與 SVG，右側是 `figcaption` 圖說與 `.nobel-year-model-side` 的變數／參數；900px 以下改為單欄。上方年份下拉使用單一清單，依 1969–2026 年份排序，選項顯示所屬模型與得主；選取後由 `setNobelModuleYear()` 切換所屬模型並捲動到模組。屆別晶片共用同一個切換函式，只更新該模組的屆別資料與晶片狀態，不改變網址也不捲動頁面。`renderNobelModule()` 為每份 inline SVG 的內部 ID 加上模型後綴，避免跨模組重複；修改任一圖組的 SVG、標題、圖說、變數或參數後，重新載入 `#/nobel` 即可同步；模型總覽只保留章節模型。
- 模型總覽頁依 14 章分組；沒有模型圖的章節仍會列出並顯示說明。每張模型圖都連回所屬章節與節次，方便交叉閱讀。
- 諾貝爾頁保留 1969–2026 的 58 屆與每屆公式，但畫面上只呈現 17 張模型模組；每組預設第一屆，左側是模型標題、屆別晶片、目前屆別的得主／領域／公式／結論與 SVG 模型圖，右側是圖說與完整變數／參數。上方年份下拉可快速跳到包含該年份的模組，屆別晶片則在原模組切換屆別資料，不跳頁、不改變畫面位置；900px 以下改為單欄。2025 屆公式已依官方科學背景修正為 g = λ(γ−1) ≈ λ ln(γ)；2026 屆別已納入，年份、得主與官方獎項說明已對照諾貝爾獎官方 API，公式與學說已對照官方 popular information 與 2026 年科學背景；2019–2026 代表原始論文書目已核對；2019–2026 每年至少一篇代表論文完成全文抽查（2026 為 Hall；Woodford 2003 專書未逐條），其餘全文仍待逐條核對。
- 總體經濟學與投資學都有 `parts`；總體經濟學的 Part 1、Part 2 由 `content-macro-3.js` 在載入時補上並依章號分組，投資學章節則直接帶有 `part` 資訊。
- 會計學沒有篇，章節直接掛在科目下；有來源節名的章節標題為「第N節 …」，補充單元標題為「學習重點 N：…」。
- 投資學章節有 `label`（例如「第一章」），總體經濟學與會計學章號直接來自來源的 `Chapter N`。
- `content-macro-2.js` 與 `content-macro-3.js` 依賴 `window.MACRO_SUBJECT` 已存在，載入順序不可顛倒；`content-accounting-2.js` 依賴 `window.ACCOUNTING_SUBJECT` 已存在；這三個檔案都必須在 `content.js` 之前載入。

## 驗證

```bash
bash site/scripts/verify.sh             # 建置＋JS 語法／內容平行檢查＋SEO
node site/scripts/verify-nobel-api.js   # 需網路；比對官方 API 的年份與得主
```

`verify.sh` 以 `site/scripts/check-js-syntax.js` 在單一 Node 進程檢查 178 個 JS／MJS 檔案，並與內容驗證平行執行；本機完整流程約 2.4 秒。`check-links.js` 會檢查 84 頁靜態 HTML 的站內 `href`／`src`／`srcset` 與 CSS `url()`（目前 2,810 條、0 斷鏈）。若只想檢查個別項目，可直接執行 `validate-content.js`、`check-js-syntax.js`、`check-links.js`、`validate-seo.js` 或 `node --check <file>`。

`validate-seo.js` 會確認首頁、150 個靜態頁、Sitemap、robots.txt、llms.txt 與 JSON-LD 都使用正式網域 `https://analysis.ragdemo.win`，每個靜態頁的 canonical／og:url 指向自身，Sitemap URL 與實際頁面完全一致，且沒有殘留 GitHub Pages 網域。GitHub Actions 的 `verify.sh` 會在部署前執行 JavaScript 語法檢查、`validate-content.js` 與 `validate-seo.js`，任一失敗即停止部署。

需要 runtime 檢查時，先確認 Chrome CDP 已啟動，再用一次性腳本；它會啟動本機伺服器、等待就緒、執行 `check-ui.js`，結束或中斷時自動關閉伺服器：

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --remote-debugging-port=9223 \
  --user-data-dir=/tmp/analysis-chrome about:blank
npm run test:ui
npm run test:ui -- --only statistics
npm run test:ui -- --base https://analysis.ragdemo.win
```

若需要手動控制伺服器，仍可使用 `npm run serve`；但測試完請按 Ctrl+C 關閉，不要把它留成背景工作。

`check-ui.js` 會檢查主要路由（首頁、科目、章節、考古題、題庫模糊搜尋、計算／申論題、申論題模糊搜尋、複習題、複習題模糊搜尋、考前猜題、題組解析、諾貝爾、模型總覽、總經時事、總經公式專區、投資公式專區、統計公式專區）在 390／1280、深淺主題下的 selector、`.katex-error`、水平溢出與 console errors，並在三個公式專區實測 21／42／51 個「推導」按鈕、點選開啟、步驟與結果、滾動時不得出現焦點外框、Escape／背景關閉、焦點返回、手機版對話框不溢出與 0 `.katex-error`；另檢查章節正文 Gordon 公式與統計章節的「本節推導」chip、11 步無窮等比級數推導、先備公式卡片與返回、總體乘數推導引用均衡所得後可開啟再返回、`#/investment/formulas` 的比率／核心／選擇權公式按鈕與 `#/investment/technical` 的 EMA 推導，並以 17 個內容斷言核對 2026 NKPC、已修正的會計例題、泰勒法則、古典學派新章、investment-04／macro-01 的 boxed 公式堆疊，以及四科科目首頁與章節頁的快速章節按鈕數量／active 章號；另檢查搜尋範圍「全部／章節名詞／考古題」的結果類型與 `aria-pressed`，以「跨代利他」檢查小節正文索引與「跨代莉他」錯字模糊搜尋，並檢查點選後跳到 `section-2-sub-1`、標示 `mark.search-highlight` 且仍在視窗內；另以題庫模糊搜尋實測「存續期間」可得到 12 筆結果，並檢查選擇題與計算／申論題切換年度／科目時 `#main` 子節點、搜尋框、篩選列與列表節點不變、沒有 route loader；練習模式另檢查「顯示答案／下一題／上一題」按鈕順序與下一題前進；選擇題另檢查 sidebar 題目列表、搜尋、無 `<small>` metadata、鍵盤 ArrowUp／ArrowDown 切換、點選切換、只有年度／科目兩列、無次別與精確篩選、115 年 378 題；計算／申論題另檢查未搜尋 666 題 sidebar、搜尋結果 sidebar、右側題卡、預設展開參考解答、無 `<small>` metadata、鍵盤 ArrowUp／ArrowDown 切換、點選切換與清除後恢復、只有年度／科目兩列、無次別與精確篩選；複習題另檢查「目前清單／全題庫」搜尋範圍、預設目前清單、全題庫加入一題後可在目前清單搜尋到、移除後恢復；另以「利率」實測選擇題 sidebar 52 筆、計算／申論題 sidebar 95 筆全部顯示，狀態「共 N 筆」等於實際題目數；並檢查兩頁「熱門題型排行」按鈕、題型 chips 依題數遞減、含利率／外匯／通膨、點選利率後清單數等於 chip 題數、全部題型恢復與收起後清除；題組解析另檢查七科「專有」章節的外層標題、內層題組名稱、位於第 1 章之前、題數上下限、抽樣題目存在與 console errors；右上角設定齒輪另檢查舊主題／風格按鈕已移除、淺色／深色選項、20 種全站風格、開關與 aria 狀態、Escape／外部點擊關閉、選擇後套用與焦點返回；統計學另檢查科目頁 12 章、章節頁概念／公式、題組詳情的統計觀念 chip、tooltip 的定義／公式／適用條件、手機底部面板、完整單元連結與「返回原題」流程；統計章節另檢查每個學習重點下方的「本節相關考古題」按鈕、hover 預覽（含正確選項綠色）、點擊就地展開答案與選項分析、章末不再重複考古題列表、沒有直接題目時的「暫無」提示；投資學與法規章節另檢查 `investment-05` 與 `law-01` 的學習重點／條文後考古題區塊；統計公式專區另檢查 12 章索引、12 個章節分組、152 列公式、152 個節次連結、51 個推導按鈕、快速導覽 active 狀態與 0 水平溢出；統計章節頁另檢查「本節公式推導」chip 可開啟 OLS 斜率推導；三個章節公式專區與選擇權公式卡另檢查分式字母不得小於主公式字級的 0.9 倍。

可用 `--only <route>` 只跑指定路由與其互動檢查，例如 `node site/scripts/check-ui.js --only written-exams`；其他路由的內容、搜尋、申論題 smoke test 不會執行。完整 60 組只在路由／全域版面變更時跑。分級與指令見 [`documents/qa-playbook.md`](../documents/qa-playbook.md)；測試範圍規範見 [`specs/004-targeted-testing/spec.md`](../specs/004-targeted-testing/spec.md)。`--base` 指向正式站時另檢查 404 頁。`check-ui.js` 不在 `verify.sh` 內（GitHub Actions runner 不保證有 Chrome），屬部署前手動檢查；部署後改用 `check-live.sh`。

`validate-content.js` 會比對三份來源目錄的章號、章名、Part、順序、節次與頁碼，並檢查：

- 總體經濟學恰好 2 個 Part、14 章、61 節（54 個來源節次＋1 個景氣訊號燈補充＋6 個進階補給）。
- 投資學恰好 5 個 Part、16 章、67 個學習重點（含 APT／Fama-French／Barra 比較、資訊比率、M²、總風險分解、投資組合殘差變異數與 R² 判定係數等補充），且沒有自行補上第十二章。
- 會計學恰好 23 章、41 個具名節次與 23 個補充學習重點；有來源節名的章節逐節比對，未列節名的章節只允許「學習重點」單元。
- 會計學第 23 章保留來源章號印刷為 22 的註記。
- 七個考試科目沒有互相混入章節，另設統計學共同基礎 12 章；證券法規為 21 章、52 節；期貨法規為 20 章，其中 14 章提供 17 部法規、812 條官方全文，另有 6 章以公會自律規範與官方查詢連結呈現。
- 章節 ID 不重複、來源 ID 都存在、每個單元都有正文、名詞與考試重點。
- 69 張章節教學圖（總體 37、投資 23、會計 9；含 6 張 Mermaid 推導圖）都掛在存在的章節與節次，且 `sectionTitle` 與內容一致；同一節次的多張圖以 `-2`、`-3`、`-4` 後綴區分。
- 每張模型圖與教學流程圖都有標題、圖說、變數表、參數表與示意提醒；SVG 有 `viewBox`、`role="img"`、`aria-labelledby` 與 `<title>`，且不含外部圖片、腳本或外部連結；會計流程圖另檢查 `<desc>`。
- 模型圖鍵值不得重複；圖數量與檔案內定義的數量必須一致。
- 學派演進圖恰好 6 個階段、10 個學派／理論節點、23 個模型連結與 15 個不同的諾貝爾里程碑；每個節點都有學派名稱、提出者、摘要、模型錨點與延伸章節。
- 演進圖的模型錨點必須存在於 21 張既有總體模型圖，諾貝爾年份必須存在於 58 屆年表；節點 ID、階段 ID、模型錨點與章節節次都必須有效。
- 諾貝爾年表恰好 58 屆、1969–2026 連續年份，五個欄位齊全，且 2026 屆存在並對應 `nobel-17`。
- 17 組諾貝爾模型與 `NOBEL_DATA.groups` 一一對應，沒有缺圖或孤兒圖；每組都有標題、圖說、變數、參數與提醒。
- 年表每屆都有有效的 `group`，且該組存在；17 組各有一個 `nobel-group-XX` 錨點與同組屆別晶片。`?group=` 跳到模型模組（錨點保留在屆別資料內），`?year=` 反查年份所屬模型、切換該模組並捲動；年份下拉與屆別晶片共用 `setNobelModuleYear()`，晶片不改變網址也不改變捲動位置。
- SVG 內部 ID 不得重複，`aria-labelledby` 必須指向存在的 `<title>`；變數與參數的符號不得重複。因為章節頁與模型總覽會載入多張圖，驗證器另外檢查 55 張既有章節圖（總體 32、投資 15、會計 8）的跨圖 SVG ID 不得重複；6 張 Mermaid 推導圖的靜態 SVG 使用獨立前綴，諾貝爾圖組另行檢查。
- 考古題為證券四科 107–115 年 30 次 3,836 題，加期貨三科 105–115 年 34 次 3,563 題，合計 64 次、7,399 題。證券科目總數為法規 938、投資學 952、會計 917、總體 1,029；期貨科目總數為期貨法規 1,190、風險管理 1,190、期貨與選擇權 1,183。年度總數為 105 年 413、106 年 315、107 年 917、108 年 616、109 年 945、110 年 700、111 年 693、112 年 700、113 年 707、114 年 700、115 年 693。
- 每題都有 `sourceId`、`sourceIds` 與 `sourceRefs`，可標示一個或多個章節及對應節次；驗證器檢查 4,017 個出處標記、節次索引都存在且科目相符，並固定檢查 74 個章節的題數（新插入的古典學派章目前為 0 題）。章節頁在各節列出該節題目與年度／次別，點選可直接進入該題；科目頁的章節列顯示出題次數與頻率；跨章節題目會重複計入各章。
- 每次考試的年度、次別、題數與四科分布一致；每題的 `sessionId`、年度、次別、科目與題號都存在，題號在每個考試／科目內從 1 連續編號，題目 ID 不重複。
- 每題都有四個非空選項，答案為 1–4 個不重複的 A–D 字母；`answer` 可含多個官方可接受答案。驗證器也檢查題幹與選項沒有殘留頁首、頁尾或「請填應試號碼」等 PDF 雜訊。
- 115 年第 2、3 次試題與解答連結證基會官方檔案，115 年第 1 次連結公開鏡像；107–114 年試題連結公開鏡像，107–108 年解答連結公開文字版 PDF。特殊答案另做固定檢查：108Q3 法規第 28 題為 C、D；108Q3 會計第 28 題為 B、D；109Q1 法規第 30 題為 B、D；112Q3 投資學第 16 題與 112Q3 會計第 15 題為 A–D 均給分；114Q1 總體第 14 題為 B、C。
- 共享題組資料另做固定檢查：109Q4 投資學第 11 題的選項不得殘留第 12–13 題的「依下列資訊」與表格；第 12、13 題題幹必須含「如下表所示」及繁榮、蕭條等情境資料。114Q1 投資學第 5–7 題與 115Q2 投資學第 12–15 題也必須各自帶有前一題選項誤植的經濟情境或債券資料。
- 所有考古題題幹與選項禁止出現「題組：」、「題為題組」、「請續背面作答」或「如下表所示」等共享題組標記與頁尾雜訊；112Q2 投資學、114Q2 會計與 115Q2 投資學的題組標記已移除，11 題頁尾「請續背面作答」也已清除。
- 107–115 年章節解題（`window.EXAM_SOLUTIONS`）恰好 9 個年度檔、343 節次、601 個例題（348 題計算／申論＋253 題代表選擇題）；每年度的節次鍵都存在於對應科目，例題 `questionId` 都存在於題庫且不重複，計算／申論例題至少 2 個步驟、不得含 `**`，並通過繁體中文掃描。
- 全站中文以臺灣繁體中文為準；英文只保留得主姓名、專有名詞、公式符號、縮寫與技術名稱。內容異動後以 `s2t` 字元掃描或人工複查確認沒有新增簡體字。
- 跨模型初審結果記錄在 `documents/content_review_checklist.md` 與 `documents/reviews/`；模型只作輔助，官方公告與正式教材仍是最終依據。

目前 `validate-content.js` 執行 410,564 項檢查，失敗數為 0（含八個學習科目章節界線、網站內容不得再出現「第 X 篇」、統計學 12 章／45 個概念／152 條公式／155 題人工關聯／152 題自編計算練習的 ID、章節、公式適用條件與 KaTeX 實編譯、統計題目精簡索引與原題庫一致性、投資學比例公式綁定、66 條投資學核心公式與 50 種技術分析指標的欄位、優先級、章節連結與 KaTeX 實編譯、169 個 KaTeX 公式綁定與 12,018 個行內公式／264 個區塊公式實編譯、111 筆公式推導與 7 條先備公式的引用／別名／KaTeX 檢查、效率市場比較表欄列結構、32 張總體既有章節圖、15 張投資學既有教學圖、8 張會計學教學圖與 6 張 Mermaid 推導圖、學派演進圖的模型／諾貝爾綁定、法規全文資料綁定、7,399 題選擇題（證券 3,836 題、期貨 3,563 題逐選項解析）、666 題計算／申論題與題意檢核、107–115 年章節解題（343 節次、601 例題）、15 個總經時事（12 個主題含 26 條公式；20 則 TOP 20 摘要整合、8 大主題、5 題申論）與參考資料、97 題組／118 個部分單一題庫（74 個題組對應主題公式）、21 組多部分題組、39 條整合公式、2 組敏感度分析、13 個章節進階補給、14 個法規深度補給與 15 張法規速讀卡、137 個章節出處分布與繁體中文守門檢查）。

諾貝爾年表的年份與得主另以 `site/scripts/verify-nobel-api.js` 對照官方 API；2026-10-20 執行結果為 58 屆、0 筆不一致。此檢查需要網路，不列入離線驗證；2025、2026 屆公式已對照官方科學背景，2019–2020 屆公式與學說方向、2021 LATE 公式與 2022–2024 學說方向亦已核對（2019、2020 網站公式為概念式），2019–2026 代表原始論文書目已核對；2019–2026 每年至少一篇代表論文完成全文抽查（2026 為 Hall；Woodford 2003 專書未逐條）；其餘屆公式、全文、學說摘述與模型圖仍待原始文獻逐條核對。

會計公式 A1–A12 已於 2026-10-20 完成核對：A1、A3、A4、A8、A12 對照 IFRS 官方摘要（IAS 7、IAS 2、IAS 16／36、IAS 12、IAS 33）；A5、A7 對照 IFRS 9.5.4.1 與 IFRS 16.24 準則本文（A7 補入復原成本估計）；A2、A6、A9–A11 對照公開教材。代表性分錄與報表勾稽已於 review 第 2.1 節檢查，另於第 2.2 節抽查租賃、收入分攤、遞延所得稅、合併商譽與資本預算；會計例題算術覆核與答案交叉檢查已於第 2.3 節完成，與原始試卷逐題全文比對仍待。完整紀錄見 `documents/reviews/2026-10-20-official-verification.md`。

投資學與總體經濟學 29 條公式亦已於 2026-10-20 完成公開教材逐條核對，全部記為「通過（教材）」；#27 另以 BIS 官方 CIP 定義、#28 另以 SEC Investor.gov 官方 NAV 定義交叉核對。網站 `formula` 欄已補上期間單位與適用假設，例如簡單乘數與貨幣乘數的模型條件、債券票息與殖利率的同週期單位、高登模型的 `r>g`、賣權買權平價的歐式／無股利條件、期貨的連續複利、避險的目標 β、存續期間的付息頻率，以及選擇權到期內在價值與權利金的區分。21 張既有總體模型圖亦已完成公開教材逐條核對，全部「通過（教材）」；B15 另以 CBC 官方外匯頁交叉核對，B12 的臺灣景氣指標以國發會頁面輔助。另新增的 2 張國民所得教學圖（`macro-01#2` 國民所得會計帳流程圖與 `macro-01#0-2` NFIA 觀念圖）、投資學 13 張教學圖與會計學 7 張教學圖（含 1 張 MMD 推導圖）同為依教材概念繪製的教學示意，已通過結構、章節綁定與 SVG ID 驗證，尚未逐條對照公開教材。

2026-10-20 另以 Chrome CDP 在 1280px 與 390px 檢查 macro-05／06／07／12、`#/sources`、`#/models/macro` 與 `#/nobel`：B5、B8、B16、B17 的修正文字已顯示；B9 的 `SRAS₀`／`SRAS₁` 在章節頁與模型總覽均可見，390px 需在圖表區水平滑動，滑動後兩個標籤可讀；來源頁 26 項且核對進度當時含 21 張模型圖；模型總覽當時 38 張 SVG（21 張章節圖＋17 組諾貝爾圖），諾貝爾頁 58 列／58 張 SVG；390px 無水平溢出、0 console errors；`file://` 的 macro-07 可讀且 B9 標籤正常。另以 9 個 `file://` 會計頁面狀態檢查 accounting-02／06／07／13／20／23 與 `#/sources`：修正文字皆顯示，0 缺失、0 水平溢出、0 console errors。諾貝爾頁的 2026「無趨勢簡化」、2025「創新到達率」、2023「後續綜合用語」、2022「Bernanke 的實證研究」與 2019「效果不如原先預期」文字亦已在 1280px／390px 確認，58 張 SVG、0 水平溢出、0 console errors。投資學比例公式列表另在 1280px／390px 檢查 `#/subject/investment`、`#/chapter/investment-14`、`#/chapter/investment-17` 與 `#/chapter/investment-04`：32 條、9 類、0 水平溢出、0 console errors；390px 改為卡片堆疊；32 條公式全部以 KaTeX 排版（29 條為分數）；風險調整績效順序為夏普→索提諾→崔納→詹森→資訊；在記憶體修改 Sharpe 公式後，投資學頁、第 17 章與第 4 章同步顯示。另檢查選擇權評價優先順序：5 列、5 張卡片、13 條 KaTeX 公式（4 條分數）與 36 項變數定義，1280px／390px 均 0 水平溢出、0 console errors。最後以 Chrome CDP 檢查首頁與證券法規：首頁 4 張科目卡、證券法規 21 頁（21 章／21 節）；21 頁的法規全文區塊全部存在，官方全文頁共 1,507 條，law-01 有 244 條（證交法 229＋施行細則 15）、law-02 有 534 條；law-14–18、law-20 與 law-21 的官方連結與摘要正常；條文直接顯示、無需點擊；macro-08 景氣訊號燈、investment-07 利率期限結構、investment-08 交易制度、investment-16 客戶風險態度與稅負、accounting-19 外匯風險等補充單元均顯示；1280px／390px 無水平溢出、0 console errors。KaTeX QA：47 個含公式章節在 1280px／390px 共 94 次頁面檢查，115 個公式區塊全部渲染、0 個 `.katex-error`、0 個 fallback、0 水平溢出；比例公式 32 條、選擇權 13 條、諾貝爾 58 屆公式均正常；`file://` 字型載入成功。

比例公式的 29 條分數另於 2026-10-21 改以 `\dfrac` 排版，避免 KaTeX 行內模式把分子、分母縮成 0.7 倍；實測分子／分母由 9.41px 提升至 13.44px，與表格其他欄位同級。1280px／390px 與 `file://` 檢查 32 條公式（investment-14 26 條、investment-17 6 條、investment-04 Sharpe）均正常，0 水平溢出、0 console errors；加入學派演進圖檢查後，該次 `validate-content.js` 為 43,735 項、失敗 0。

2026-10-21 依 `documents/ExamScope.md` 補充投資學 APT／股價變動因素、利率水準、債券投資組合管理與國內衍生性商品，會計學 IFRS 7 揭露、可轉債拆分、資產負債／毛利／營業外／現金流分析、資金流程、財務槓桿與 IAS 24 關係人揭露，總體經濟貨幣流通速度與臺灣金融市場概況。Chrome CDP 抽查 12 個受影響章節與 law-01，1280px／390px：新增內容皆顯示、0 個 `.katex-error`、0 console errors、390px 無水平溢出；`validate-content.js` 該次 43,735 項、失敗 0。

2026-10-21 另以 Chrome CDP 在 1280px／390px／`file://` 檢查 `#/subject/macro` 的學派演進圖：6 階段、10 個節點、23 個模型連結、15 個諾貝爾里程碑；每個節點都有學派／理論名稱、提出者、摘要與延伸章節。模型名稱可跳到 `#/models/macro?model=<anchor>` 的指定模型卡並短暫高亮（實測 `model-macro-12-1` 目標頂端 90px）；諾貝爾里程碑可跳到 `#/nobel?year=YYYY`；`#/subject/macro?evolution=1` 可捲動到演進圖。明暗主題均正常，頁面無水平溢出，0 console errors。

2026-10-21 新增並擴充 `#/past-exams` 考古題練習庫：107–115 年、29 次、3,710 題，四個科目分別為法規 910、投資學 924、會計 882、總體 994 題。預設顯示 115 年第 2 次（126 題），可切換年度、科目、次別與關鍵字搜尋；練習模式提供選項選取、看答案、上一題／下一題、重新作答、範圍清除與即時得分，瀏覽模式每頁 20 題並可逐題或全部展開答案。作答紀錄存於 `localStorage` 的 `analyst-past-exam-progress-v1`；多答案題以官方可接受字母判定，例如 108Q3 法規第 28 題 C、D，108Q3 會計第 28 題 B、D，109Q1 法規第 30 題 B、D，112Q3 投資學第 16 題與會計第 15 題 A–D 均給分，114Q1 總體第 14 題 B、C。Chrome CDP 在 1280px／390px 與 `file://` 實測篩選、作答、看答案、換題、瀏覽、全部展開、年度切換與搜尋，均 0 水平溢出、0 console errors；`file://` 的 localStorage 也可寫入。驗證器新增 29 次／3,710 題、科目與年度總數、每題四選項、答案字母、題號連續、來源連結、特殊答案與共享題組檢查，總檢查數 81,476、失敗 0。另為全部 3,710 題建立章節出處：每題以 `sourceId` 連到對應章節，科目頁顯示各章出題次數與頻率，章節頁列出出現的年份與考試次別。109Q4 投資學第 11 題原本把第 12–13 題的表格說明併入選項 D，已將表格移到第 12、13 題題幹；114Q1 投資學第 4 題與 115Q2 投資學第 11 題也有同類題組資料，已移到對應題幹。107Q4 投資學第 12–19 題的共享表格已附入各題題幹，第 11 題頁尾「請」與 107Q1 總體第 20 題的符號字型公式均已修正；108Q1 會計第 5 題的貝他符號亦已轉為可讀文字。107–108 年已納入練習庫，解答由使用者提供的逐題轉錄檔匯入，並與公開解答 PDF 及原始 JPG 解答抽查核對。
2026-10-21 補強考古題延伸內容與出處：新增 macro-10 歐債危機／歐豬五國／馬斯垂克條約／對等關稅／黃金儲備／美國國債／ITA，macro-03 穩定幣，macro-11 純網銀，macro-08 一般目的技術（GPT），macro-02 特別預算，macro-04 聯準會主席，macro-12 美國國債；investment-08 臺灣存託憑證、融資自備款、借券成本與二代健保補充保費，investment-16 ESG ETF 與 FTSE 臺灣指數，investment-03 風險值（VaR）；accounting-05「很有可能」機率判斷、accounting-18 查核意見種類；law-01 財務報告申報期限／損害賠償時效／獨立董事補選，law-02 法定盈餘公積／董事提名／PE Fund，law-19 第一上市（-KY）。另將 13 題依補充內容調整到更合適的章節；名詞卡由 1,174 增至 1,208，驗證器 81,476 項、0 失敗，73 章在 390px 實測無水平溢出、0 console errors。
2026-10-21 新增多出處標記、計算／申論題與總經時事頁：選擇題可同時標記多個章節（目前 4,017 個出處標記、307 題跨章節），題目卡顯示全部出處連結；新增 `#/past-exams/written` 收錄 107–115 年四科 348 題計算／申論題，107–113 年已全部改為參考解答；114–115 年亦附本站參考解答，並保留原始試題 PDF 連結；新增 `#/macro-current`，整理美國對等關稅公式與供應鏈、聯準會利率與人事、美國國債與黃金、穩定幣、CBDC、AI 生產力、歐債危機、臺灣貨幣政策與產業政策等 9 個主題，每個主題標示對應章節。題目與時事均有出處檢查；驗證器 81,476 項、0 失敗。
2026-10-21 將章節出處題目移到各節：不再把所有年度／次別集中在章節開頭，而是在每個學習節的「本節出處題目」列出年度、次別與題號，點選可透過 `#/past-exams?question=<id>` 直接開啟該題；章節頂部只保留出題次數與頻率摘要。為此為 3,710 題建立 `sourceRefs` 節次索引（4,017 個出處標記），並新增計算／申論題 deep link。驗證器擴充至 81,476 項、0 失敗。
2026-10-22 將計算／申論題逐步改為完整參考解答：第一批完成 113 年第 1 次四科 12 題，第二批完成 113 年第 2、3 次四科 24 題；第三批完成 112 年三次四科 36 題；第四批完成 111 年三次四科 36 題；第五批完成 110 年三次四科 36 題；第六批完成 109 年四次四科 48 題；第七批完成 108 年四次四科 48 題；第八批完成 107 年四次四科 48 題。107–115 年共 348 題均標示「參考解答」，計算過程與公式以 KaTeX 呈現。

2026-10-22 將 107–115 年解題過程整合進各科章節：新增 `content-exam-solutions-107.js`–`-115.js`，以 `window.EXAM_SOLUTIONS` 依年度（115→107）載入，並以 `chapterId::sectionIndex` 聚合，共 343 節次、601 個例題（348 題計算／申論＋253 題代表選擇題，118 個不重複章節節次）；計算／申論例題標示「本站參考解答（非官方）」。`app.js` 對 `strategies` 去重、`focus` 保留第一筆，年度載入順序不得顛倒；驗證器新增 9 個年度檔、節次鍵、`questionId` 連結、步驟數與簡體字掃描，總檢查數 89,852、失敗 0；Chrome CDP 於 1280px／390px 抽查各年代表章節，0 水平溢出、0 console errors。

2026-10-22 補齊投資學教學圖並統一 KaTeX：新增 `diagrams-investment.js` 9 張圖（兩資產風險報酬、效率前緣／GMV／CAL、分散化、SML、債券凸性、選擇權到期損益、掩護性買權／保護性賣權、杜邦樹、頭肩頂）。全站 KaTeX 基底統一為 1em，正文／名詞／重點／記憶改用 `renderInlineMath`；1280px／390px 與深淺主題實測 0 水平溢出、0 console errors、0 KaTeX fallback，正文 inline 公式正常（macro-02 3 處、investment-09 2 處）；驗證器 90,116 項、0 失敗。

2026-10-22 補強總經 macro-01 第3節「其他國民所得衡量工具」的國民所得會計帳：新增 `GDP → GNI → NNP → NI → PI → PDI` 七行 KaTeX 推導、`PDI = C + S`、簡化數例，16 張含英文全稱與縮寫的中英文名詞卡，以及 `macro-01#2` 國民所得會計帳流程圖（三面法等價→GDP→GNI→NNP→NI→PI→PDI→C／S）。流程圖使用 `dg-ni-*` 唯一 ID、SVG 標題與說明、變數／參數表，並以 `教學流程圖` 標示。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測：16 張名詞卡、17 個 inline 公式、1 張流程圖、0 水平溢出、0 console errors、0 `.katex-error`；模型總覽為 39 張 SVG（22 張總體章節圖＋17 組諾貝爾圖），390px 圖表區可水平滑動、頁面本身無溢出。公式基底 16px、下標 11.2px。驗證器 90,172 項、0 失敗。

2026-10-22 新增會計學第 14 章第1節「財務報表與一般公認會計原則」的會計循環流程圖（`accounting-14#0`）：交易與事項→原始憑證→日記帳→過帳→分類帳→調整前試算表→調整分錄→調整後試算表→財務報表→結帳分錄→結帳後試算表，並以回箭頭表示下一會計期間；圖中含中英文名詞、借貸平衡與權責發生基礎等會計基礎。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測：1 張圖、2 張表、16 列、0 水平溢出、0 console errors、0 `.katex-error`；390px 圖表區可水平滑動（client 319／scroll 476），頁面本身無溢出；`#/models/macro` 仍為 39 張 SVG（22 張總體章節圖＋17 組諾貝爾圖）。驗證器 90,222 項、0 失敗。

2026-10-22 新增會計學財務分析三張教學圖：`accounting-15#0` 財務分析總架構（營業收入→毛利→營業利益→稅前淨利→本期淨利與各節點比率）、`accounting-15` 第3節杜邦分析（改以 KaTeX 公式呈現）、`accounting-23#1` 四大財務報表連結（NI→保留盈餘→權益→資產負債表→現金流量表）。三張圖皆為 inline SVG，含中英文名詞、`title`／`desc`、變數／參數表與示意提醒；另補 14 張比率名詞卡，全站名詞卡 1,233 張。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測：accounting-15 兩張圖、32 列圖表資料；accounting-23 一張圖、13 列；390px 圖表區 client 334／scroll 476，頁面無水平溢出；0 console errors、0 `.katex-error`；`#/models/macro` 仍為 39 張 SVG。來源頁的核對進度與使用說明也同步更新，390px／1280px 無水平溢出、0 console errors。驗證器 90,373 項、0 失敗。

2026-10-22 另新增會計學三張基礎教學圖，掛在 `accounting-14#0` 同一節次並依序顯示：`accounting-14#0-2` 主要財務報表架構（資產負債表、綜合損益表、權益變動表、現金流量表與附註）、`accounting-14#0-3` 借記／貸記常用項目（T 字帳、正常餘額、減項與六個常用分錄）、`accounting-14#0-4` 從交易到財務報表（交易→憑證→分錄→過帳→試算→調整→報表→結帳，附四個交易例示）。三張圖皆為 inline SVG，含中英文名詞、`title`／`desc`、變數／參數表與示意提醒；會計學圖表數由 4 張增為 7 張，全站章節教學圖由 35 張增為 38 張。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測：accounting-14 四張圖、64 列圖表資料；390px 頁面 390／390 無水平溢出，圖表區可水平滑動（新圖 scroll 776）；0 console errors、0 `.katex-error`。驗證器 90,511 項、0 失敗。

2026-10-22 新增投資學第 6 章「效率市場假說」的弱式／半強式／強式比較表：表格列出各形式已反映的資訊，並分別標示技術分析、基本分析與內線消息能否取得超額報酬；「難以取得超額報酬」前綴紅色 ✕、「仍可能取得超額報酬」前綴綠色 ○。桌面版為五欄表格，390px 自動改為卡片堆疊。`renderSectionTable()` 讀取章節的 `table` 欄位，表格支援 `title`、`columns`、`rows` 與 `note`，並以 `data-label` 保留手機版欄位名稱；驗證器新增欄列數、空值與表格內公式檢查。另修正投資學解題與參考解答的 KaTeX 上下標：`\sigma_p^2`、`w_1^2`、`\sigma_1^2`、`\operatorname{Cov}_{12}`、`P_0`、`D_1`、`E_2` 等均標在正確位置，並將 107Q1 投資學長公式與 109Q3 最小變異數公式改為多行 `aligned`，避免 390px 內部橫向溢位。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測 12 個頁面狀態：效率市場表格 5 欄 4 列、手機版 `thead` 隱藏且列為卡片、0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 112,241 項、失敗 0。

2026-10-22 移除全站「第 X 篇」標示：科目頁的篇章分組保留主題名稱與頁碼，但不再顯示「第 N 篇」；章節頁、模型總覽、搜尋索引、首頁與使用說明中的「第 X 篇」字樣一併清除。投資學公式區塊移成獨立頁面 `#/investment/formulas`：投資學首頁新增「投資學公式總表」卡片，樣式與「計算／申論」CTA 一致，整張卡片可點擊，點擊後進入公式頁；原本在投資學首頁的比例分析 32 條與選擇權評價優先順序 7 項改在公式頁顯示，投資學首頁不再直接載入這些表格。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測 27 個頁面狀態，並實際點擊投資學首頁的公式總表卡片：投資學首頁有 1 個公式總表連結、點擊後進入 `#/investment/formulas`、公式頁顯示比例分析與選擇權評價、0 個「第 X 篇」、0 水平溢出、0 console errors、0 `.katex-error`；驗證器新增網站內容「第 X 篇」守門，共 114,349 項、失敗 0。

2026-10-22 新增投資學核心公式庫與技術分析指標：`window.INVESTMENT_FORMULA_LIBRARY` 以 10 類、66 條公式補齊貨幣時間價值、投資報酬與風險、投資組合、CAPM／資產定價、股票評價、債券分析、衍生性商品與 Greeks、風險管理、績效評估與資本結構；`window.INVESTMENT_TECHNICAL_INDICATORS` 以 5 類、50 種指標整理趨勢、動能、波動率與通道、成交量與資金流、支撐壓力與複合指標。每筆資料含 `latex`、`note`、`priority`、`examSkill`、`variables`，技術指標另有 `parameters`、`limitations` 與選填章節連結；公式總表頁新增「投資學核心公式庫」與「技術分析 50 指標」兩區，投資學第 15 章新增「技術指標公式 →」連結。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測 27 個頁面狀態：公式頁 15 個公式分組、116 個優先級標記、503 個 KaTeX 元素，0 水平溢出、0 console errors、0 `.katex-error`；驗證器新增兩份公式庫的欄位、優先級、章節連結與 KaTeX 實編譯檢查，共 114,349 項、失敗 0。

2026-10-22 全站 CTA 卡片一致性檢查：投資學公式總表、總體經濟模型總覽、近二年時事、計算／申論 CTA 均使用同一種整張卡片可點擊的 `subject-written-cta` 樣式；首頁四張科目卡改為整張可點擊，科目卡與考古題首頁 CTA 也統一。總體經濟模型總覽保留「學派演進圖」與「諾貝爾獎年表」兩個次要文字連結。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測 27 個頁面狀態：首頁 4 張科目卡皆為連結、投資學首頁 2 張 CTA、總體經濟學首頁 2 張 CTA＋1 張時事 CTA＋2 個模型索引連結，0 水平溢出、0 console errors、0 `.katex-error`；驗證器 114,349 項、失敗 0。

2026-10-22 將總體經濟學學派演進圖移成獨立頁 `#/macro/evolution`：總體經濟學首頁不再直接渲染完整演進圖，改留一張整張可點擊的 CTA（樣式與其他 CTA 一致），顯示節點數與諾貝爾里程碑數；舊網址 `#/subject/macro?evolution=1` 仍會開啟獨立頁。搜尋索引與模型總覽的次要連結同步改指新頁。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測 31 個頁面狀態：總體經濟學首頁有 1 張演進圖 CTA、獨立頁有 6 階段／10 節點／19 個模型連結／15 個諾貝爾里程碑、舊網址可開啟、0 水平溢出、0 console errors、0 `.katex-error`；驗證器 114,349 項、失敗 0。

2026-10-22 各科目首頁移除「87 題計算／申論」CTA：計算／申論題仍保留在 `#/past-exams/written` 與考古題練習庫，科目首頁只留科目相關 CTA（總體模型總覽、近二年時事、學派演進圖、諾貝爾獎年表、投資學公式總表）。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測：總體經濟學首頁 4 張 CTA、投資學首頁 1 張 CTA、會計與證券法規首頁 0 張計算／申論 CTA，0 水平溢出、0 console errors、0 `.katex-error`；驗證器 114,349 項、失敗 0。

2026-10-22 各節與各章出題統計區分選擇題與申論題：章節列右側改為兩個 span，分別顯示「選擇題 N 題 頻率 X%」與「申論題 N 題 頻率 X%」；本節出處題目區塊同步顯示兩種統計，並列出申論題連結；章節頁本章出題紀錄改為選擇題／申論題兩個總計。章節列下方的「N 個重點」數量列已移除。Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測 33 個頁面狀態，0 水平溢出、0 console errors、0 `.katex-error`；驗證器 114,349 項、失敗 0。

2026-10-22 全站數學式自動 KaTeX 化：`renderWrittenAnswer()` 新增 `autoMathProseToHtml()`／`clauseToTex()`，會把正文、名詞、考試重點、記憶卡、解題策略、參考解答、章節摘要、科目說明、圖表說明與考古題題幹／選項中未標記的數學子句自動轉成 KaTeX；共變數、希臘字母、上下標、百分比、`√`、全形運算子與常見變數（如 `g_Y`、`P_0`、`M_2`）會轉成 TeX，長度超過 240 字元的表格型題幹維持原樣，避免手機版溢出。靜態稽核 4,790 個可轉換子句，KaTeX 編譯 0 失敗；Chrome CDP 在 1280px／390px、深淺主題與 `file://` 實測 33 個頁面狀態，0 水平溢出、0 console errors、0 `.katex-error`；驗證器 114,349 項、失敗 0。

2026-10-22 修正考題題幹破損公式與 KaTeX 字級：修正 7 個含私人使用字元或合併符號的計算／申論題題幹（107Q4 總體、108Q1 會計／總體、109Q3 投資學兩題、114Q1 會計、115Q2 總體），恢復為可讀的生產函數、勞動供給、變異數、避險損益、β 與梭羅成長模型公式；115Q2 梭羅題題幹改為 `\(Y=A L^{\alpha}K^{1-\alpha}\)`，並同步修正各年度解題中的 Solow／Cobb-Douglas 公式為勞動 L、資本 K。行內公式字級由 1em 提高至 1.06em，參考解答公式提高至 1.08em，比例與正式公式提高至 1.04em；部分長公式在 390px 會在公式區內水平滑動，頁面本身無溢出。Chrome CDP 33 個頁面狀態：0 頁面水平溢出、0 console errors、0 `.katex-error`；靜態稽核 4,790 個可轉換子句、0 編譯失敗；驗證器 114,349 項、失敗 0。

2026-10-23 完成 115→107 年考古題批次核對：下載 29 次考試的官方／公開試題與選擇題解答 PDF，先以文字層全量比對 3,710 題選擇題與 348 題計算／申論題，再將公式密集、表格型、低相似度與答案異常頁面轉成 300 dpi 影像逐題目視核對。選擇題答案與證基會公告逐題比對，單一答案題全部一致；多答案題保留官方可接受答案；更正 `107Q4-law-20` 答案 C→A。另修正 `107Q4-macro-written-2` 的 `K_0=1000`→`K_0=100`、`109Q1-macro-written-2` 的 `Md P`→`M^d/P`、`111Q1-macro-written-2` 的 `dY`→`Y_d`、`111Q3-macro-written-1` 的 SRAS／Okun 缺項、`112Q3-macro-written-1` 的 `AK0.5N0.5`→`A K^{0.5}N^{0.5}`、`113Q2-macro-written-2` 的 `dY`／`Md`／`Ms`、`113Q3-investment-written-2`／`-3` 的共變異數下標、`114Q1-macro-written-2` 的 `Α𝐾0.3𝑁0.7`→`A K^{0.3}N^{0.7}`、`114Q2-investment-written-1` 的 `E(rS)`／`σS` 下標，以及 `112Q1-investment-26` 遺失的 `√12`；`111Q2-accounting-28`、`113Q1-accounting-12`、`113Q1-accounting-27` 的 Wingdings 圓圈數字改為 ①–⑤。`107Q2-macro-written-1` 的 `+P`、`108Q1-macro-written-2` 的 `M/P_0`、各表格型題目的數值均確認與原題一致，僅版面被壓平。已同步更新 `107Q4-macro-written-2` 與 `114Q1-macro-written-2` 的章節解題步驟。靜態稽核 4,770 個可轉換子句、0 編譯失敗；33 個全域頁面狀態＋8 個修正題目 390px 狀態，0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 114,357 項、失敗 0。

2026-10-23 計算／申論題改為結構化版型：新增 `site/assets/content-written-layouts.js` 與 `renderWrittenStem()`，題幹不再一律壓成一行。版型支援段落、清單、獨立公式與表格；表格以 `written-table-wrap` 包住，桌面保留欄列，390px 可在表格區內水平滑動，頁面本身不溢出。首批套用 49 個表格／多層資料題，包括 107Q3 現金流量與殖利率表、107Q4 會計財務比率、108Q1 投資學樹狀值、108Q2 銀行資產負債表、108Q3 基金績效、108Q4 會計報表、109Q1 國際收支與每股盈餘、109Q2 機器設備與國民所得帳、109Q3 避險與財務資訊、109Q4 投資組合與比較資產負債表、110Q1 每股盈餘、110Q2 選擇權、掛單與銷售表、112Q1 中央銀行與銀行體系資產負債表、112Q2 殖利率表、112Q3 持股與銀行調節表、113Q1 存貨、113Q2 資產負債表、113Q3 所得分配與財務資料、114Q3 會計報表、115Q1 投資學報酬表與會計權益／存貨／設備表、115Q2 銀行調節表與普通股交易表等。其餘題目以 `splitWrittenStemParagraphs()` 依 `(1)`、`(2)`、`●`、中文序号、句號、分號與「請問／試問」等提問語自動分段；長中文子句不再整段轉成 KaTeX，避免不可換行造成頁面溢出。驗證器新增版型 ID、區塊類型、表格欄列數、清單、公式與文字 KaTeX 檢查；49 個版型題在 390px 實測 0 水平溢出、0 console errors、0 `.katex-error`；33 個全域 QA 狀態同樣 0 水平溢出、0 console errors、0 `.katex-error`；驗證器 117,083 項、失敗 0。

2026-10-23 首頁科目卡預覽清單移除「第 X 章」前綴：四張科目卡只顯示章名與「…共 N 章」，不再顯示「第 1 章」等章號；章節頁與其他章號標示維持不變。以 Chrome headless 檢查 390px 首頁，四張科目卡預覽共 16 個清單項目均無「第 X 章」前綴；驗證器 117,083 項、失敗 0。

2026-10-23 新增全站 3,710 題選擇題逐選項解析：新增 `content-past-exams-explanations.js` 的 `window.PAST_EXAM_EXPLANATIONS`，以官方答案為準，逐題提供 summary 與 A–D 四個選項的正解／非正解理由；練習模式「看答案」、瀏覽模式「顯示答案」與章節解題範例都會顯示。另完成 348 題計算／申論題逐題題意檢核，套用 72 題補強（法規 27、投資學 10、會計 15、總經 20），其餘維持原解答；總體經濟學 `macro-01` 第 4 節新增拉氏物價指數、帕氏物價指數、GDP 平減指數與數量指數的定義及 KaTeX 公式。Chrome CDP 在 1280px／390px、深色主題與 `file://` 實測練習、瀏覽、章節範例、申論題表格與總體公式：0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 147,256 項、失敗 0。

2026-10-23 擴充總經時事至 15 個主題：新增日本安倍三箭與 BOJ 正常化、全球利率政策與中性利率／Taylor rule、2026 世界物價與各國對策、美國公債市場穩定工具與債務管理、美國加密貨幣功能監理與 CLARITY Act 進度、美元穩定幣發行機制與 GENIUS Act；擴充 Fed FOMC 會員／投票制度、2026 年 9 月升息與工具，以及黃金價格驅動因素。每個主題新增官方參考資料連結（共 20 個）；`#/macro-current` 在 390px／1280px 均 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 147,469 項、失敗 0。

2026-10-23 新增 `#/exam-forecast` 考前猜題頁並加入 Header 導覽：總體經濟學 20＋4 題、投資學 20＋4 題、會計學 10 題、證券法規 10 題、6 組跨章節整合、28 條公式、8 項時事指標與三階段準備順序；涵蓋美國公債、Fed、AI、原油、黃金、法國財政、俄烏戰爭、台灣央行與匯率。題目為模擬猜題，不是官方題目；390px／1280px 與 `file://` 均 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 149,112 項、失敗 0。

2026-10-23 將教授命題核心 40 題整合進 `#/exam-forecast`：總體經濟學 20 題、投資學 20 題，涵蓋 Taylor Rule、Phillips Curve、QT、IS-LM-BP、AS-AD、UIP、REER、QTM、DCF、DuPont、PEG、EVA、久期免疫、Merton、TIPS、CAPM、Fama-French、MVP、VaR／CVaR、BSM、期貨避險、Beta 調整、波動率偏斜、Collar、EMH、行為財務與風險平價；另加入 39 條公式、DCF 的 WACC×g 敏感度矩陣與債券久期／凸性敏感度表。全站考前猜題合計 108 題（總體 44、投資 44、會計 10、法規 10），完整解答 108 題；首頁考前猜題區塊維持移除，入口在 Header。390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 150,091 項、失敗 0。

2026-10-23 依方案 B 將考前猜題整併為單一題庫：108 題集中於 `content-exam-forecast.js`，每題加上 `level`（基礎／進階）、`topic`、`type`、相關章節與時事連結；分頁只保留全部／總體／投資／會計／法規，移除「主預測／教授核心」批次。公式整合為 38 條（移除重複的 DCF 終值卡，保留多階段 DCF），並新增 13 個章節進階補給（總體 6、投資 5、法規 2），涵蓋 Taylor、QTM、QT／SOFR、李嘉圖等價、MMT、AI／TFP／人口老化、綠色通膨、REER／J 曲線／三元悖論、CCyB、Fama-French 五因子、風險平價、Merton、TIPS、EVA／MVA、波動率偏斜與 Collar、財報不實與全權委託；全站搜尋也納入 108 題，可直接跳到題目。另修正章節頁窄螢幕的公式與表格溢出。學習單元增至 200、名詞卡 1,310；390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 151,755 項、失敗 0。

2026-10-23 執行方案 2，將 21 組同主題重複題整併為多部分題組：總體 10 組、投資 11 組，題庫由 108 題成為 87 題組／108 個部分（總體 34、投資 33、會計 10、法規 10）；每組保留 Part A／Part B、原有解答 ID 與 `legacyIds`，搜尋舊 ID 仍會開啟對應題組。題組內保留基礎與進階兩種難度，避免重複題在畫面上看起來像不同題目。390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 152,049 項、失敗 0。

2026-10-23 補強法規高頻章節：新增 `content-law-deepdive.js`，為 `law-01` 證交法與 `law-02` 公司法各補 3 節條文導讀與比較表，涵蓋發行／交易／證券商架構、財報與公開說明書、內線交易／操縱市場／短線交易、股東會與董事會、資本與公積、公司治理與關係人交易；同時在章節內標示全國法規資料庫更新日與版本核對提醒。證券法規由 23 節增至 29 節，全站學習單元 206、名詞卡 1,370；390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 152,582 項、失敗 0。

2026-10-23 補強法規第二批高頻章節：新增 `content-law-deepdive-2.js`，為 `law-03` 募發準則、`law-04` 投信投顧法、`law-11` 基金管理辦法、`law-13` 全權委託管理辦法各補 2 節，涵蓋申報生效／補正／資金用途、現金增資與公司債、投信投顧業務界線、許可與廣告、基金募集申贖、投資比例與關係人交易、全權委託契約與保管、三種業務架構比較；每章新增 2 張比較表並標示版本核對日。證券法規由 29 節增至 37 節，全站學習單元 214、名詞卡 1,450；390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 153,322 項、失敗 0。

2026-10-23 補齊剩餘法規章節的輕量速讀卡：新增 `content-law-quickread.js`，為 `law-05` 至 `law-10`、`law-12`、`law-14` 至 `law-21` 共 15 章各補 1 節，重點放在「設置標準 vs 管理規則」、「管理規則 vs 基金管理辦法」、「募集成立前 vs 成立後」、「全權委託管理辦法 vs 操作辦法」、人員資格與個人交易、廣告與績效、境外基金、分析人員獨立性、洗錢與個資等易混淆點。證券法規由 37 節增至 52 節，全站學習單元 229、名詞卡 1,513；390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 153,661 項、失敗 0。

2026-10-23 平衡四科考前猜題覆蓋：會計學與證券法規各新增 5 題，會計加入所得稅、股份基礎給付與員工福利、庫藏股與股票股利、合併報表與非控制權益、資本預算與 WACC；法規加入投信投顧設立與人員、境外基金、交易制度、公會自律與業務行為、證交法責任。四科成為總體 34、投資 33、會計 15、法規 15，合計 97 題組／118 個部分；390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 154,021 項、失敗 0。

2026-10-23 加入路由分包載入與核心 bundle：新增 `bootstrap.js` 與 `content-past-exam-stats.js`，把科目內容合併成 minified core bundle，考古題、逐選項解析、圖表、法規全文、諾貝爾與時事資料分成 bundle。首頁與考前猜題只載入核心約 **1.19 MB**（原本全站約 7 MB JS），章節頁只載入該章的考古題／申論題／解題與對應圖表，考古題頁只載入選擇題題庫，計算／申論頁只載入申論題與版型，逐選項解析再按需載入。bundle 內所有檔案改為平行下載、依插入順序執行，app 最後執行；滑鼠移到內部連結時會 prefetch 目標 bundle；跨 bundle 導覽時載入缺少的 bundle，完成後原地 `hydrateData()` 重新渲染，不再整頁重新載入；若遇到暫時性網路錯誤會自動重試，維持 `file://` 可讀；科目頁使用輕量章節統計，不載入 3,710 題完整題庫。390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 154,272 項、失敗 0。

2026-10-23 將逐選項解析改為按需載入：考古題頁預設只載入最新年度題庫（約 1.56 MB JS，原本 6.03 MB）；選擇全部年度才載入完整 3,710 題（約 3.31 MB），第一次按「看答案」或「顯示答案」時才載入 1.5 MB 解析；已顯示答案或載入失敗時仍有基本說明與「載入完整解析」按鈕。bundle 內平行下載、app 最後執行；`file://` 與 390px／1280px QA 通過；驗證器 154,272 項、失敗 0。

2026-10-23 將章節頁資料縮到單一章節：新增 `build-chapter-data-bundles.js` 產生 `content-chapter-data-<章節>.js`，只包含該章的考古題、申論題與章節解題；另新增 `build-law-article-bundles.js`，法規章節只載入該章的法規全文。一般章節頁由約 4.73 MB 降至 **約 1.4～1.6 MB**，法規章節頁約 **1.6～2.0 MB**（依章節而異）；分章檔案可由建置腳本重新產生，驗證器也檢查分包是否混入其他章節。390px／1280px 與 `file://` QA 通過；驗證器 154,272 項、失敗 0。

2026-10-23 考前猜題新增搜尋與篩選：可依關鍵字、程度、題型與主題即時過濾 97 題組；顯示目前可見題組數，並提供清除篩選。390px 篩選列自動換行，不造成頁面溢出。

2026-10-24 調整總體經濟模型總覽的模型卡版面：桌面版把 SVG 圖與變數說明排成 1:1 的橫向網格（左右各半），27 張章節模型適用；17 組諾貝爾代表模型已移至 `#/nobel` 諾貝爾頁，參數表、圖說、模型式與提醒仍放在下方；900px 以下改為單欄直向堆疊，手機不需要左右並排。390px／1280px 與 `file://` 實測模型卡沒有頁面水平溢出、0 `.katex-error`、0 console errors；章節頁維持原本的上下排列。驗證器 154,710 項、失敗 0。

2026-10-24 重排諾貝爾年表：每一屆改為上下二塊卡片，上方保留原本的屆別、得主、領域、公式與結論，下方以 1:1 排列模型圖與完整變數／參數（900px 以下為單欄）。模型圖上方的屆別晶片改為原地切換按鈕，點選只更新該卡上方的屆別文字與晶片狀態，不變更網址、不捲動頁面；`?year=` 外部連結仍會跳到目標屆別，並改以卡片頂端對齊，避免高卡片被置中後把屆別資料推到畫面上方。390px／1280px 與 `file://` 實測 58 張卡片、58 組 1:1 下方版面、0 重複 SVG ID、0 水平溢出、0 `.katex-error`、0 console errors；驗證器 154,710 項、失敗 0。

2026-10-24 稽核總體經濟模型總覽並補齊學派模型：新增 5 張 inline SVG 與 KaTeX 模型式，分別是供給面 Laffer 曲線、內生成長 AK／Romer、實質景氣循環 RBC、新凱因斯 NKPC／Taylor 規則、開放經濟 Mundell-Fleming IS-LM-BP；既有 22 張模型圖也補上模型式，模型總覽現在有 27 張章節模型圖，每張都有模型定義、變數／參數、限制與 KaTeX 公式；17 組諾貝爾代表模型與 58 屆年表集中在 `#/nobel`，不再重複列於模型總覽。學派演進圖由 19 個模型連結增為 23 個，新增連到 Laffer、RBC、NKPC、Mundell-Fleming 與 AK／Romer。390px／1280px 與 `file://` 0 頁面水平溢出、0 `.katex-error`、0 console errors；驗證器 154,710 項、失敗 0。

2026-10-24 將諾貝爾頁改為 17 組模型模組：不再逐年列出 58 張卡片，而是依 `NOBEL_DATA.groups` 呈現 17 張模組，每組預設第一屆；模組在桌機左右 1:1，左側依序為模型標題／說明、屆別晶片、目前屆別資料與 SVG，右側為 `figcaption` 圖說與 `.nobel-year-model-side` 的變數／參數 details。上方新增年份下拉，改為依 1969–2026 年份排序的單一清單，移除模型分隔列，選項顯示所屬模型與得主；選取後切換所屬模型並捲動到模組。屆別晶片沿用原地切換，`scrollY` 與網址不變。`?year=` 改為反查年份所屬模型、切換該模組並捲動；`?group=` 跳到模型模組，`nobel-group-*` 錨點保留在屆別資料內。390px／1280px 與 `file://` 實測 17 個模組、1280px 左右各 560px、390px 單欄、年份下拉 58 個年份選項＋1 個提示列（0 個 optgroup）、0 重複 ID、0 水平溢出、0 `.katex-error`、0 console errors；驗證器 154,710 項、失敗 0。

2026-10-24 調整諾貝爾年份下拉：移除 17 個模型 `optgroup` 分隔列，改為依 1969–2026 年份排序的單一清單；每個選項顯示「年份 · 所屬模型｜得主」，選取後仍切換所屬模型並捲動。實測 0 個 `optgroup`、58 個年份選項＋1 個提示列、年份由 1969 到 2026 嚴格遞增且不重複、1280px 下拉寬 460px、390px 寬 329px、0 水平溢出、0 console errors；`file://` 正常。

2026-10-24 將「近二年時事 · 總經政策」入口卡片從總體經濟學首頁移到 `#/exam-forecast` 考前猜題頁：卡片放在 hero 與科目分頁之間，連到 `#/macro-current`，hero 只保留「練計算／申論題」按鈕。總體經濟學首頁現在有 3 張 CTA（模型總覽、學派演進圖、諾貝爾模型），0 個 `#/macro-current` 連結；考前猜題頁 1 張時事卡片，點擊後顯示 15 個時事主題。1280px／390px／`file://` 0 水平溢出、0 console errors、0 `.katex-error`；驗證器 154,710 項、失敗 0。

2026-10-24 移除考前猜題 hero 的統計卡、題組數與「練計算／申論題」按鈕：hero 只保留標題、說明與提醒；97 題組等數字仍顯示於科目分頁、篩選列與覆蓋檢查。實測 hero 內 0 個 `.forecast-stats`、0 個 `.forecast-count-note`、0 個 `.forecast-actions`、0 個按鈕；時事卡片仍在 hero 與分頁之間；1280px／390px／`file://` 0 水平溢出、0 console errors、0 `.katex-error`；驗證器 154,710 項、失敗 0。

2026-10-24 考前猜題副標改為單行：移除 `.forecast-hero .lede` 的 880px 上限，讓「總體經濟學 × 投資學 × 會計學 × 證券法規：97 題組（118 個基礎／進階部分）、38 條整合公式、6 組跨章節整合、2 組敏感度分析」在 1200px 以上維持一行；390px 仍自然換行，0 水平溢出。

2026-10-24 為總經時事與考前猜題加入 KaTeX 公式：`#/macro-current` 12 個時事主題新增 26 條公式（含美國對等關稅率與進口價格效果），`#/exam-forecast` 74 個題組新增「本題公式」折疊區塊、共 189 條主題公式；公式來源沿用 38 條整合公式庫，並補充貨幣乘數、黃金機會成本、應收淨額、NPV／WACC 等主題公式。實測 15 個時事卡、12 個公式區塊、74 個題組公式區塊、0 `.katex-error`、0 水平溢出、0 console errors；驗證器 155,522 項、失敗 0。

2026-10-24 將「美國近兩年重大經濟新聞 TOP 20」精準摘要合併至 `#/macro-current` 的 15 個主題：20 則新聞依事件分配到 7 張相關主題卡的「近兩年新聞摘要」區塊（關稅 4、Fed 4、全球利率 3、物價 3、財政／黃金 3、公債 1、AI 2），其餘主題維持原有架構；15 個主題後新增 8 大優先主題與 5 題綜合申論，並補 IMF、Fed 與 White House 參考資料。1280px／390px／`file://` 0 水平溢出、0 `.katex-error`、0 console errors；驗證器 155,837 項、失敗 0。

2026-10-24 修正總經時事頁的導覽歸屬：`#/macro-current` 的麵包屑由「首頁／總體經濟學／重要時事」改為「首頁／考前猜題／重要時事」，hero eyebrow 改為「考前猜題 · 近二年時事」，主要返回按鈕改為「回考前猜題」；另保留「回考古題練習庫」與「練計算／申論題」。1280px／390px／`file://` 0 水平溢出、0 console errors；驗證器 155,837 項、失敗 0。

2026-10-24 將總經時事的新聞摘要改為兩行式：第一行顯示排名、發生時間／類別與主旨標題，第二行顯示簡述；摘要第二行對齊內容欄位，390px 自然換行、頁面 0 水平溢出；0 console errors；驗證器 155,837 項、失敗 0。

2026-10-24 首頁 hero 右欄加寬：`hero-grid` 改為 `minmax(0, 1.28fr) minmax(390px, 0.72fr)`，讓考試資訊卡的「主要科目：總體經濟學、投資學、會計學與證券法規」在 1024px 以上維持單行；1280px 卡片寬 405px、1024px 寬 390px，390px 自然換行，頁面 0 水平溢出；驗證器 155,837 項、失敗 0。

2026-10-24 首頁 CTA 改為橫向 1:1 雙卡：左側維持「用考古題練習庫檢查吸收程度」，右側新增「用考前猜題抓命題方向」，連到 `#/exam-forecast`；兩張卡在 900px 以上並排、等寬等高，900px 以下單欄，390px 卡內改為直向。實測 1280px 左右各 581px、1024px 各 483px、390px 單欄 362px；0 水平溢出、0 console errors；驗證器 155,837 項、失敗 0。

2026-10-24 總經學派演進 CTA 文案改為單一 span：合併原本的說明與節點統計，改成「從古典學派到新制成長，依時間整理主要理論、10 個節點、15 個諾貝爾里程碑、代表模型與提出者。」（48 字，與後一張諾貝爾 CTA 的 48 字接近）；0 水平溢出、0 console errors；驗證器 155,837 項、失敗 0。

2026-10-24 總體經濟學頁三張 CTA 改為橫向 1:1:1：模型總覽、學派演進圖與 17 組諾貝爾模型放在同一個 `subject-cta-grid`；1280px 各 383px、等高 237px，箭頭置於卡片右下；1100px 以下改為單欄，390px 卡內直向。0 水平溢出、0 console errors；驗證器 155,837 項、失敗 0。

2026-10-24 全站 SEO 與 AI 搜尋優化：首頁改用精簡 title／description、canonical、robots、Open Graph 與 Twitter Card，新增 1200×630 `og-cover.png`；head 加入 `WebSite`、`EducationalOrganization`、四科 `ItemList` 與 6 題 `FAQPage` JSON-LD；新增 `robots.txt`、`sitemap.xml`、`llms.txt`，並在 `<main>` 加入無 JavaScript 的靜態摘要。`render()` 會依路由更新 title、meta description、og:title／description 與 twitter:title／description。1280px／390px／無 JS 實測 FAQ 6 題、JSON-LD 4 種類型、4 個 SEO 資源皆 200、0 水平溢出、0 console errors；驗證器 155,837 項、失敗 0。

2026-10-24 方案 A：新增 8 個可索引的靜態落地頁，保留 hash SPA。`site/scripts/build-static-landing-pages.js` 從現有科目、考古題、考前猜題、時事與諾貝爾資料產生 `/subjects/macro/`、`/subjects/investment/`、`/subjects/accounting/`、`/subjects/law/`、`/past-exams/`、`/exam-forecast/`、`/macro-current/`、`/nobel/`，並更新 9 個 URL 的 `sitemap.xml`。每頁含 self canonical、OG／Twitter、`LearningResource`／`BreadcrumbList`／`FAQPage` JSON-LD、章節或主題清單與連回互動版的按鈕；首頁頁尾新增 8 個靜態入口連結。8 頁在 1280px／390px 均 0 水平溢出、0 console errors，JSON-LD 合法；驗證器 155,837 項、失敗 0。

2026-10-24 將方案 A 擴充至全部 73 章：新增 `/chapters/` 章節索引與 73 個章節靜態頁，每頁含章節摘要、各節導讀、名詞速查、考試重點、公式、考古題題數、上一章／下一章、回互動版 CTA、self canonical 與三層 `BreadcrumbList` JSON-LD；科目頁的章節卡改連到靜態章節頁。靜態頁總數 82、sitemap 83 個實體 URL；首頁頁尾新增「73 章索引」。1280px／390px 0 水平溢出、0 console errors，JSON-LD 合法；驗證器 155,837 項、失敗 0。

2026-10-24 新增總體經濟學第 1 章第 1 節的 NFIA 觀念圖（`macro-01#0-2`）：以「GDP＋NFIA＝GNI」橫向等式拆解國外要素所得淨額，左側 GDP 標示境內生產與屬地原則，中間 NFIA 分成「本國居民在國外所得（加項）」與「外國居民在本國所得（減項）」，右側 GNI 標示本國居民所得與屬人原則；下方以臺商海外利潤、外籍移工在臺薪資等例子說明哪些計入 GDP、哪些計入 GNI，並列出 NFIA 正負號規則與 GDP 1,000＋NFIA 20＝GNI 1,020 數例。inline SVG 沿用 `dg-*` 樣式並新增 `dg-label-plus`、`dg-label-minus`、`dg-operator`；1280px／390px、深淺主題與 `file://` 實測 0 頁面水平溢出、0 console errors、0 `.katex-error`；模型總覽增為 28 張總體章節圖，全站 44 張章節教學圖；驗證器 155,869 項、失敗 0。

2026-10-24 計算／申論題頁新增「次別」篩選：`#/past-exams/written` 在年度、科目下方加入與選擇題相同的次別下拉選單，選項依年度連動（全部年度 29 次；各年 3–4 次），並可與年度、科目交叉篩選；摘要改為「N 題 · S 次考試 · 年度 · 科目 · 次別 · 完整參考解答」。同時把年度／科目 chips 包進 `.past-exam-chips`，390px 由一列一顆改為自動換行；直接開啟申論題頁時，科目與次別標籤由 `PAST_EXAMS_WRITTEN` 反推，不再顯示 `law`／`107Q1` 原始代碼。實測 348 題／29 次、115 年 24 題／2 次、115 年＋總體 6 題、115Q1＋總體 3 題；1280px／390px、深淺主題與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 155,869 項、失敗 0。

2026-10-25 改寫 110Q1 投資學第 3 題「歐式選擇權價格影響因素」的參考解答：以 Black–Scholes 歐式買權、賣權公式與 `\(d_1\)`、`\(d_2\)` 定義開頭，加入現貨價格、履約價格、波動性、到期日、無風險利率五因素對買權／賣權的比較靜態表，並逐項說明原因、無股利假設與到期日但書；`content-past-exams-written.js` 與 `content-exam-solutions-110.js` 同步更新，investment-09 章節分包重新產生。1280px／390px、深淺主題與 `file://` 實測公式、表格與 KaTeX 正常，0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 155,947 項、失敗 0。

2026-10-25 重排投資學第 9 章第 3 節「Black–Scholes 定價與 Greeks」：以卡片式結構分成 Delta、Gamma、Vega、Theta、Rho、公式總表與數例 7 張小卡，每張含定義、推導與 boxed 結果；買權、賣權與 d₂ 使用 boxed 公式，d₁ 採 `\((r+\frac{\sigma^2}{2})T\)` 形式；新增 8 列 BS 符號意義表、5 列 Greeks 總表、經濟意義與考試記憶重點，並保留買權賣權平價。新增 Greeks 與 Rho 名詞卡，名詞卡 1,513→1,515；`content-formula-tex.js`、investment-09 靜態頁、科目頁與章節索引同步更新。1280px／390px、深淺主題與 `file://` 0 頁面水平溢出，390px 五張 formula 卡完整顯示，0 console errors、0 `.katex-error`；驗證器 156,509 項、失敗 0。

2026-10-25 新增投資學第 9 章學習重點 3「二項式選擇權定價」：依一期二項式模型整理股價上漲／下跌、買權與賣權到期價值、風險中立機率 q、無套利條件、買權／賣權折現公式與數例（S0=100、K=100、u=1.2、d=0.8、r=5%、Δt=1，C0≈11.95），並加入二項式與 BS 比較表與美式選擇權考試重點；原 BS／Greeks 改為學習重點 4。新增 4 張名詞卡，全站名詞卡 1,515→1,519、學習單元 229→230、投資學 57→58、KaTeX 公式 118→119；同步更新 `content-formula-tex.js`、investment-09 章節分包與靜態頁。1280px／390px、深淺主題與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；驗證器 156,738 項、失敗 0。

2026-10-24 將技術分析 50 指標從投資學公式總表移出，成立獨立頁面 `#/investment/technical`（舊網址 `#/investment/technical-indicators` 亦可開啟）；投資學首頁新增第二張 CTA「技術分析 50 指標」，與公式總表並列。公式總表只保留比例分析 32 條、核心公式 66 條與選擇權評價 7 項，頁尾提供技術分析頁連結；技術分析頁保留 5 類 50 種指標、公式、參數、限制、優先級與章節連結。390px／1280px 與 `file://` 0 頁面水平溢出、0 `.katex-error`、0 console errors；驗證器 154,471 項、失敗 0。

2026-10-24 將投資學公式總表的進階模型拆成三個獨立主題：三項式樹（Trinomial Tree）、蒙地卡羅模擬（Monte Carlo Simulation）與 Heston 隨機波動率模型。三者各自補上模型定義、風險中立評價公式、變數定義、假設與限制，不再合併成單一「理解用途」卡片；選擇權評價優先順序由 5 項增為 7 項、KaTeX 公式由 13 條增為 30 條、變數定義由 36 項增為 54 項。另修正 390px 公式卡片的 grid min-width，長公式只在卡片內水平滑動，不造成頁面溢出；修正公式庫分類說明被整段 KaTeX 化造成的窄螢幕溢出。390px／1280px 與 `file://` 0 頁面水平溢出、0 `.katex-error`、0 console errors；驗證器 154,471 項、失敗 0。

2026-10-23 新增 `build-core-bundle.js`，將核心科目資料包成單一 minified bundle；首頁與考前猜題只需 4 個 JS 請求（bootstrap、core bundle、KaTeX、app），核心 JS 約 1.19 MB。

2026-10-23 完成跨 bundle 原地切換：`bootstrap.js` 在 hash 變更時只載入缺少的 bundle，載入後呼叫 `app.js` 的 `__softRefreshApp()` 重新 hydrate；章節資料以 `CHAPTER_DATA`、年度資料以 `PAST_EXAMS_YEAR_BUNDLES` 註冊，切回已載入的章節或年度仍使用正確資料；全站搜尋可按需載入 3,710 題考古題索引（約 1.5 MB），搜尋結果可直接跳到對應年度題目；考前猜題以 `seriesId` 標記 7 組中度重複題系列；會計科目頁加入 IFRS 18／19 版本查核與金管會連結。390px／1280px 與 `file://` 0 頁面水平溢出、0 console errors、0 `.katex-error`；實測首頁→章節→法規→年度→全部年度→申論題→考前猜題→首頁，`Page.loadEventFired` 僅 1 次；首頁與考前猜題 4 個 JS 請求／約 1.19 MB，年度練習約 1.40 MB，全部年度約 3.15 MB，法規章節約 1.61 MB，申論題頁約 1.74 MB；驗證器 154,272 項、失敗 0。

2026-10-23 將考古題練習庫與申論題頁拆開，並把選擇題再依年度拆分：`/past-exams` 預設只載入最新年度 115 年（約 1.56 MB JS），切換年度時載入對應年度分包；選擇全部年度才載入完整 3,710 題（約 3.31 MB）。`/past-exams/written` 只載入 348 題申論題與版型（約 1.89 MB）。逐選項解析仍維持第一次看答案時才載入。390px／1280px 與 `file://` QA 通過；驗證器 154,272 項、失敗 0。

2026-10-26 修正三項 P0：靜態章節頁公式改以建置時 KaTeX 渲染顯式 `\(...\)`，混合中英公式、名詞與考試重點改用 HTML 上下標或 Unicode 上下標，82 個靜態頁與首頁共 83 頁可見文字與 metadata／JSON-LD 掃描 0 個原始 LaTeX、`^`、`_`；深色主題新增 `--on-accent`、`--on-accent-hover`、`--on-danger`，20 種風格 × 深淺主題 × accent／hover／danger 共 120 組對比 0 失敗，淺色 `--gold` 調整為 `#9a6020`；搜尋面板加入背景 `inert`、Tab／Shift+Tab focus trap、Esc 關閉後焦點回到 `#search-open` 與 `aria-expanded` 同步。axe 4.10.2 掃描靜態章節頁 `investment-09` 深淺主題 1280px／390px、`/chapters/` 深色 390px、首頁深色 1280px 與互動版 `#/past-exams` 深色 1280px／390px 均 0 violations；390px 靜態頁 164 個頁面狀態 0 水平溢出、2,712 個站內連結 0 斷鏈、`file://` KaTeX 字型正常；驗證器 157,257 項、失敗 0。既有互動版長行內公式的 `scrollable-region-focusable` 註記仍待後續處理。

2026-10-26 修正互動版殘留的 `scrollable-region-focusable`：`.inline-math` 預設 `overflow-x: visible`，只有實際內容超出容器的公式才加 `.is-scrollable` 與 `overflow-x: auto`；1–2px 次像素誤差不再產生無法鍵盤操作的假性 scroll container。可捲動公式／表格／圖表動態取得 `tabindex="0"`、`role="group"` 與依內容或鄰近標題產生的 `aria-label`，並以 `:focus-visible` 顯示 2px accent 外框；關閉的 `<details>` 內公式在開啟後由 `toggle` 事件重新量測。`.forecast-formula-math`、`.macro-current-formula-math`、`.diagram-formula`、`.option-formula`、`.formula-library-table .ratio-math` 加上 `overflow-y: clip` 與 `overflow-clip-margin: 6px`，避免 2–4px 的上下標溢出觸發 11–15px 垂直捲軸溝，進而壓縮寬度而被 axe 誤判為橫向可捲動。淺色 paper 的 `--muted`、`--gold` 與投資學 accent 同步調整為 `#5b686b`、`#945a1c`、`#945522`。實測 `#/chapter/investment-09` 與 `#/exam-forecast` 在 1280px／390px、深淺主題、`file://` 與重複 axe 執行皆 0 violations；390px 僅 4 個（investment-09）／5 個（exam-forecast）真正可捲動區域取得焦點，無多餘 Tab stop；鍵盤 ArrowRight 可捲動聚焦公式，表格／圖表容器可聚焦；關閉 details 時不標記、開啟後才標記。靜態 `investment-09` 與首頁深淺主題 1280px／390px 仍為 0 violations，390px 164 個頁面狀態 0 水平溢出，2,711 個站內連結 0 斷鏈，`file://` KaTeX 正常，驗證器 157,257 項、失敗 0，20 種風格 × 深淺 × accent／hover／danger 120 組對比 0 失敗。

2026-10-26 法規章節改為「法條與考古題」：章節重點先依官方條號排序，題目或解答明確引用該條者掛在該條之後；題目與「完整參考解答」皆使用巢狀 `<details>`，預設收合，收合時 summary 只保留「場次 · 題號 · 題型」，第一次展開題目才顯示相關條文與完整題幹，第二次展開解答。選擇題的逐選項解析在展開解答時按需載入 `PAST_EXAM_EXPLANATIONS`；申論／計算題直接顯示章節資料中的完整參考解答。未明確引用本章條號的題目集中在「本章其他考古題」；沒有逐條全文的 law-14–18、law-20、law-21 以「本章考古題」呈現。條號對應會辨識「證券交易法／證交法／證券交易法施行細則／公司法」等前綴，避免把施行細則或公司法的條號掛到證交法同號條文；每題另顯示相關條文連結與「在題庫中開啟題目」。實測 law-01／law-02／law-03／law-14／law-21 在 1280px／390px、深淺主題 axe 0 violations，預設 0 個展開題目、0 個展開解答，390px 0 水平溢出；law-01 共 228 題（56 題掛載、172 題其他）、law-02 279 題（53／226）、law-03 172 題（9／163）；law-01 的 109Q3 題正確掛在施行細則第 5 條並連到證交法第 36 條。（章節題數已於同日後續歸屬修正更新，見下則。）

2026-10-26 總體經濟、投資學、會計學章節考古題比照法規顯示：每一節末尾以「相關考古題」列出該節選擇題，章末新增「本章申論／計算題」列出全部申論與計算題；使用與法規相同的 `law-article-questions` 題目卡與巢狀 `<details>`，收合時只顯示「場次 · 題號 · 題型」，第一次展開題目才顯示完整題幹與選項，第二次展開「完整參考解答」才顯示答案；題目卡本身不連到考古題練習頁，選擇題解析按需載入。52 章共 3,019 題選擇題、340 題申論／計算題；選擇題依 `sourceRefs` 的第一個本章節次掛載，避免同題在多節重複，申論／計算題集中於章末；章節導覽新增「本章申論／計算題」錨點。390px 全 52 章逐頁檢查：題目總數與資料一致、ID 唯一、預設 0 個展開題目／解答、0 水平溢出；52 章在 390px 淺色與 1280px 深色 axe 均 0 violations。法規章節行為維持不變。

2026-10-26 全站預設風格改為 **Apple**：`index.html`、靜態落地頁建置腳本、`mermaid-lab.js` 的預設值與靜態 HTML 的初始 `data-site-style` 都改為 `apple`；仍優先讀取 `analyst-site-style` 與舊鍵 `analyst-pele-style`，既有使用者選擇不被覆寫。Apple 淺色 token 同步調整 `--muted`、`--accent`、`--gold` 為 `#68686d`、`#0066cc`、`#b84300`，讓 muted／accent／gold 在白色、`#f5f5f7`、`#ececee`、accent-soft 與 gold-soft 上皆 ≥ 4.5:1；`.breadcrumb span` 不再對目前頁面套用 0.55 透明度，只有分隔線變淡。重新產生 82 個靜態落地頁，`theme-color` 改為 `#f5f5f7`。實測首頁、law-01、`#/exam-forecast`、靜態 investment-09 在 1280px／390px、深淺主題與預設 Apple 下 axe 0 violations；Apple 淺色 accent／hover／danger 仍在 120 組對比中 0 失敗；390px 164 個靜態頁面狀態 0 水平溢出；驗證器 157,260 項、失敗 0。

2026-10-26 補回四個科目首頁的每章考古題統計，並把選擇題解答改為原位標示：`build-static-landing-pages.js` 新增 `percentText()`，四個靜態科目頁的每章卡加入「選擇題 N 題 · 頻率 X%」與「申論題 N 題 · 頻率 X%」，頻率以該科選擇題／申論題總數為分母；互動版科目頁原有的 `.chapter-exam-stat` 維持不變。選擇題展開「完整參考解答」後，`annotateLawChoiceOptions()` 直接在原 `li[data-law-option]` 顯示 `.law-option-feedback`，正確選項加 `.is-correct`，解答 summary 改為官方答案，不再建立 `.law-answer-body` 或 `.past-exam-analysis` 選項列表；申論／計算題仍以 `.law-answer-body` 顯示完整參考解答。靜態科目頁四頁共 13／16／23／21 章、26／32／46／42 組統計，390px 淺色與 1280px 深色 axe 0 violations、0 水平溢出；互動版四科統計亦為 26／32／46／42 組。選擇題原位解析實測 law-01、macro-01、macro-10、investment-09、accounting-01 與 21 個法規章節、52 個非法規章節：初始 0 個選項說明、0 個解答 body，展開後 summary 顯示官方答案、1 個以上正解高亮、4 項原位說明、0 個重複選項列表；多答案題 CD／BD／BC 與 A–D 均給分共 6 題正常；`file://` 正常；390px／1280px、深淺主題 axe 0 violations；20 種風格 × 深淺主題的選擇題解答元素（正解標籤、選項字母、說明、提示、解答 summary）對比皆 ≥ 4.5:1、axe 0 violations；`.law-question-hint`／`.law-answer-note` 改以 `--ink-soft` 顯示；驗證器 157,260 項、失敗 0。

2026-11-26 精簡部署資產與安全 headers：`.assetsignore` 再排除只供建置的 `content-*.js` 原始檔與 `content-exam-solutions-*.js`（約 2.7MB；runtime bundle 不受影響）；`_headers` 加上 `Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy`、`X-Frame-Options: SAMEORIGIN`、`X-Content-Type-Options: nosniff`，並將 `katex.min.css` 設為 7 天；`check-links.js` 擴充 `srcset` 與 CSS `url()`，目前 2,774 條、0 斷鏈。`verify.sh` 仍約 2.4 秒。

2026-11-26 修正 `108Q2-macro-17` 解析：將 summary 改為計算解析，依 `MPC=0.75`、`t=m=0` 以 KaTeX 呈現 `k_G=1/(1-MPC)=4`、`k_T=-MPC/(1-MPC)=-3`、`k_B=k_G+k_T=1`，並補上速記觀念；390px／1280px 與 `file://` 顯示 7 個換行、0 `.katex-error`、0 水平溢出。

2026-11-26 加入 JS content hash＋長快取：新增 `site/scripts/build-asset-manifest.js`，為 157 個 assets JS 產生 12 字元 SHA-256 manifest；`bootstrap.js` 以 `?v=<hash>` 載入 bundle，`app.js` 的 MiniSearch vendor 同步使用；`_headers` 對 `/assets/*.js` 設 `max-age=31536000, immutable`，`bootstrap.js`／`asset-manifest.js` 保持 revalidate，CSS 仍 revalidate。`file://` 不附加 query，維持可直接開啟；`check-ui.js` 16 組＋搜尋＋404 通過。`verify.sh` 仍約 2.4 秒、內容 195,435、SEO 605、連結 2,714。

2026-11-26 完成 P1／P2／P3 可執行項目：固定 `esbuild@0.28.2`；Cloudflare build 以 `WORKERS_CI_COMMIT_SHA` 設定 `SITE_UPDATED`，讓 sitemap lastmod 使用 commit 日期；新增 `site/_headers`（HTML／JS revalidate、`/version.json` no-store、KaTeX 字型 7 天）與 `site/.assetsignore`（排除 `scripts/`、README、SOURCES）；新增 `check-links.js`（2,714 條站內連結 0 斷鏈）與 `check-ui.js`（Chrome CDP，支援 390／1280、深淺主題、首頁／章節／考古題／複習題／搜尋／404）；`check-live.sh` 擴充首頁、robots、sitemap、核心 bundle、404 與版本檢查；`site/404.html` 改為根路徑資產與不自動導回；`og-cover` 由 294KB PNG 改為 163KB JPEG；關閉 `analysis.solo4study.workers.dev` 與預覽 URL。`verify.sh` 目前約 2.4 秒、內容 195,435 項、SEO 605 項、連結 2,774 條；axe 0 violations；Lighthouse mobile 98／desktop 99，accessibility／best-practices／SEO 皆 100。JS content-hash 已完成；核心 bundle 分科、搜尋索引拆分記於 `documents/performance-backlog.md`。

2026-11-26 部署流程簡化為 Cloudflare Worker：移除 `.github/workflows/pages.yml` 與 GitHub Pages 鏡像，新增根目錄 `wrangler.toml`（`analysis`、`assets.directory = "./site"`、`not_found_handling = "404-page"`）；Cloudflare Workers Builds 的 Build command 已設為 `bash site/scripts/verify.sh`，Deploy command 維持 `npx wrangler deploy`。新增 `site/scripts/write-version.js`、`check-live.sh` 與 `check-js-syntax.js`；`verify.sh` 在通過內容／SEO 驗證後產生 `site/version.json`，`site/version.json` 加入 `.gitignore`。JS 語法檢查由 170 次 `node --check` 改為單一 Node 進程，`verify.sh` 由約 6.3 秒降至約 2.4 秒。正式站建置後以 `bash site/scripts/check-live.sh` 比對 commit；`version.json` 回傳 `main` 與目前 commit，GitHub 只保留 push，不再部署 Pages；GitHub Pages 已停用（Pages API 回 404）。

2026-11-28 補充 `107Q3-macro-written-7` 的期限貼水解答：明確定義 E2／E3／E4 分別為 1、2、3 年後開始的 1 年期預期利率，並把 2／3／4 年期的計算拆成「方程式→兩邊減期限貼水→求解」步驟；移除未渲染的 `**` 粗體。E2=2.5%、E3=2.8%、E4=3.7%，收益曲線結論不變。390px／1280px、深淺主題與 `file://` 正常。

2026-11-28 補齊 `110Q2-macro-24` IS-LM 政府支出乘數題幹：原題缺貨幣市場方程式與參數，依原圖補上 `M/P_0=l(r)+k(y)` 及 `c'`、`t'`、`i'`、`k'`、`l'`；解析改為完整推導 `dy/dg=1/[1-c'(1-t')+i'k'/l']=1/0.44=2.2727≈2.273`，最接近選項 A（2.275），並說明利率上升的排擠效果使乘數小於簡單乘數 2.5。答案維持 A；390px／1280px、深淺主題與 `file://` 正常，搜尋索引同步。

2026-12-04 Header 導覽列斷點改為 `72.5rem`：原本固定 `1160px`，瀏覽器預設字級放大（例如 20px）時導覽項目變寬，1280–1440px 會把右側搜尋／主題／風格按鈕推出畫面並產生水平溢出。改用 rem 斷點後，預設 16px 仍在 1160px 收合，20px 時自動提前到 1450px 收合；`check-ui.js` 新增 `header font scale 20px` 檢查（1280／1440 收合、1460 展開、按鈕不出界、0 溢出）。同時退回特殊情形圖解 1:1 版面調整。

2026-12-04 計算／申論題頁版面與選擇題頁一致：年度／科目篩選留在 `.past-exam-filter-shell`，搜尋框移至右側題卡上方 `.exam-search-detail`，sidebar 移除「題目列表」標題列；搜尋筆數改顯示於科目列右側摘要的 `N/總數`，並移除重複的「完整參考解答」尾註。`check-ui.js` 新增搜尋框位置、sidebar 無標題列、摘要位於科目列與搜尋筆數斷言。1280／390、深淺主題、`file://` 通過；0 水平溢出、0 `.katex-error`。

2026-12-04 考古題 `113Q2-investment-10` 解析改寫：以風險中立定價 \(1/(1+y)^3=(1-P_d)/(1+r_f)^3\) 推導 \(P_d=1-((1.035)/(1.0375))^3\approx0.7212\%\approx0.72\%\)，答案 B；新增 6 個小標、5 個區塊公式與選項陷阱（0.25% 是殖利率差，非違約機率）。`check-ui.js` 新增 `cumulative default probability analysis` 斷言。1280／390、深淺主題、複習頁與 `file://` 目標檢查通過；驗證器 200,992 項、0 失敗（4,259 個行內公式、256 個區塊公式）。

2026-12-04 考古題 `111Q1-investment-15` 解析改寫：保本現值 \(95\%/1.06^2\approx84.55\%\)，選擇權預算 \(100\%-84.55\%=15.45\%\)，參與率 \(15.45\%/12.87\%\approx120.05\%\rightarrow120\%\)，答案 D；修正原摘要 122% 的誤差。新增 6 個小標、3 個區塊公式與選項陷阱；`check-ui.js` 新增 `participation rate analysis` 斷言。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,946 項、0 失敗（4,253 個行內公式、251 個區塊公式）。

2026-12-04 考古題 `112Q1-investment-12` 解析改寫：成交價金 \(15.7\times3{,}000=47{,}100\)；融資 60% 為 \(28{,}260\)，依台灣證券交易所融資融券業務操作辦法千元以下無條件捨去為 \(28{,}000\)；自備款 \(47{,}100-28{,}000=19{,}100\)，答案 A。新增 5 個小標、4 個區塊公式與選項陷阱（18,840 忽略捨去、28,260 是理論融資金額）。`check-ui.js` 新增 `margin payment analysis` 斷言。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,932 項、0 失敗（4,253 個行內公式、248 個區塊公式）。

2026-12-04 總體經濟學新增「第 15 章 總體經濟特殊情形圖解」頁面（`#/macro/special`）：整合 15 個模型組別、21 張 SVG 圖與 21 列對照總表，保留原圖形指令、模型年代、圖形特徵與政策含意；頁面改為每組一 section、每張圖一列，圖右側以直向簡表列出特殊情形、使用模型（年代）、座標軸（橫, 縱）、圖形特徵與政策含意，390px 改為圖下堆疊；下方對照總表維持不變。圖表配色改回原始 HTML 的藍／珊瑚紅／綠／琥珀色（深色主題使用原版亮色版），卡牌與表格維持站內樣式。21 張 SVG 的 viewBox 由 350×190 外擴為 437.5×237.5，原圖約占畫布 80%，四邊留白增加。總經首頁新增全寬 CTA 與 quick-nav 15（首頁與章節頁皆可見），原首頁內嵌區塊移除；靜態 `/subjects/macro/` 同步加入摘要、21 個情形清單與 `#/macro/special` 連結。1280／390、深淺主題、`file://` 與正式站目標檢查：15 組、21 張 SVG／列、21 個右側五列簡表、21 列總表、390px 表格可橫向捲動、0 頁面水平溢出、0 console errors。驗證器 200,914 項、0 失敗；`check-ui.js` 新增 `macro-special-cases`、`macro-special-quick-nav` 與 `checkMacroSpecialLayout`（每圖一列、右側五列簡表）。

2026-12-03 `#/review` 版面調整：搜尋輸入框移到右側 `.review-detail-column`、`#review-detail` 上方，對齊 `#/past-exams` 的 `.exam-search-detail` 版面；搜尋範圍「目前清單／全題庫」移到 `.review-toolbar` 的科目 tabs 右側，按鈕高度 40px、padding 0 14px、字級 0.84rem、圓角 999px，與 `.review-subject-tab` 一致；390px 自動換行，頁面 0 水平溢出。`check-ui.js` 新增 `checkReviewLayout`（1280／390），驗證 input 在 detail column、search shell 在 detail 前、scope 在 toolbar、1280 scope 在 tabs 右側、按鈕尺寸一致。

2026-12-03 考古題 `109Q4-investment-05` 解析改寫：以 \(W=1{,}000\)、0.6 機率賺 40% 得 1,400、0.4 機率賠 20% 得 800，先算 \(U(1{,}400)=\sqrt{1{,}400}\approx37.417\)、\(U(800)=\sqrt{800}\approx28.284\)，再加權 \(E[U(W)]=0.6\times37.417+0.4\times28.284\approx33.76\)，答案 C；並比較 \(U(E[W])=\sqrt{1{,}160}\approx34.06\)，說明凹效用與風險趨避。新增 6 個小標、4 個區塊公式；`check-ui.js` 新增 `expected utility analysis` 斷言（6 小標、4 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,910 項、0 失敗（4,253 個行內公式、244 個區塊公式）。

2026-12-03 考古題 `115Q1-investment-30` 解析改寫：以 Jensen's alpha \(\alpha_p=E(r_p)-[r_f+\beta_p(E(r_m)-r_f)]\) 計算；基金 50% 投資股票 Y、50% 無風險，期望報酬 \(0.5\times12\%+0.5\times6\%=9\%\)、Beta \(0.5\times0.5+0.5\times0=0.25\)，CAPM 要求報酬 \(6\%+0.25\times(12\%-6\%)=7.5\%\)，Alpha \(9\%-7.5\%=1.5\%\)，答案 B；並以股票 Y 單獨 Alpha 3% × 50% 驗證。新增 6 個小標、6 個區塊公式；`check-ui.js` 新增 `Jensen alpha analysis` 斷言（6 小標、6 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,868 項、0 失敗（4,247 個行內公式、240 個區塊公式）。

2026-12-03 考古題 `110Q2-investment-20` 解析改寫：殖利率維持 8% 下，以 \(P_1=P_0(1+y)-C\) 計算一年後價格 \(1,108\times1.08-100=1,096.64\approx1,097\)，答案 B；並以 \(PV(n)=100a_{n,8\%}+1,000(1.08)^{-n}=1,108\) 驗證剩餘年期約 7–8 年，說明溢價債券向面額收斂。新增 6 個小標、4 個區塊公式；`check-ui.js` 新增 `bond roll-down analysis` 斷言（6 小標、4 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,830 項、0 失敗（4,244 個行內公式、234 個區塊公式）。

2026-12-03 考古題 `113Q2-investment-03` 解析改寫：以證券交易稅條例第 2 條的兩級稅率說明普通股與債券換股權利證書均為 3‰；可轉換公司債依第 2 條之 1 暫停徵收（0‰），認售權證與存託憑證屬其他經政府核准之有價證券（1‰），故與普通股不同的為甲、乙、丙，答案 B。新增 5 個小標、2 個區塊公式與稅率比較；`check-ui.js` 新增 `securities transaction tax analysis` 斷言（5 小標、2 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,812 項、0 失敗（4,244 個行內公式、230 個區塊公式）。

2026-12-03 考古題 `107Q3-investment-04` 解析改寫：以 Delta 中立 \(\Delta_{\text{總部位}}=0\) 說明 Short Call 的負 Delta，原本 \(2,000\times0.6=1,200\) 股避險；Delta 升至 0.65 後需 \(2,000\times0.65=1,300\) 股，因此再買 100 股，答案 C。新增 5 個小標、4 個區塊公式與考試記憶；`check-ui.js` 新增 `delta neutral analysis` 斷言（5 小標、4 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,802 項、0 失敗（4,244 個行內公式、228 個區塊公式）。

2026-12-03 考古題 `109Q4-investment-24` 解析改寫：以違約機率 p 建立期望現金流 \(E(CF)=102.5(1-p)+20p\)，以 1% 無風險利率折現 \(100.46=\frac{E(CF)}{1.01}\)，解得 \(p=1.0354/82.5\approx1.26\%\)，答案 A。新增 5 個小標、8 個區塊公式與快速記憶公式 \(p=(CF_{\text{正常}}-P(1+r_f))/(CF_{\text{正常}}-CF_{\text{違約}})\)；`check-ui.js` 新增 `109Q4-investment-24` 斷言（5 小標、8 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,784 項、0 失敗（4,244 個行內公式、224 個區塊公式）。

2026-12-03 考古題 `110Q2-investment-05` 解析修正：原本寫成「債務轉為權益、負債減少」，這其實是可轉換公司債的效果；附認股權證公司債執行認股權時，原公司債仍存續，公司收到現金使資產增加、負債不變、權益增加，因此負債比率（負債÷資產）因分母變大而下降，答案仍為 A。新增 5 個小標、3 個區塊公式（負債比率、負債不變／資產增加、boxed 負債比率下降）與 3 個 KaTeX；`check-ui.js` 新增 `110Q2-investment-05` 斷言（5 小標、3 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,750 項、0 失敗（4,244 個行內公式、216 個區塊公式）。

2026-12-03 考古題 `108Q2-investment-04` 解析改寫：區分附認股權公司債（公司債＋認股權，行使認股權需另付現金，原債券存續）與可轉換公司債（債券與轉換權綁定，轉換時以債券換股票、無現金流入、債券消滅）。以會計恒等式說明：附認股權行使後資產、淨值、股數均增加；可轉換轉換後資產不變、負債減少、淨值與股數增加。因此題目問「二者均使」時，甲不成立，乙、丙成立，答案 C。新增 5 個小標、1 個區塊公式與 1 個 KaTeX；`check-ui.js` 新增 `108Q2-investment-04` 斷言（5 小標、1 區塊公式）。1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,736 項、0 失敗（4,244 個行內公式、213 個區塊公式）。

2026-12-02 考古題 `114Q1-investment-28` 解析改寫：以 IMM 指數報價（100 − 年化貼現收益率）說明 T-bill 期貨，補上合約價格換算、每基點 25 美元、報價與利率反向、解題邏輯、各選項分析與記憶句；以報價 96.00→97.00、100 個基點 × 25 美元＝2,500 美元試算。新增 7 個小標、2 個區塊公式與 10 個 KaTeX，說明預期利率下降 → 報價上升 → 買進（做多）T-bill 期貨。`check-ui.js` 的 `checkPastExamAnalysis` 改為可傳入題目與預期內容，新增 `114Q1-investment-28` 斷言（7 個小標、2 個區塊公式、10 個 KaTeX、0 顯示溢出）；1280／390、深淺主題、複習頁與 `file://` 通過；驗證器 200,730 項、0 失敗（4,244 個行內公式、212 個區塊公式）。

2026-12-02 投資學 `investment-09` 新增「學習重點 4：選擇權二項式定價模型與避險」：以複製投資組合 \(nS_u-C_u=nS_d-C_d\) 推導避險比率 \(n=(C_u-C_d)/(S_u-S_d)=(C_u-C_d)/[S_0(u-d)]\)，說明 \(n\) 就是二項式 Delta、買權 \(0\le n\le1\)／賣權 \(-1\le n\le0\) 的符號意義，並由無風險組合 \(nS_0-C_0=e^{-r\Delta t}(nS_u-C_u)\) 回推 \(C_0=e^{-r\Delta t}[qC_u+(1-q)C_d]\)。以第 3 節同一組數據實算 \(n=0.5\)、兩狀態組合價值 40、\(C_0\approx11.95\)，另加入 Call／Put 複製組合與 Delta 對照表、動態避險與考試重點。原「Black–Scholes 定價與 Greeks」改為學習重點 5，相關圖表 key 由 `investment-09#3*` 移至 `investment-09#4*`；新增 6 張名詞卡，投資學增為 68 個學習重點、全站 246 個學習單元、1,835 張名詞卡、128 個 KaTeX 公式。`check-ui.js` 新增 `investment-09-binomial-hedging` route 與 content 斷言（135 個 KaTeX、13 個 fbox）；1280／390、深淺主題、`file://` 與靜態章節頁皆 0 `.katex-error`、0 水平溢出；驗證器 200,704 項、0 失敗。

2026-12-02 新增 `specs/007-question-bank-single-source/spec.md`，將題庫單一來源寫入正式資料契約：同一題的題幹、選項、答案與解析只能有一份正式來源；`#/review` 以 `examQuestionMap` 與 `PAST_EXAM_EXPLANATIONS` 即時反查，複習清單只保存題目識別與加入時間，不保存 `analysis`／`stem`／`options`／`answer` 快照；舊 IndexedDB 紀錄的內容欄位必須忽略，不得要求使用者清除複習清單。規格同步要求新入口使用共用查詢、搜尋索引由題庫建置、`check-ui.js` 保留 `review analysis` 回歸檢查。`documents/architecture.md` 第 5 節新增對應單一來源規則。

2026-12-02 複習題 109Q4 投資學第 20 題修正為單一來源：複習清單不再保存 `analysis` 快照，`#/review` 的選項分析、題幹、選項與答案改為每次從 `PAST_EXAM_EXPLANATIONS`／`examQuestionMap` 即時讀取；舊有 IndexedDB 紀錄中的舊版解析不再顯示。新增 `check-ui.js` 的 `review analysis` 斷言（1280／390、深淺主題），確認 2 個小標、6 個區塊公式、15 個 KaTeX、舊摘要不再出現、0 `.katex-error`、0 水平溢出。`file://` 與正式站皆通過；驗證器 200,347 項、0 失敗。

2026-12-02 考古題 109Q4 投資學第 20 題解析改寫：選項分析摘要改為「通則（改用 \(E(R_p)\) 表示）」與「捷徑」兩段，先以 \(E(R_p)-Z\sigma_p=-L\) 建立常態分配下的虧損限制式，再以股票單獨投資的 5% 分位數 \(12-1.65\times25=-29.25\%\) 與定存 \(2\%\) 的加權平均 \(-29.25(1-x)+2x=-18\) 解得 \(x=36\%\)；補上「分位數對 \(x\) 線性，可直接加權平均」的成立理由。`renderPastExamAnalysisBody()` 新增 `##` 小標、`$$` 區塊公式與多段落支援，摘要區由 `<p>` 改為可容納標題與區塊公式的容器；同步新增 `past-exam-109Q4-investment-20` UI 斷言與 `analysis` 欄位的 KaTeX 實編譯檢查。1280／390 與深淺主題實測 2 個小標、6 個區塊公式、15 個 KaTeX、0 `.katex-error`、0 頁面水平溢出；驗證器 200,347 項、0 失敗（4,177 個行內公式、210 個區塊公式）。

2026-12-01 投資學 `investment-04` 學習重點 5 新增「三、借貸利率不同時的拗折 CML」：以 \(R_B>R_F\) 的三段結構說明貸出直線 \(R_F\to M_1\)（斜率 0.75）、100% 自有資金沿效率前緣 \(M_1\to M_2\)、以及 \(M_2\) 以後以 \(R_B=6\%\) 借入的較平緩直線（斜率 0.375）；例題 \(M_1=(4\%,6\%)\)、\(M_2=(16\%,12\%)\)。新增 `investment-04#4-2` 教學圖（依教材數值按比例繪製的 \(\sigma\)—\(E(R)\) 座標、虛線理想 CML），附圖說、5 個變數、3 個參數與示意提醒；CML 學習重點增為 16 張名詞卡、11 條考試重點、5 個 subsections。全站 1,829 張名詞卡、投資學教學圖 23 張、章節教學圖 69 張。1280／390 與 `file://` 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-04-kinked-cml` 斷言，驗證器 200,289 項、0 失敗。

2026-12-01 投資學 `investment-04` 補上 CAL、CML、SML 三張教材 SVG 教學圖：`investment-04#3`（CAL 配置線：R_f、風險組合 P、C(y=0.5)、貸出與借入槓桿）、`investment-04#4`（CML 與效率前緣切點 M、σ_M 與無效率組合）、`investment-04#5`（SML 的 R_f、M(β=1)、A 低估 α>0、B 高估 α<0 與 Alpha 垂直距離）。三張圖分別以 `diagramKey` 綁定在「CAL 的設定與方程式」「從 CAL 到 CML：切點組合」「Jensen's alpha 與高低估判讀」子區塊，顯示於公式下方並附圖說、變數表、參數表與示意提醒；`validate-content.js` 的 `diagramKey` 檢查擴充為同時解析總體、投資學與會計學教學圖。投資學教學圖增為 22 張、全站章節教學圖 68 張。1280／390 與 `file://` 實測三張圖正常渲染、0 水平溢出；驗證器 200,064 項、0 失敗。

2026-12-01 投資學 `investment-04` 依 CAL・CML・SML 教材重構為三個學習重點：學習重點 4「CAL（資本配置線）」、學習重點 5「CML（資本市場線）」、學習重點 6「SML（證券市場線）」，以 CAL → CML → SML 的順序取代先前的單一比較單元。CAL 涵蓋配置比例 \(y\)、\(E(R_C)=R_f+y[E(R_P)-R_f]\)、\(\sigma_C=y\sigma_P\)、夏普斜率、效用最大化 \(y^*=(E(R_P)-R_f)/(A\sigma_P^2)\) 與借貸槓桿例題；CML 涵蓋切點組合、市場組合、兩基金分離定理、\(E(R_p)=R_f+[(E(R_M)-R_f)/\sigma_M]\sigma_p\)、效率組合 \(\beta_p=\sigma_p/\sigma_M\) 與 CML／SML 比較表；SML 涵蓋 \(\beta_i=\operatorname{Cov}(R_i,R_M)/\sigma_M^2\)、CAPM 方程式、Jensen α、SML 高低估判讀表與隨堂練習（\(y^*=0.625\)）。新增 30 張名詞卡（淨增 20）、23 條考試重點、4 張表格與 16 個 boxed 公式；投資學增為 67 個學習重點、全站 245 個學習單元、1,823 張名詞卡。1280／390 與 `file://` 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 改為 `investment-04-cal`／`investment-04-cml`／`investment-04-sml` 三個斷言，驗證器 199,959 項、0 失敗。

2026-12-01 投資學 `investment-04` 新增「學習重點 4：CAL、CML 與 SML 的比較」：以 5 個 subsections 說明三條線的定義與角色、CAL／CML／SML 六列核心差異比較表、CAL 與 CML 的切點關係與夏普比率例題（\(R_f=2\%\)、\(E(R_m)=10\%\)、\(\sigma_m=20\%\)，斜率 0.4）、CML 與 SML 的風險指標差異（CML 用總風險 \(\sigma\)、SML 用系統風險 \(\beta\)，\(\beta_p=\sum_i w_i\beta_i\)）、SML 高低估與 Alpha 判讀表（\(\beta=1.2\) 要求 11.6%、實際 13% 得 \(\alpha=+1.4\%\)）。新增 10 張名詞卡、8 條考試重點、2 張表格與 9 個 boxed 公式；投資學增為 65 個學習重點、全站 243 個學習單元、1,803 張名詞卡。1280／390 與 `file://` 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-04-cal-cml-sml` 斷言，驗證器 199,414 項、0 失敗。

2026-12-01 投資學 `investment-05` 學習重點 4 依 APT 教材全文重寫：新增 7 個 subsections，涵蓋 Ross 1976 核心概念、\(E(R_i)=R_f+\sum_k\beta_{ik}\lambda_k\)、報酬產生過程 \(R_i=E(R_i)+\sum_k\beta_{ik}F_k+\varepsilon_i\)、四項假設、零成本零風險套利機制、Chen-Roll-Ross 總體因子表、Fama-French 規模／價值／動能因子、APT 與 CAPM 五列比較表、優缺點與四項實務應用。學習重點 4 增為 14 張名詞卡（淨增 6 張）、11 條考試重點與 3 張表格；全站名詞卡增為 1,793 張。1280／390 與 `file://` 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-05-apt` 斷言，驗證器 199,066 項、0 失敗。

2026-12-01 投資學 `investment-05` 學習重點 1 將 Beta 推導改寫為市場模型與邊際風險貢獻兩條主線：市場模型 \(R_p=\alpha_p+\beta_pR_m+\epsilon_p\) 以共變異數展開 \(\operatorname{Cov}(R_p,R_m)=\beta_p\sigma_m^2\)，並連結 OLS 斜率；邊際風險貢獻以 \(\partial\sigma_m^2/\partial w_p=2\operatorname{Cov}(R_p,R_m)\)、連鎖律與標準化得到 \(\beta_p=\operatorname{Cov}(R_p,R_m)/\sigma_m^2\)，另註明 \(wR_p+(1-w)R_m\) 預算限制式會多出 \(-2\sigma_m^2\) 項。新增「六、財工意義」說明特徵線斜率與 \(\sigma_p^2=\beta_p^2\sigma_m^2+\sigma_{\epsilon_p}^2\) 風險拆解；學習重點 1 增為 6 個 subsections、2 張名詞卡（市場模型、邊際風險貢獻）；全站名詞卡增為 1,787 張。1280／390 與 `file://` 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 斷言提高為 20 個 KaTeX／16 個 fbox，驗證器 198,824 項、0 失敗。

2026-12-01 投資學 `investment-05` 學習重點 1 新增 CAPM 九項基本假設：以「投資人行為假設（第 1–5 項）」與「市場環境假設（第 6–9 項）」兩個 subsections 整理風險趨避、平均數－變異數準則、同質預期、單一投資期間、價格接受者、無風險資產、無摩擦市場、資訊免費與所有資產可交易；第三個 subsection 以 \(E(R_i)=R_f+\beta_i[E(R_m)-R_f]\) 與 \(\beta_i=\operatorname{Cov}(R_i,R_m)/\operatorname{Var}(R_m)\) 收束推導，並說明 Black 零貝塔 CAPM、ICAPM 與 Fama-French 三因子各自放寬哪一項假設。學習重點 1 增為 5 個 subsections，新增 8 張名詞卡與 6 條考試重點；全站名詞卡增為 1,785 張。1280／390 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-05-capm-assumptions` 斷言，驗證器 198,720 項、0 失敗。

2026-12-01 投資學 `investment-05` 新增「學習重點 7：投資組合殘差變異數公式」，並將原「學習重點 7：單因子模型 R² 與非系統風險」順延為學習重點 8：從 \(e_p=\sum_i w_ie_i\) 與雙重求和一般式 \(\sigma_{e_p}^2=\sum_i\sum_j w_iw_j\sigma_{e_ie_j}=\mathbf{w}'D\mathbf{w}\) 出發，說明殘差互不相關時 \(D\) 為對角矩陣、化簡為 \(\sum_i w_i^2\sigma_{e_i}^2\)，等權重時 \(\overline{\sigma_e^2}/N\)；再連到總變異數、多因子系統項 \(\mathbf{b}_p'\Sigma_F\mathbf{b}_p\)，並以三檔股票 \(w=(0.5,0.3,0.2)\)、\(\sigma_e=(20\%,15\%,10\%)\) 驗證 \(\sigma_{e_p}^2=0.012425\)、\(\sigma_{e_p}\approx11.15\%\)。6 個 subsections、17 個 boxed 公式、6 張名詞卡、6 條考試重點與記憶句。投資學增為 64 個學習重點、全站 242 個學習單元、1,777 張名詞卡、127 組公式；首頁、llms.txt、投資學靜態頁與 `validate-content.js` 計數同步。1280／390 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-05-portfolio-residual-variance` 斷言，並把 R² 斷言改到 `section=8`；驗證器 198,659 項、0 失敗。

2026-12-01 投資學 `investment-05` 新增「學習重點 7：單因子模型 R² 與非系統風險（考試精簡版）」（其後順延為學習重點 8）：以模型 \(R_i=\alpha_i+\beta_iR_m+e_i\) 與假設 \(\operatorname{Cov}(R_m,e_i)=0\) 推導總風險 \(\sigma_i^2=\beta_i^2\sigma_m^2+\sigma_{e_i}^2\)，再以判定係數 \(R_i^2=\beta_i^2\sigma_m^2/\sigma_i^2\) 與非系統風險比例 \(1-R_i^2=\sigma_{e_i}^2/\sigma_i^2\) 說明兩者互補；4 個 subsections、1 張 5 列名詞對照表、10 個 boxed 公式、5 張名詞卡、4 條考試重點與記憶句。以 \(\beta_i=1.4\)、\(\sigma_m^2=0.09\)、\(\sigma_{e_i}^2=0.10\) 驗證 \(R_i^2\approx0.6382\)、\(1-R_i^2\approx0.3618\)。投資學增為 63 個學習重點、全站 241 個學習單元、1,771 張名詞卡、126 組公式；首頁、llms.txt、投資學靜態頁與 `validate-content.js` 計數同步。1280／390 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-05-r-squared` 內容斷言，驗證器 198,352 項、0 失敗。

2026-12-01 投資學 `investment-05` 新增「學習重點 6：APT、Fama-French 與 Barra 多因子模型比較」：以 1 張 6 列 × 4 欄比較表整理英文全名、名稱由來、提出時間、核心數學公式、變數白話翻譯與數學運算方向；另以「三個公式背後的數學演進」說明 APT 的 \(\sum\beta_{ik}\lambda_k\)、Fama-French 的 SMB＋HML、Barra 的 \(\mathbf{r}=\mathbf{X}\mathbf{f}+\mathbf{u}\)。新增 7 張名詞卡、4 條考試重點與記憶句。投資學增為 62 個學習重點、全站 240 個學習單元、1,766 張名詞卡；首頁、llms.txt、投資學靜態頁與 `validate-content.js` 計數同步。1280／390 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-05-multifactor-comparison` 內容斷言（8 個 KaTeX），驗證器 198,057 項、0 失敗。

2026-11-29 投資學 `investment-17` 新增「學習重點 4：M² 測度（Modigliani–Modigliani Measure）」：以 8 個 subsections 說明動機、符號、調整風險與權重、調整後報酬、M² 定義、與夏普比率關係、數值範例與重點整理；5 個 boxed KaTeX 公式（\(w=\sigma_M/\sigma_P\)、\(r_{P^*}\)、\(M^2\)、\(M^2=\sigma_M(S_P-S_M)\)、範例結果）與 4 列重點表；新增 5 張名詞卡、4 條考試重點與記憶句。投資學增為 60 個學習重點、全站 238 個學習單元、1,747 張名詞卡；首頁、llms.txt、投資學靜態頁與 `validate-content.js` 計數同步。1280／390 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-17-m2` 內容斷言（15 個 KaTeX、4 個 fbox），驗證器 197,321 項、0 失敗。

2026-11-29 投資學 `investment-17` 新增「學習重點 3：資訊比率（IR）— 考試精簡版」：以 7 個 subsections 整理定義、公式、計算步驟、4 期計算範例（資料表＋計算）、判讀與重點提醒；主公式與範例結果以 boxed KaTeX 垂直堆疊，範例表含 \(R_p\)、\(R_b\)、\(d_t\)、\(d_t-\bar d\)、\((d_t-\bar d)^2\) 六欄；新增 5 張名詞卡、4 條考試重點與記憶句。投資學增為 59 個學習重點、全站 237 個學習單元、1,742 張名詞卡；首頁、llms.txt、投資學靜態頁與 `validate-content.js` 的計數同步更新。1280／390 實測 0 `.katex-error`、0 水平溢出、表格可橫向捲動；`check-ui.js` 新增 `investment-17-ir` 內容斷言（15 個 KaTeX、2 個 fbox），驗證器 197,072 項、0 失敗。

2026-11-29 重寫 `108Q3-investment-written-3`（投資學 108 年第 3 次第 3 題）參考解答：改採 BHB 三分解，資產配置貢獻 \(=(w_p-w_b)R_b\)、證券選擇貢獻 \(=w_b(R_p-R_b)\)、交互效果 \(=(w_p-w_b)(R_p-R_b)\)；配置合計 +0.55%、選擇 +1.05%、交互 +0.35%，合計 +1.95%。新增整體績效、配置、選擇、交互、彙總、結論與補充共 7 個 answer block、4 張表；原 `w_p` 選股分解（+1.40%）保留在補充說明。`content-exam-solutions-108.js` 的投資學 investment-17 解題步驟同步改為新分解，`content-chapter-data-investment-17.js` 重新產生。1280／390 實測 0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 `investment-108Q3-attribution` 內容斷言，驗證器 196,833 項、0 失敗。

2026-11-29 `#/review` 複習題科目 tabs 改為原地切換，比照 `#/past-exams` 的篩選行為：`selectReviewSubject()` 不再呼叫整頁 `render()`，只更新被點選 tab 的 `is-active`／`aria-pressed`，再以 `updateReviewSearchDom()` 更新 sidebar、detail 與搜尋狀態；`.page`、`.review-subject-tabs`、`.review-search-shell`、`#main` 子節點與捲動位置都保持不變。搜尋中使用「全題庫」時仍會依科目重新過濾結果；無搜尋時切換科目只更新目前清單與右側題目。實測 1280／390 從「全部」切到「總體經濟學」再切回，page／tabs／search DOM 身分不變、scrollY 不變、active 只有 1 個、`aria-pressed` 正確、0 水平溢出。`check-ui.js` 的 review search scope 檢查新增原地切換與 scroll 保留斷言，60 組與 `verify.sh` 196,774 項通過。

2026-11-29 `#/past-exams` 選擇題頁比照計算／申論題新增全域解答開關：hero actions 右側新增 `.btn`「開啟解答」，練習模式會展開目前題的答案、選項解析與「收合答案」，切換下一題或側欄題目仍保持解答模式；題目瀏覽模式會同步展開當頁 20 張題卡的答案，工具列的「展開全部答案」改為共用同一狀態並顯示「收起全部答案」。再按 hero 按鈕會清空 `answersOpen`、`browseAll` 與 `browseRevealed`，全部回到收合。按鈕以 `margin-left:auto` 靠右，字級、padding、高度、底色與邊框皆比照左側「熱門題型排行」；1280／390 實測同高同色、0 水平溢出，練習模式與瀏覽模式皆可開啟／收合。`check-ui.js` 的 practice sidebar 檢查新增初始 label／aria-expanded、樣式等同左側按鈕、練習題與新選題保持解答、瀏覽題卡同步、收合後全部隱藏等斷言，60 組與 `verify.sh` 196,774 項通過。

2026-11-29 `#/past-exams/written` 新增全域解答開關：hero actions 右側新增 `.btn`「開啟解答」按鈕，按下後將全部 348 題加入 `writtenState.open`，目前題卡與之後選取的題目都直接顯示參考解答，按鈕改為「收合解答」並設 `aria-expanded="true"`；再按一次清空 `open`，題卡回到「顯示參考解答」。按鈕使用 `margin-left: auto` 靠右，字級、padding、高度、底色與邊框皆比照左側「熱門題型排行」的 `.btn`；390px 仍與左側按鈕同高且 0 水平溢出。原本預設自動展開改為預設收合，deep link `?question=` 仍會展開指定題；每題的「顯示／收起解答」按鈕保留，可與全域模式並用。`check-ui.js` 新增初始收合、開啟後目前題與新選題皆展開、收合後全部隱藏、按鈕 label／aria-expanded 與樣式等同左側按鈕的斷言，60 組與 `verify.sh` 196,774 項通過。

2026-11-29 新增全站設計規範 `specs/006-site-design/spec.md`，將 `no-entry-animation` 寫入正式設計契約：class 只能加在 `.page`，由 `render()` 在站內路由連結點擊後加上；`.page.no-entry-animation > *` 必須 `animation: none`、`opacity: 1`、`transform: none`，且不得用 `display:none`／`visibility:hidden` 隱藏內容；class 為一次性狀態、不持久化，靜態頁不套用；搭配 `scrollPageToTopInstant()` 立即回頂，`data-scroll-to` 與 `preventDefault()` 點擊不得誤設。規範也明定預設 `rise-in 420ms`、搜尋面板 220ms、quick nav tooltip 100ms、`prefers-reduced-motion` 與 390／1280 驗證要求。`documents/architecture.md` 新增 4.2 節說明實際流程，`check-ui.js` 的 quick nav／header nav no-flicker 檢查列為驗收條件。

2026-11-29 header 導覽切換改為無閃爍：`app.js` 的點擊攔截由 `.subject-quick-nav a` 擴大到所有站內 hash 路由連結 `a[href^="#/"]`，涵蓋 header、品牌首頁、快速章節導覽、章節卡與 footer；改用 document bubble listener 並檢查 `event.defaultPrevented`，讓章節目錄 `data-scroll-to` 這類原頁捲動連結不會誤設標記。符合條件的路由切換會讓新 `.page` 加上 `no-entry-animation`，停用 `rise-in` 淡入／位移，並以 `scrollPageToTopInstant()` 立即回到頁首。實測 1280／390 從章節頁捲到 scrollY 700 後點 header「投資學」：新頁 `animation-name` 為 `none`、`opacity` 全程 1、`scrollY` 立即 0、無平滑捲動影格、header「投資學」`aria-current="page"`、0 水平溢出。`check-ui.js` 新增 header nav no-flicker 檢查，60 組與 `verify.sh` 196,774 項通過；規格更新為 `specs/005-navigation-no-flicker/spec.md`。

2026-11-29 快速章節導覽 tooltip 改為 100ms 自訂提示：移除 `.subject-quick-nav-num` 的原生 `title`（滑鼠移過約 0.1 秒就彈出瀏覽器提示），改為 `data-tooltip`＋`assets/quick-nav-tooltip.js`。滑鼠 hover／鍵盤 focus 後延遲 100ms 才顯示單一固定定位 tooltip，內容為完整章名；tooltip 會依按鈕位置置中、限制在 viewport 內，長章名自動換行，`pointerout`／`focusout`／scroll／resize 立即隱藏。章名仍保留在 `aria-label`；SPA 與靜態 `/subjects/<slug>/`、`/chapters/<slug>/` 同步套用。實測 1280／390 的 05 按鈕 40ms 時 tooltip 尚未出現、200ms 後顯示「第 5 章 中央銀行與銀行業」，移出後隱藏；390px 的法規第 20 章長標題可換行且不超出 viewport。`check-ui.js` 新增 quick nav 不得有 `title`、`data-tooltip`／`aria-label` 數量完整，以及 100ms 延遲、viewport 內定位與移出隱藏斷言，60 組與 `verify.sh` 196,774 項通過。

2026-11-29 移除四科章節頁標題上方的 eyebrow：`#/chapter/<id>` 的 `.chapter-head` 不再輸出「科目 · 部分 · 第 N 章」小字，章節標題 `<h1>` 直接成為章首第一個元素；靜態 `/chapters/<slug>/` 的 `.landing-hero` 同步移除「科目 · 第 N 章」eyebrow。首頁、科目頁、考古題與考前猜題等其他頁面的 eyebrow 不受影響。實測總體、投資、會計、法規章節頁在 1280／390 的 `.chapter-head .eyebrow` 皆為 0、h1 正常、0 水平溢出；`check-ui.js` 新增 chapter 路由不得有 `.chapter-head .eyebrow` 斷言，60 組與 `verify.sh` 196,774 項通過。

2026-11-29 快速章節導覽改為無閃爍切換：點擊 `.subject-quick-nav` 章號時，`app.js` 在 render 前標記下一頁，讓新的 `.page` 加上 `no-entry-animation`，以 `animation: none`／`opacity: 1`／`transform: none` 停用 `rise-in 420ms` 淡入與位移；路由變更改用 `scrollPageToTopInstant()`，以 `scroll-behavior: auto`＋強制 reflow＋`scrollTo(0,0)` 立即回到頁首，不再從目前位置平滑捲動。修飾鍵／中鍵點擊與同 hash 點擊不會標記，非快速導覽連結仍保留原本進場動畫；冷啟動分包未載入時仍允許顯示 route loader。實測 `#/chapter/macro-01` 於 scrollY 700 點 `02`：新頁 `animation-name` 為 `none`、`opacity` 全程 1、`scrollY` 立即 0、無中間捲動影格、active 為 `02`；390／1280 0 水平溢出。`check-ui.js` 新增 quick nav no-flicker 回歸檢查（2 個 viewport），60 組與 `verify.sh` 196,774 項通過；規格見 `specs/005-navigation-no-flicker/spec.md`。

2026-11-29 快速章節導覽下方間距改為 0，並在頁尾前保留 30px 緩衝：`.subject-quick-nav` 的 `margin` 由 `0 0 22px` 改為 `0`，科目頁與章節頁的導覽列直接貼齊 hero／章首的內距；`.site-footer` 加上 `margin-top: 30px`，讓科目頁最後的「提示」區塊與頁尾不會直接相連。實測 1280／390 的 quick nav computed `margin-bottom` 為 `0px`、頁面內容底端到 footer 頂端為 30px、0 水平溢出；`check-ui.js` 新增 quick nav 下方 margin 與 footer `margin-top` 斷言，60 組與 `verify.sh` 196,774 項通過。

2026-11-29 取消全站分頁容器的上下 padding：`.page` 由 `54px 0 88px` 改為 `0`，390px 的 `padding-top: 34px`／`padding-bottom: 62px` 同步移除；靜態頁 `.landing-page` 由 `34px 0 10px` 改為 `0`；`.past-exam-page`、`.macro-current-page`、`.written-page`、`.forecast-page`、`.review-page` 的頁面頂端 padding 與 520／560／680px 的媒體查詢覆寫一併移除，`.seo-fallback` 也改為 `0`；保留原本的水平寬度與 `margin: 0 auto`。實測首頁、科目頁、章節頁、考古題、申論題、複習、考前猜題、時事頁與靜態科目／章節頁在 1280／390 的 computed `padding-top`／`padding-bottom` 皆為 0，0 水平溢出；`check-ui.js` 新增所有 route 的 `.page` 上下 padding 必須為 `0px` 斷言，60 組與 `verify.sh` 196,774 項通過。

2026-11-29 四科科目首頁與章節頁新增「快速切換章節」nav：`#/subject/macro`、`#/subject/investment`、`#/subject/accounting`、`#/subject/law` 的 hero 上方，以及各章節頁的章首上方，新增科目首頁按鈕與該科各章數字按鈕；總體經濟學 14 個、投資學 16 個（保留缺 12）、會計學 23 個、證券法規 21 個。原 `section` 改為語意化的 `nav`，移除可見「快速切換章節」文字與科目／章節頁 breadcrumb，只保留按鈕列；科目首頁按鈕只在科目頁以 accent 標示，章節頁只有目前章號 `is-active` 有顏色，其餘按鈕保持中性。數字按鈕使用兩位數、`title`／`aria-label` 顯示完整章名；章節頁目前章號另有 `aria-current="page"`。390px 自動換行、0 水平溢出。`site/scripts/build-static-landing-pages.js` 同步在四個 `/subjects/<slug>/` 與全部靜態章節頁產生相同快速導覽。`check-ui.js` 新增四科科目頁與章節頁 quick nav 內容斷言（含 `NAV` 標籤、無 label、無 breadcrumb、active 狀態），60 組通過。

2026-11-29 搜尋面板新增「全部／章節名詞／考古題」範圍切換：按鈕位於搜尋輸入框上方，使用 `data-search-scope` 與 `aria-pressed`；精確搜尋、MiniSearch 與字元 bigram 全部套用同一份 `searchScopeAllows()` 過濾。章節名詞包含章、節、重點、小節、圖表與名詞；考古題只保留考古題；考前猜題只在全部顯示。無結果訊息與空查詢提示會顯示目前範圍；關閉再開啟保留上次選擇。實測「存續期間」全部 24 筆、章節名詞 21 筆、考古題 24 筆，切換後結果類型正確；`check-ui.js` 新增 search scope 回歸檢查，60 組通過。

2026-11-29 在 `investment-05` 學習重點 1 加入 Beta 係數的兩種推導：新增「一、統計學推導：線性迴歸斜率」與「二、財務理論推導：市場組合風險的邊際貢獻」兩個子區塊，涵蓋特徵線、OLS 最小平方、偏微分、Cov/Var 公式、市場組合變異數與 β 的邊際貢獻。公式以 boxed 垂直堆疊呈現，並新增「特徵線」「最小平方法（OLS）」名詞卡與兩條考試重點。實測投資學 `investment-05` 第 1 節在 390／1280、深淺主題 0 `.katex-fallback`、0 `.katex-error`、0 頁面水平溢出。

2026-11-29 將總體經濟學／投資學章節頁的公式改為 Image 1 教材式堆疊：新增 `boxedFormulaTex()`，把單一公式、`gathered`／`aligned` 多行公式與 `\qquad` 分隔公式轉成逐行 `\boxed{}`，外層用 `gathered` 垂直堆疊；`formula-stack` 移除原本的「KEY FORMULA」標籤、外框與底色，桌面字級 1.3rem、390px 1.12rem 並可橫向捲動。已含 `\boxed` 的公式維持原樣，`aligned` 的 `&` 續行會先併回上一行；會計學／證券法規公式維持原本呈現。實測投資學 15 章與總體經濟學 14 章共 128 個公式區塊，0 `.katex-fallback`、0 `.katex-error`，390／1280 頁面 0 水平溢出；`check-ui.js` 新增 investment-04 與 macro-01 的 `minFbox` 內容斷言，60 組通過。呈現規範已同步寫入 `specs/001-macroeconomics-content/spec.md`（FR-036／FR-037、SC-023）與 `specs/002-investment-studies-content/spec.md`（FR-016／FR-017、SC-009）。

2026-11-29 將「純視覺 CSS」寫入 QA 規範：`specs/004-targeted-testing/spec.md` 新增 V 級（單一 leaf selector、只改顏色／字級／間距／圓角，未改 layout／design token）與 FR-011／SC-006；`documents/qa-playbook.md` 新增 V 級判定條件與快速流程，符合條件時只跑目標路由 390／1280 深淺截圖或 CDP computed-style 斷言，不跑 full 60 組，並在 changelog 明確記錄「未執行全站 smoke test」。另新增 `site/scripts/serve-static.js` 與 `npm run serve`（Node HTTP/1.1、keep-alive、backlog 511、no-store），查明本機 `ERR_CONNECTION_RESET` 是 Python 3.9 `http.server` 的 HTTP/1.0＋backlog 5 造成：500 次並行請求在 concurrency 6／12／50 分別重現 306／411／321 次 `ECONNRESET`，改用 Node server 或 HTTP/1.1＋backlog 128 後皆為 0 次。README 與 QA playbook 已改用 `npm run serve`，不再建議 Python `http.server`。

2026-11-29 將 `#/chapter/investment-17?section=2` 的舊內容移除，改為「風險調整後報酬指標完整比較表」：5 欄（指標名稱、計算公式、分母衡量的風險／調整基準、指標類型、適用情境）× 9 列（夏普、崔納、資訊、索提諾、評價、卡瑪、歐米茄、M²、詹森 α），公式全部以 KaTeX 呈現。`renderSection()` 新增 `layout: "table-only"` 分支，只輸出正文與比較表，不再輸出名詞速查、比率公式總表、解題方法、考試重點與相關考古題；`content-exam-gap-supplements.js` 移除 `investment-17#1` 的舊補充子區塊；`validate-content.js` 允許 table-only 單元以比較表取代名詞與考試重點。390px 改為卡片堆疊、1280px 保留表格，深淺主題與 `file://` 實測 9 列／5 欄、20 個 KaTeX、0 `.katex-error`、0 水平溢出；`verify.sh` 196,647 項、0 失敗；`check-ui.js` 60 組通過。

2026-11-29 擴充全站搜尋索引：`buildSearchIndex()` 不再只索引章節標題、正文、表格與名詞，另納入 `subsections` 的標題／正文／表格／公式、`points`、`memory`、`formula`、`FORMULA_TEX` 註記、比率公式、圖表標題／圖說／變數／參數與章節解題策略。小節與圖表會各自成為「小節」「圖表」結果，點選後回到所屬章節；實測「跨代利他」可找到「一、李嘉圖等價定理」、「兩期預算限制」可找到同一小節，錯字「跨代莉他」也可由模糊搜尋命中。390px／1280px、深淺主題、`file://` 實測 0 水平溢出、0 console errors；`check-ui.js` 新增 search subsection 與 search fuzzy subsection 回歸檢查，60 組通過。

2026-11-29 搜尋結果加入深層連結與字串標示：章節結果的 `href` 會附上 `highlight`（查詢字串），小節、名詞卡與圖表另附 `target`（DOM ID）；點選後由路由跳到目標位置，將可見文字中的查詢字串包成 `mark.search-highlight`（白色底＋細邊框；淺色主題保留原字色，深色主題改深字），最多標示 30 處，並跳過 KaTeX、SVG、`sr-only` 與既有標記。章節層級結果會在 `.chapter-content` 內找第一個命中處；搜尋跳轉暫時套用 `html.is-search-jump` 關閉平滑捲動，讓長章節也能立即定位。`#/chapter/investment-17?section=2` 搜尋「資訊比率」實測跳到表格列並標示，`macro-03` 的「跨代利他」與「跨期預算限制」分別跳到小節與名詞卡。390px／1280px、深淺主題、`file://` 實測標記在視窗內、0 水平溢出、0 console errors；`check-ui.js` 新增 search deep-link highlight 檢查。

2026-11-30 修正 Header 收合後的側欄對齊與導覽後失效：Header 隱藏時 body 加上 `header-hidden`，`.exam-search-sidebar` sticky top 由 `header-h+16px` 改為 `9px`，與右側搜尋框 top 對齊；切換科目再回到考古題時，滑鼠點擊會清除鍵盤 focus 標記，往下捲動仍會收合。實測 y=400 時 sidebar 與搜尋框 top 都是 9px；科目切換後回考古題再捲到 400px，header 仍為 `is-header-hidden`，0 console error。

2026-11-30 Header 新增向下捲動自動收合：`window.scrollY > 120` 且向下捲動超過 4px 時加上 `.is-header-hidden`（`translateY(-100%)`），向上捲動、回到頂端、行動選單／搜尋開啟、或 header 內元素取得焦點時恢復；220ms transform 過場，`prefers-reduced-motion` 關閉動畫。實測 1280px 向下捲到 700px 時 header bottom=0，向上捲到 300px 時回復 73px，0 console error。

2026-11-30 移除考古題側欄的「題目列表／搜尋結果」標題列與「調整篩選」按鈕，將即時搜尋筆數合併到篩選摘要，格式改為「搜尋筆數/目前範圍題數 題 · 考試次別 · 年度 · 科目」；例：證券法規 910 題、搜尋「存續期間」6 筆時顯示 `6/910 題 · 29 次考試 · 全部年度 · 證券法規`。`#past-exam-search-status` 仍保留為 `role=status`／`aria-live`；搜尋範圍 meta 列移除。桌面與 390px 實測 0 水平溢出、0 console error。

2026-11-30 將考古題篩選摘要（題數／考試次別／年度／科目）移到「科目」篩選列右側，桌面與 390px 都靠右對齊；原本獨立的摘要列移除，年度列、科目 chips、題型排行與搜尋結果不變。

2026-11-30 將 `#/past-exams` 的題庫模糊搜尋框從上方篩選卡移到右側題目詳情區最上方（`.exam-search-detail` 內、題目面板之前），篩選列、左側題目列表、練習／瀏覽模式與作答狀態維持不變；搜尋框在桌面與 390px 都位於詳情頂端，實測「存續期間」全部年度 67 筆、0 水平溢出、0 console error。

2026-11-30 `#/past-exams` 的年度與科目選擇改為持久化：點選年度 chip／年度卡或科目 chip 時寫入 `localStorage` 的 `analyst-past-exam-filter-v1`（`{ year, subject }`），重新載入或切換路由再回到考古題頁時自動還原；`bootstrap.js` 會依記住的年度載入對應分包，若年度不存在或尚未收錄則回到最新年度，科目不存在時回到全部科目。年度 deep link `?year=` 與題目 deep link `?question=` 仍優先於記住的篩選；只有使用者實際變更篩選才更新儲存值，預設最新年度不會被固定。`check-ui.js` 新增「113 年＋會計 → 切換路由 → 重新載入 → 改 114 年 → 再切換路由」的持久化回歸檢查，並在測試後清除篩選鍵避免影響其他檢查；另以 `{ year: 999, subject: "bogus" }` 驗證無效值會回到最新年度與全部科目。使用說明同步註明年度／科目篩選存於瀏覽器 localStorage。

2026-12-01 投資學 `investment-05` 學習重點 1 的「CAPM 認為只有系統風險會得到補償，非系統風險可透過分散消除。」加上綠底黑字重點標記：新增章節 `highlights` 內容欄位與 `renderHighlightedInlineMath()`，以 `<mark class="text-highlight">` 呈現，支援換行與深淺主題；`check-ui.js` 新增 `investment-05-systematic-highlight` 斷言。1280／390 與 `file://` 實測 1 個標記、0 水平溢出。
2026-12-01 投資學 `investment-05` 學習重點 5 新增「八、資產 A、B 的共變異數」與「九、變異數、相關係數與市場因子」：以共同因子 \(F\)、\(\operatorname{Cov}(F,\epsilon)=0\) 與 \(\operatorname{Cov}(\epsilon_A,\epsilon_B)=0\) 推導 \(\operatorname{Cov}(R_A,R_B)=\beta_A\beta_B\sigma_F^2\)；說明變異數含殘差項但共變異數不含、相關係數、\(F=R_M\) 時 \(\sigma_F^2=\sigma_M^2\)、β 的迴歸定義，以及共變異數矩陣只需 \(2N+1\) 個參數。學習重點 5 增為 9 個 subsections、26 個 boxed 公式、12 張名詞卡與 11 條考試重點；全站名詞卡增為 1,759 張。`check-ui.js` 斷言提高至 120 KaTeX／26 boxed 公式；1280／390 與 `file://` 實測 0 錯誤、0 水平溢出。驗證器 197,893 項、0 失敗。
2026-11-30 投資學 `investment-05` 新增「學習重點 5：總風險分解（單因子模型）」：從 \(R_i=\alpha_i+\beta_iR_M+\epsilon_i\)、報酬偏差式、變異數公式與 \(\operatorname{Cov}(R_M,\epsilon_i)=0\)，推導單一證券 \(\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\epsilon i}^2\)；再以投資組合權重 \(w_i\)、\(\epsilon_p=\sum_i w_i\epsilon_i\) 與 \(\operatorname{Cov}(\epsilon_i,\epsilon_j)=0\) 推導 \(\sigma_{\epsilon p}^2=\sum_i w_i^2\sigma_{\epsilon i}^2\)，並說明等權重下 \(\sigma_{\epsilon p}^2=\overline{\sigma_\epsilon^2}/n\to0\) 的分散效果。7 個 subsections、1 張符號表、18 個 boxed 公式、9 張名詞卡與 8 條考試重點。以 \(\beta_i=1.4\)、\(\sigma_M^2=0.09\)、\(\sigma_{\epsilon i}^2=0.10\) 驗證總風險 \(0.2764\)。投資學增為 61 個學習重點、全站 239 個學習單元、1,756 張名詞卡、125 組公式；首頁、`llms.txt`、README 與 `validate-content.js` 計數同步，`FORMULA_TEX` 新增對應公式。`check-ui.js` 新增 `investment-05-risk-decomposition` 斷言（KaTeX、boxed 公式、0 錯誤、0 溢出）。
2026-11-30 修正 `109Q1-investment-31` 多階段股利成長題：選項 B 由 95.48 元更正為 94.66 元，逐選項解析同步更正；詳解改為 Two-stage DDM 完整步驟（D₁／D₂／D₃、P₂、折現與 P₀≈94.66），以 KaTeX 顯示。重新產生 109 年分包、投資學第 3／8 章章節分包與考古題搜尋索引。`check-ui.js` 新增 1280／390 的選項文字、詳解內容、KaTeX 與溢出檢查。
2026-11-30 移除考古題練習模式題目下方與題目瀏覽模式底部的「清除本範圍紀錄」按鈕，以及對應的永久刪除流程；要重做整批題目可續用「全部未答／恢復已答」，單題可續用「重新作答」。
2026-11-30 `#/past-exams` 練習工具列新增「編輯題目」：小視窗顯示該題考試科目名稱與該科章節數字，當前章節以主題色標示，章節列不含「首頁」；科目由考古題給定、不可切換。選好章節後按「儲存」或「取消」。儲存會寫入 `analyst-past-exam-overrides-v1`（只記錄章節），套用到該題的章節出處、章節篩選、側欄摘要與考古題章節統計；選回官方原始章節時會自動刪除覆寫。重新載入後仍保留，且不修改原始題庫。`check-ui.js` 新增 1280／390 的視窗內容、章節儲存、取消、重載持久化與恢復預設檢查。
2026-11-30 `#/past-exams` 練習工具列最右側新增「全部未答」切換：點選後將目前所有已答紀錄暫時視為未答（分數歸零、選項與解析收合），按鈕改為「恢復已答」；再點一次即依原本的瀏覽器作答紀錄回復已答題目與選項狀態。切換只影響畫面，不刪除也不改寫 `analyst-past-exam-progress-v1`；切換期間重新作答仍會正常記錄，恢復後以最新紀錄顯示。切換狀態在 SPA 路由切換間保留，重新載入頁面則回到正常顯示。`check-ui.js` 新增 1280／390 的收合、路由切換保留、恢復、按鈕位置與 localStorage 不變檢查。
2026-11-30 全站 hover tooltip 統一為 100ms：`quick-nav-tooltip.js` 除原有快速章節導覽的 `data-tooltip`，也接管所有原生 `title`；滑入時先把 `title` 暫存為 `data-tooltip` 以避免瀏覽器原生延遲，100ms 後以同一個自訂 tooltip 顯示；移出或焦點離開即恢復 `title`，捲動或視窗尺寸改變只收起 tooltip，避免原生提示重新出現。考古題選擇／申論 sidebar、章節考古題總數、章節導覽等 hover 提示現在一致為 100ms。`check-ui.js` 新增 sidebar 與章節總數的 100ms 延遲、定位、文字與離開後恢復檢查。
2026-11-30 章節頁「本章出題紀錄」的選擇題／申論題總數改為連結：點選後前往 `#/past-exams?chapter=<chapterId>` 或 `#/past-exams/written?chapter=<chapterId>`，以該章 `sourceRefs`／`sourceIds` 過濾題庫，左側 sidebar 直接列出本章所有相關題目，右側可逐題練習或查看參考解答。章節範圍頁顯示「本章考古題」摘要卡（章名、題數、107–115 年、跨章節重複計入），可切換本章選擇題／申論題；「顯示全部選擇題」以 `?year=all&subject=all` 回到 3,710 題完整題庫，「顯示全部申論題」回到 348 題。年度、科目 chips 在章節範圍內收起，避免與章節範圍衝突，熱門題型排行與模糊搜尋仍套用章節範圍。`bootstrap.js` 在 `?chapter=` 時載入完整選擇題庫以涵蓋 107–115 年；章節範圍與顯示全部都不會覆寫使用者的年度／科目 localStorage，只有實際點選年度或科目 chip 才更新儲存值。`check-ui.js` 新增章節總數連結、sidebar 題數（investment-17 選擇 28 題、申論 5 題）、選擇／申論切換、顯示全部（3,710／348 題）與 localStorage 不被覆寫的回歸檢查。1280／390 實測 0 水平溢出、0 console error。
2026-11-30 重寫投資學 `investment-17` 第 4 節「M² 測度」：改以市場基準總風險的調整為主軸，最終公式為 `M² = σm/σp (Rp − Rf) + Rf − Rm = SRp · σm + Rf − Rm`，並說明調整後投組報酬 `Rp* = σm/σp (Rp − Rf) + Rf` 與 RAP 的關係。第 4 節改為 5 個 subsections（變數定義、調整風險與權重、調整後報酬、最終公式、判讀與意義）、3 組 boxed KaTeX 公式（`w`、`Rp*`、最終 `M²` 的兩種等價表示，共 4 個 boxed 行）、5 張名詞卡與 4 條考試重點；移除原本的 8 個 subsections、數值範例與重點整理表。`check-ui.js` 的 `investment-17-m2` 斷言同步改為 4 個 fbox；靜態章節頁與核心 bundle 重新產生。1280／390 實測 0 `.katex-error`、頁面與最終公式皆 0 水平溢出。

2026-11-28 在 `#/review` 新增全題目模糊搜尋：上方搜尋框沿用 MiniSearch 前綴／錯字容忍、精確子字串與中文字元 bigram 補位，索引全部選擇題、計算／申論題、考前猜題與整合題；搜尋結果顯示題號、科目與題幹摘要，可直接預覽並按「加入複習題」，已加入的題目顯示勾選。複習題清單為空時仍可使用搜尋；切換科目 tabs 會同步縮小搜尋範圍。`#/review` 路由會載入完整選擇題與計算／申論題分包以支援全題目搜尋，索引只存在記憶體。390px／1280px、深淺主題實測「存款」得到 148 題、可預覽與加入，0 console error；`check-ui.js` 增為 15 條路由。

2026-11-28 把 `#/past-exams` 的題庫模糊搜尋與年度／科目／次別整合在同一張篩選卡（單一 section）：沿用右上角搜尋的精確子字串、MiniSearch 前綴／錯字容忍與中文字元 bigram 補位，只索引目前已載入的選擇題題庫（全部年度時 3,710 題）；年度、科目、次別與原有「範圍內精確篩選」都會套用為 filter，結果列在卡片下方並依相關度排序，點選可直接載入練習面板，Enter 開第一筆、Esc 清除。切換篩選改為原地更新：不觸發 hash 路由、不呼叫 `render()`、不替換 `#main`、不顯示 `#route-loader`，年度分包以 `window.__loadPastYear()` 背景載入並保留搜尋字串、DOM 節點與捲動位置；年度切換保留科目、重設次別、清除精確關鍵字，`history.replaceState()` 同步 `?year=`。390px／1280px、深淺主題與 `file://` 實測「存續期間」在 115 年 3 筆、全部年度 58 筆，「存續其間」5 筆；切換 113 年時 `#main` 子節點 0 次變更、route loader 0 次、scrollY 不變，單一 section、0 `.katex-error`、0 水平溢出；`check-ui.js` 增為 14 條路由、56 組檢查並加入題庫搜尋與無閃爍 smoke test；互動規格見 `specs/003-past-exam-practice/spec.md`。

2026-11-28 調整考古題練習模式的「看答案」按鈕：未作答時按鈕不再 `disabled`，可直接顯示官方答案與選項分析，回饋顯示「已顯示答案。」，且不計入已答／答對；有作答時仍照原本記錄答案並判定答對／答錯。390px／1280px、深淺主題與 `file://` 實測未作答按鈕可點、顯示解析後「已答 0」、答對率不變；有作答時仍顯示「答對了」、已答 1、答案存入 `localStorage`。

2026-11-28 修正 `114Q3-investment-02` PMI 選項分析：補齊台灣兩套 PMI 的差異——中經院版由中華經濟研究院受國發會委託編製，含製造業 PMI 與非製造業 NMI、製造業六大產業／非製造業九大產業，2012 年 11 月起發布；標普全球版由 S&P Global 編製，調查約 300 家製造業採購主管，採季節調整與五項單項指數加權。C 仍為錯誤（非金管會發布）。同時讓複習題頁優先使用即時解析，已存在 IndexedDB 的舊複習題在解析載入後會以新內容顯示（不改寫既有快照）；390px／1280px、深淺主題與 `file://` 實測舊摘要會被新內容取代，0 `.katex-error`、0 水平溢出。

2026-11-28 調整考古題練習模式的答案版面：回饋與選項分析改為插入 `.past-exam-actions` 之後，操作列不再被往下推；原本「看答案」改為「顯示答案」，顯示後同一位置切換為「收合答案」，並在右側加入「下一題」。收合只隱藏答案與分析，不刪除已選答案或作答紀錄。390px／1280px、深淺主題與 `file://` 實測操作列 `top`、`left`、`scrollY` 在顯示／收合前後完全一致，未作答顯示後仍為「已答 0」，有作答顯示「答對了」且 `localStorage` 保留 D。

2026-11-28 調整考古題瀏覽模式的答案插入位置：答案與選項分析改為插入 `.past-exam-browse-actions` 之後，按鈕、複習題與原始試題連結不再被新內容往下推；顯示／收起答案時按鈕的頁面座標與捲動位置保持不變。改為只更新單一題卡，不重建整個列表；390px／1280px、深淺主題與 `file://` 實測按鈕 `top`／`left`／`scrollY` 前後一致，0 `.katex-error`、0 水平溢出。

2026-11-28 擴充 `115Q2-investment-06` 解析：將原本一句「兩資產獨立且期望報酬、標準差相同…」改為完整推導，定義 \(\mu\)、\(\sigma\)、\(w\)，依序計算期望報酬不變、變異數與標準差、對 \(w\) 微分求極小 \(w=0.5\)，以及最低標準差 \(\frac{\sqrt{2}}{2}\sigma\approx0.7071\sigma\)，結論為甲、乙各 50%，答案 B。解析共 14 個 KaTeX、12 個換行；390px／1280px、深淺主題與 `file://` 顯示正常，0 `.katex-error`、0 水平溢出。

2026-11-28 將 `#/past-exams/written` hero 比照選擇題頁精簡：移除「收錄 107–115 年四個專業科目的計算題與申論題…」lede 與 `written-hero` 卡片樣式，四個統計格移入 `past-exam-hero-copy`，與「計算題與申論題」同列為橫向四格；「回選擇題練習」維持第二列。1280px hero 高度 165px、390px 約 206px，390／320px 四格統計與按鈕均無水平溢出，篩選卡隨之上移。

2026-11-28 精簡 `#/past-exams` hero：移除「收錄 107–115 年共 29 次筆試…」說明文字，將四個統計格移入 `past-exam-hero-copy`，與「考古題練習庫」同列並改為橫向四格；開始練習／計算／申論題／證基會下載維持第二列。hero 高度由約 506px 降至 165px（1280px），390px 約 206px，篩選卡隨之上移；四格統計在 390px 與 320px 均無水平溢出。

2026-11-28 將同一套題庫搜尋套用到 `#/past-exams/written`：計算／申論題頁改為與選擇題頁一致的單一篩選卡，含模糊搜尋、搜尋範圍、年度／科目／次別、範圍內精確篩選與卡片下方的相關度排序結果；只索引 348 題計算／申論題庫。搜尋結果可點選開啟對應題卡並捲動到該題；年度／科目／次別切換改為原地更新，不呼叫 `render()`、不替換 `#main`、不顯示 route loader，搜尋字串與精確關鍵字在科目／次別切換時保留、年度切換清除精確關鍵字。390px／1280px 與 `file://` 實測「存續期間」7 筆、「股東會」13 筆，0 `.katex-error`、0 水平溢出；`check-ui.js` 新增申論題搜尋與無閃爍 smoke test。

2026-11-28 部署改為 GitHub Actions 建置＋Cloudflare Workers 部署：新增 `package.json`／`package-lock.json` 固定 `wrangler@4.169.0`、`esbuild@0.28.2`，`.github/workflows/deploy.yml` 在 push `main` 後執行 `npm ci`、`verify.sh` 與 `wrangler deploy`；`build-core-bundle.js` 優先使用本地 esbuild，找不到時才以 `npx` 並加上 120 秒 timeout，失敗即停止。`verify.sh` 本機實測 1.58 秒；GitHub Actions 首次部署 26 秒（job 23 秒）、第二次 20 秒（job 17 秒），`npm ci` 5–6 秒、verify 2 秒、`wrangler deploy` 5 秒；正式站 `version.json` 與 commit 一致。Cloudflare Workers Builds 的 Git 自動部署停用，避免重複建置。

2026-11-28 考古題兩頁新增「熱門題型排行」：`#/past-exams` 與 `#/past-exams/written` 的 hero actions 各加一個按鈕，點開後在「科目」列下方顯示「題型」chips；以內建 42 個財金／會計／法規／總體題型詞典比對目前年度／科目的題幹、選項與題型，依命中題數由高到低排序並顯示題數。點選題型（如利率、外匯、通膨）會篩選 sidebar、右側題目與摘要，按「全部題型」恢復；切換年度／科目時排名與題數同步更新，收合面板會清除題型篩選。實測 115 年選擇題「利率」57 題、written 全年度「利率」110 題；兩頁 390／1280、深淺主題、`file://` 0 水平溢出、0 `.katex-error`；`check-ui.js` 新增 exam topics 檢查。

2026-11-28 考古題 sidebar fuzzy 搜尋改為顯示全部符合結果：`#/past-exams` 與 `#/past-exams/written` 不再限制前 12 筆，移除 `PAST_FUZZY_LIMIT`／`WRITTEN_FUZZY_LIMIT` 與「顯示前 12 筆」狀態文字；狀態一律顯示「共 N 筆」，N 等於實際列出的題目數。實測「利率」在選擇題 115 年為 52 筆、計算／申論題全年度為 95 筆，兩頁完整列出、sidebar 可捲動、0 水平溢出；`check-ui.js` 新增 all fuzzy results 檢查（1280px，兩頁）。

2026-11-28 複習題 fuzzy 搜尋新增「目前清單／全題庫」範圍切換：`#/review` 預設只搜尋目前科目 tabs 篩選後的複習清單，維持在已加入的題目內快速找題；切到「全題庫」才搜尋全部選擇題、計算／申論題、考前猜題與整合題，並可直接按「＋」加入複習題。搜尋框 placeholder、狀態文字與結果列會依範圍更新；目前清單模式不建立 MiniSearch 索引，只用字串與 bigram 比對，全題庫模式才載入 MiniSearch。`check-ui.js` 新增 review search scope 檢查：預設目前清單、切到全題庫搜尋「存續」可加入一題、切回目前清單可搜到、移除後恢復；本機 `--only review` 2.2 秒通過。

2026-11-28 考古題練習模式的「下一題」改為永遠顯示，位置固定在「顯示答案／收合答案」與「上一題」之間；未顯示答案時可直接跳到下一題，顯示答案後同一位置切換為主要按鈕；最後一題顯示「已完成」並停用。390px／1280px、深淺主題與 `file://` 實測順序為「顯示答案 | 下一題 | 上一題 | ＋ 加入複習題 | 清除本範圍紀錄」，點擊下一題可正常前進，0 `.katex-error`、0 水平溢出；`check-ui.js` 新增 practice next order 檢查（1280 light／390 dark）。

2026-11-28 新增 `check-ui.js --only <route>` 快速模式與 [`documents/qa-playbook.md`](documents/qa-playbook.md) QA 分級：小改動只跑受影響路由，完整 56 組留給路由／全域版面變更。實測 `--only past-exam` 本機 5.2 秒、正式站 30.6 秒；完整 `check-ui.js` 本機 25.3 秒、正式站 92.4 秒。此次「下一題」修改總耗時 5 分 37 秒，其中正式站完整 `check-ui` 92.4 秒、本機完整 `check-ui` 25.3 秒、GitHub Actions 部署等待 16.4 秒；改用 `--only` 可先省下約 80 秒。

2026-11-28 計算／申論題搜尋改為左側 sidebar＋右側題卡：未搜尋時 sidebar 顯示目前篩選的全部 348 題，右側顯示第一題；搜尋時 sidebar 改顯示搜尋結果，點選其他題目會更新右側題卡與 active 狀態；390px 自動改為上下堆疊、sidebar 保持可捲動高度並在點選後捲到題卡；清除搜尋恢復 348 題 sidebar 清單。`check-ui.js --only written-exams` 新增未搜尋 348 題、搜尋結果、點選切換、清除恢復與 390／1280、深淺主題檢查（本機 5.9 秒）；`--only` 只跑指定路由，不再執行其他路由的內容／搜尋／申論題 smoke test。

2026-11-28 選擇題頁比照計算／申論題改為 sidebar／detail：`#/past-exams` 未搜尋時左側顯示目前篩選題目、搜尋時顯示搜尋結果，右側保留練習／瀏覽面板；點選 sidebar 題目直接切換 `practiceState.index`，下一題／上一題同步更新 active；390px 上下堆疊、sidebar 可捲動並在點選後捲到面板；年度一覽保留在下方。`#/past-exams/written` 的右側題卡改為預設展開參考解答，仍可用「收合解答」收合。`check-ui.js --only past-exams` 新增選擇題 sidebar 檢查（本機 4.1 秒），`--only written-exams` 新增預設解答檢查；完整本機 56 組通過（30.2 秒），未跑正式站全站 smoke test。

2026-11-28 精簡 sidebar 題目卡並加入鍵盤切換：`#/past-exams/written` 與 `#/past-exams` 的 sidebar 移除 `<small>` metadata 行，年度／科目／次別／章節改放在按鈕 `title`；題目卡 padding 由 `12px 13px` 降為 `4px`（約三分之一），每題高度約 55px。焦點在 sidebar 題目按鈕時，`ArrowDown`／`ArrowUp` 切換下一題／上一題，右側題卡／練習面板與 active 即時更新，兩端環繞且不捲動頁面；兩頁分別由 `writtenMoveSelection()`、`practiceMoveSelection()` 實作。sidebar hover 不再顯示 accent 綠框，只有 `.is-active`（點選或上下鍵選取）才顯示 accent border；非選取項目的鍵盤 focus 使用中性 `--line-strong` outline。`check-ui.js --only written-exams` 與 `--only past-exams` 都新增無 `<small>`、題目卡高度、鍵盤切換與 hover computed style 檢查（本機 5.9 秒／4.1 秒）。

2026-11-28 移除選擇題與計算／申論題的「次別」與「範圍內精確篩選」：`#/past-exams` 與 `#/past-exams/written` 的篩選列只剩「年度／科目」兩列；次別下拉、`[data-practice-search]`／`[data-written-keyword]` 精確篩選與相關 `practiceState.keyword`／`writtenState.keyword`、input handler 全部移除，搜尋統一使用上方模糊搜尋框。選擇年度時包含該年度全部次別，`#/past-exams` 預設 115 年由 126 題改為 252 題（115Q1＋115Q2），`?session=` 不再影響結果；written 仍為 348 題，摘要不再顯示「全部次別」或精確關鍵字。題目卡的 `title`、出處與題卡內「115 年第 N 次」來源標示保留。`check-ui.js --only past-exams` 與 `--only written-exams` 新增只有年度／科目兩列、無次別控制、無精確搜尋、115 年 252 題檢查；本機全站 56 組通過。

2026-11-27 修正 `110Q1-macro-07` 古典免疫答案（C→D）：原解析把「容易使用」當成錯誤，但古典免疫的關鍵特徵是存續期間等於目標持有期間，抵銷價格風險與再投資風險，管理的是利率風險而非信用風險。已重寫 A–D 選項分析，並同步題庫、搜尋索引、110 年分包與 `macro-13` 章節分包；390px／1280px、深淺主題與 `file://` 顯示正常。

2026-11-27 重新設計 `macro-06#5` 泰勒法則：移除原有兩個子區塊，改為「公式與參數」「直覺、例子與限制」，補 John B. Taylor（1993）、TFFR／ERFFR 全稱、泰勒原則、`i_t=6%` 例子與優點／限制表。主公式改為單行 boxed，計算式與兩個方向式分列；390px 下三個區塊公式皆 `clientWidth=scrollWidth=332`、0 水平溢出；深淺主題與 1280px 正常。QTM／QT 與準備金走廊子區塊維持不變。

2026-11-27 全面稽核總體模型 SVG（37 張）：以瀏覽器截圖與座標驗算檢查交點、曲線方向與標籤，修正 RBC 勞動市場 E0／E1 與生產函數 L0／L1 位置及圖說、NKPC/Taylor 的 E* 與 i=3 對齊、Mundell-Fleming 的 BP／E 交點；確保各點落在對應曲線或均衡線上。其餘直線／交點圖未發現明顯錯位；金融工具地圖等概念圖仍維持示意、不按數值比例。390px／1280px 與正式站檢查正常。

2026-11-27 修正 `macro-06#4` 準備金走廊 SVG：原圖把 IORB 誤標為走廊上限，且標題寫「向走廊上限靠攏」。改為 ON RRP 為下限、貼現窗口為上限、IORB 為準備金報酬；需求曲線在 ON RRP 附近平坦化，QT 使供給由 S0 左移到 S1，均衡由 E0 移到 E1，利率上升並向 IORB 靠攏。圖說、公式、variables／parameters 同步更新；390px／1280px 與 `file://` 顯示正常，0 `.katex-error`、0 水平溢出。

2026-11-27 補完整 `114Q2-macro-26` 的 CIPS 解析：summary 增加 `Cross-Border Interbank Payment System` 與「人民幣跨境支付系統」全稱；同時修正 `autoMathProseToHtml` 把英文連字號（如 `Cross-Border`）誤判為減號的問題，自動數學改為只由 `=`、`+`、`*`、`/` 等運算符觸發，避免整段英文被包成 KaTeX。390px／1280px 與 `file://` 實測正常，0 `.katex-error`、0 水平溢出。

2026-11-26 補完整 `112Q2-macro-02` 的布列敦森林解析：summary 改為「固定匯率→擴張性貨幣政策→幣值高估→資本外流→國際收支赤字→央行買入本國貨幣→貨幣供給減少」的完整傳導，並保留 Bretton Woods 英文全名。390px／1280px 與 `file://` 實測解析完整，0 `.katex-error`、0 水平溢出。

2026-11-26 新增第 2 章「古典學派的總體經濟理論」（`macro-02`），排在「國民所得與經濟福祉」之後；原第 2–13 章的章號與 ID 全部加 1（`macro-02`–`macro-13` → `macro-03`–`macro-14`），總體經濟學成為 14 章、61 節。新章含 5 節：勞動市場與生產函數、商品市場的供給面、商品市場與賽伊法則、古典學派的貨幣理論、古典模型；每節都有名詞、考試重點、記憶卡、公式盒、參數表或比較表。同步更新考古題 `sourceRefs`／`sourceIds`、`FORMULA_TEX`、圖表與 Mermaid 鍵值、解題分包、章節資料分包與靜態頁路徑；學派演進圖的古典節點改連到新章第 5 節。`verify.sh` 196,482 項、0 失敗；靜態頁 84 頁、連結 2,810 條、KaTeX 公式 124 筆。

2026-11-26 將 `macro-06` 章名改為「投資儲蓄-流動性偏好貨幣供給 IS-LM模型」，summary 補上投資儲蓄（IS）與流動性偏好貨幣供給（LM）的完整名稱，並同步來源章節表、章節頁與科目頁 metadata。390px／1280px 實測章名與 summary 正確、0 `.katex-error`、0 水平溢出；`verify.sh` 195,949 項、0 失敗。

2026-11-26 將 `macro-07` 章名改為「總合供需AD-AS模型」，並把章節內的「總需求／總供給／總供需」統一為「總合需求／總合供給／總合供需」。同步更新 summary、第1／2節名稱、名詞、考試重點、記憶卡、`FORMULA_TEX` 鍵值與參數說明、`diagrams-macro-3.js` 的 sectionTitle／caption／variables、考古題解題 focus，以及靜態頁的 title／description／JSON-LD。390px／1280px 實測標題、2 個節名、3 張模型圖與 KaTeX 均正常，0 原始 LaTeX、0 `.katex-error`、0 水平溢出；`verify.sh` 195,949 項、0 失敗。

2026-11-26 複習題側欄支援鍵盤上下切換：在 `#/review` 頁面按 `ArrowDown`／`ArrowUp` 可依目前科目篩選的順序切換上一題／下一題，首尾可環繞；同步更新右側題目、網址 `?question=`、側欄 active 狀態與焦點。側欄按鈕採 roving `tabindex`（目前題目為 0、其餘為 −1），焦點會停在切換後的題號，讓方向鍵可連續操作。IndexedDB 兩題種子資料實測 ↓ 31→32、↑ 32→31、首題 ↑ 環繞到末題，active／focus／heading／hash／tabindex 全部同步，0 console errors。

2026-11-26 完成總體經濟學 10 章與投資學 16 章的公式／參數一致化：總體排除 `macro-01`、`macro-02`、`macro-05`，檢查 `macro-03`、`04`、`06`–`13`；投資學檢查 `investment-01`–`17`（缺 `investment-12`）。將章節與子區塊中的原始公式改為行內 KaTeX，補齊 26 條 `FORMULA_TEX` 參數說明，確認總體 SVG 圖組的 variables／parameters 無重複符號或重複標題。26 個章節頁在 390px／1280px 均無原始 `\(...\)`、0 `.katex-error`、0 水平溢出、0 console errors；`verify.sh` 195,949 項、0 失敗。尚未把每個概念型章節都拆成多子區塊，後續新增內容沿用 `macro-02` 的「子區塊／公式盒＋參數說明／表格／名詞／考試重點／記憶卡」結構。

2026-11-26 重整 `macro-05` 第 5 節「泰勒法則、QTM 與準備金走廊」：改為三個子區塊，依序說明泰勒法則規則與參數、計算與情境判讀、QTM／QT／準備金走廊；公式全部改為 boxed KaTeX，新增泰勒法則參數表（\(i_t\)、\(r^*\)、\(\pi_t\)、\(\pi^*\)、\(\tilde{y}_t\)、\(\alpha\)、\(\beta\)）與缺口情境表，移除重複敘述。風格比照 `macro-02` 的子區塊、公式盒、表格、名詞速查、考試重點與記憶卡。`file://` 與本機 HTTP 在 390px／1280px、深淺主題均顯示 3 個子區塊、3 個公式盒、3 張表、10 張名詞卡、39 個 KaTeX；0 `.katex-error`、0 水平溢出。`verify.sh` 195,661 項、0 失敗。

2026-11-26 修正搜尋結果的 LaTeX 顯示：搜尋「有關」時，`109Q1-macro-07` 題幹中的 `\(M_{1A}\)`／`\(M_2\)` 原本以原始 LaTeX 顯示；新增 `renderSearchText()`，只解析明確的 `\(...\)`／`\[...\]` 並將其餘文字轉義，搜尋結果改以 KaTeX 呈現。390px／1280px 與 `file://` 實測顯示 2 個 KaTeX、0 `.katex-error`、0 水平溢出；`check-ui.js` 新增搜尋 KaTeX 回歸檢查；`verify.sh` 195,435 項、0 失敗。

2026-11-26 修正 `113Q3-macro-34` 跨期消費答案：原答案 A、解析只說存款者利息收入減少使本期消費減少；改為以替代效果（SE）與所得效果（IE）拆解，答案改 C「未來消費一定減少」。本期消費因兩效果方向相反而不一定增減（A、B 錯），未來消費因兩效果同向減少而一定減少（C 正確、D 錯）。`file://` 390px／1280px 顯示完整解析、0 `.katex-error`、0 水平溢出；`verify.sh` 195,435 項、0 失敗。

2026-11-26 補齊 `111Q2-macro-02` 的歐豬五國解析：summary 改為 PIIGS 全稱、2008–2010 年代歐洲主權債務危機背景，並列出 Portugal／Italy／Ireland／Greece／Spain 五國；Ireland 另註明原「PIGS」四國後加入。`file://` 390px／1280px 展開解析顯示完整清單、0 `.katex-error`、0 水平溢出；`verify.sh` 195,435 項、0 失敗，選項分析與答案不變。

2026-11-26 完成 P3 連結與內容稽核：`check-links.js` 已涵蓋 HTML `href`／`src`、`srcset` 與 CSS `url()`（2,774 條、0 斷鏈）；`check-ui.js` 擴充為 12 條動態 hash 路由 × 4 viewport/theme（48 組），另加 5 個內容斷言、搜尋與遠端 404。2026 諾貝爾 NKPC 依官方科學背景改為 `π_t = βE_tπ_{t+1} + κ\tilde{y}_t`，圖說與變數同步改為 `ỹ`。會計例題完成 153 題算術覆核（390 條等式鏈）與參考解答數字交叉比對，修正 `107Q3-accounting-written-5`、`109Q3-accounting-written-1`、`109Q1-accounting-written-1`、`115Q1-accounting-17` 四處例題；`build-chapter-data-bundles.js` 已重建受影響章節分包。尚未完成與原始試卷逐題全文比對，其他屆諾貝爾原始論文與模型圖仍待逐條核對。

> 2026-11-26 起部署改為 Cloudflare Worker；以下 2026-11-26 之前的 GitHub Pages／pages.yml 紀錄為歷史，不再代表目前流程。

2026-10-26 修正法規考古題章節歸屬並加入條號指定：新增 `sourceRefs[].articleNo`，`lawQuestionArticleRefs()` 會優先採用明確條號，不再只靠題幹中的「第 N 條」推斷。修正 7 題選擇題：`107Q2-law-08` 移至 law-03 第 5 條；`108Q2-law-07`、`114Q1-law-23` 移至 law-03 第 17 條；`114Q3-law-18` 移至 law-03 第 66 條；`108Q4-law-15`、`109Q2-law-12`、`111Q3-law-16` 移至 law-02 第 22-1 條。另修正 17 題計算／申論題的章節歸屬，移除 law-21、law-05、law-06、law-17、law-08、law-11、law-12 等與題意無關的交叉掛載，並把單純考證交法的題目移至 law-01；相關解題範例同步移轉。修正後 law-01 為 196 題選擇＋37 題申論（233）、law-02 228＋49（277）、law-03 168＋3（171）、law-21 0＋0（0）；法規總數仍為 910 題選擇＋87 題申論。21 個法規章節在 390px／1280px、深淺主題 axe 0 violations、0 水平溢出；law-01 第 139 條已無題目，law-03 第 5／17／66 條與 law-02 第 22-1 條顯示正確題目；`file://` 正常；驗證器 157,243 項、失敗 0。非 法規 2,800 題以章節關鍵詞與題幹相似度掃描，未發現像本例這樣明確的錯置；高分候選多為跨章節應用。

2026-10-26 重寫杜邦分析內容：依指定版本將 accounting-15 新增「第3節 杜邦分析」，完整說明三階段（淨利率 × 總資產週轉率 × 權益乘數）與五階段（稅負負擔 × 利息負擔 × EBIT 利潤率 × 總資產週轉率 × 權益乘數），兩式皆以大型 boxed KaTeX 呈現；五階段公式的五個分數下方也加上稅負負擔、利息負擔、EBIT 利潤率、總資產週轉率、權益乘數五個 underbrace 標籤，並加入三階段分析重點、三階段與五階段比較表、考試記憶口訣（利、轉、槓／稅、息、營、轉、槓）。investment-14 學習重點 3 同步改寫，移除舊的「稅務效率／本業獲利」用語；`content-formula-tex.js`、投資學比率公式表、考前猜題與解答、章節補充、`documents/accounting_contents.md` 全部改用新口徑。移除杜邦流程圖 SVG（`accounting-15#2`、`investment-14#2`）與 Mermaid（`accounting-dupont`、`investment-dupont`），改以三階段／五階段 KaTeX 公式作為主要呈現；五階段標籤為稅負負擔、利息負擔、EBIT 利潤率、總資產週轉率、權益乘數；長公式在手機可在區塊內滑動。實測 accounting-15／investment-14 在 390px／1280px、深淺主題 axe 0 violations、0 水平溢出、0 `.katex-error`；`file://` 正常；驗證器 157,369 項、失敗 0。會計學增為 65 個單元、全站 231 個單元、1,528 張名詞卡；KaTeX 公式 118 筆，章節教學圖 48 張（投資學 13、會計學 6），Mermaid 15 張。

2026-10-27 將全站章節的「相關考古題」改為外層可收合：`renderSectionQuestionBank()`、`renderLawSource()` 與 `renderChapterWrittenQuestions()` 的題目區塊由 `<div>` 改為 `<details class="law-article-questions">`，標題改用 `<summary class="law-article-question-head">`。預設只顯示一行「相關考古題　N 題」，點擊後才展開原本的題目列表；題目卡本身仍是巢狀 `<details>`，第一次點題目才顯示題幹，第二次點「完整參考解答」才顯示答案。四個科目的章節內容一致，法規條文下的相關考古題、非 法規各節的相關考古題與章末「本章申論／計算題」都套用。實測 accounting-15（14／84／15 題）、law-01（29 個題目區塊）、macro-01（6 個）、investment-09（4 個）、accounting-01（7 個）、law-02（36 個）：預設 0 個展開、summary 只有一行、點擊後題目列表正常展開；390px／1280px、深淺主題 axe 0 violations、0 水平溢出；驗證器 157,470 項、失敗 0。

2026-10-27 將 accounting-15 第3節杜邦分析完整複製到 investment-14 學習重點 3，並新增杜邦 Mermaid 圖：investment-14 保留原「盈餘品質」段落、名詞與考試重點，DuPont 主體（3 段正文、4 個子區塊、三階段／五階段 boxed KaTeX、三階段分析重點表、三階段與五階段比較表、記憶口訣）與 accounting-15 一致；合併後 investment-14 第3單元有 3 段正文、4 個子區塊、12 個名詞、7 個考試重點，memory 保留「現金沒進來，盈餘要打問號」。比率公式表的 `dupont-roe` 改綁「學習重點 2：財務比率分析」，避免與第3單元重複。新增 `site/diagrams/mermaid/accounting-dupont.mmd` 與 manifest `accounting-15#2`（slug `accounting-dupont`、section 3、order 18），以 `build-mermaid-static.mjs` 產生 `site/diagrams/mermaid/static/accounting-dupont.svg`（531×1154）；Mermaid lab 顯示三階段／五階段、稅負負擔、利息負擔、EBIT 利潤率等節點。`styles.css` 的大型杜邦公式樣式同時套用 `[data-chapter-id="accounting-15"]` 與 `[data-chapter-id="investment-14"]` 的 `#section-3`。實測 investment-14／accounting-15 第3單元在 390px／1280px、深淺主題：4 個子區塊、2 個公式區塊、2 張內容表、0 `.katex-error`、0 水平溢出、axe 0 violations；investment-14 12 個名詞、accounting-15 7 個名詞。Mermaid lab `accounting-dupont` 在 390px／1280px、深淺主題 axe 0 violations、0 水平溢出、單獨載入 0 console errors。驗證器 157,470 項、失敗 0；全站名詞卡 1,531 張；章節教學圖 49 張（總體 29、投資 13、會計 7；含 6 張 Mermaid 新推導圖）；Mermaid 16 張。

2026-10-27 統一 SEO 正式網域並在部署前驗證：首頁、82 個靜態頁、Sitemap、robots.txt、llms.txt、Open Graph 與 JSON-LD 的絕對網址由 `https://solo0920.github.io/analysis` 改為 `https://analysis.ragdemo.win`；首頁 JSON-LD 的四科目 URL 改指 `/subjects/.../` 靜態頁。`build-static-landing-pages.js` 的 `UPDATED` 改為自動判斷（工作樹有變更時用當天，否則用最近一次 `site/` commit 日期），Sitemap lastmod 目前為 2026-10-27。`site/404.html` 的導回根目錄邏輯改依 hostname 判斷 GitHub Pages 子路徑或自訂網域根目錄。新增 `site/scripts/validate-seo.js`，檢查 83 個靜態頁的 canonical／og:url 自指、JSON-LD 可解析、Sitemap URL 與頁面完全一致、robots.txt／llms.txt／首頁無 GitHub Pages 網域；`.github/workflows/pages.yml` 在部署前執行所有 JS／MJS 的 `node --check`、`validate-content.js` 與 `validate-seo.js`，失敗即停止。實測 SEO 603 項、失敗 0；內容驗證 157,470 項、失敗 0；Lighthouse 首頁 mobile 88（LCP 3.6s、CLS 0、TBT 0）、desktop 100，accessibility／SEO／best-practices 皆 100。另確認自訂網域 `/robots.txt`、`/sitemap.xml`、`/chapters/investment-14/`、`/subjects/investment/` 對 Googlebot 均 200；自訂網域未知路徑目前回傳空 404 body，需在 Cloudflare 設定 404 fallback。

2026-10-27 將非 法規章節的「考古題解題」改為法規題卡格式：`renderSolutionExample()` 由 `worked-example` 卡改為 `law-question` 結構，摘要只顯示「場次 · 題號 · 題型」，預設收合；題幹、選項、提示、完整參考解答與頁尾連結比照法規章節。選擇題沿用 `law-answer` 的按需載入與原位選項解析；申論／計算題的參考解答、解題步驟、帶走這一句與易錯點放在 `law-answer-body`。`section-solutions` 容器改為與 `law-article-questions` 相同的邊框、圓角與 `surface-2` 背景；`stripOptionVerdict()` 移除選項解析開頭重複的「正解／非正解」。實測 macro-02（8＋3 題）、law-01 在 390px／1280px、深淺主題：題卡預設收合、選擇題展開後原位顯示 4 項解析與正解高亮、申論題顯示完整解答與解題步驟、0 水平溢出、axe 0 violations；52 章非 法規（排除解題卡重複計數）0 失敗；驗證器 157,470 項、失敗 0。

2026-10-27 補上實質 GDP 的獨立定義：macro-01 第1節將原本合併的「名目 GDP 與實質 GDP」名詞卡拆成「名目 GDP」「實質 GDP」兩張，正文新增實質 GDP = 名目 GDP ÷（GDP 平減指數 ÷ 100）與比較不同年度應使用實質 GDP 的說明，考試重點新增「名目 GDP 成長可能只是物價上漲」。全站名詞卡 1,532 張；驗證器 157,483 項、失敗 0（3,135 個行內公式）；macro-01 390px／1280px、深淺主題 0 水平溢出、axe 0、0 `.katex-error`。

2026-11-24 補上李嘉圖等價、租稅效果與超額儲蓄：`macro-02` 第2節新增「一、李嘉圖等價定理」與 `macro-02#1` 兩期公債／租稅 SVG，說明 \\(G_1+\\dfrac{G_2}{1+r}=T_1+\\dfrac{T_2}{1+r}\\)、家庭跨期預算限制與減稅不改變 \\(C_1,C_2\\) 的條件；第3節改為「一、節儉的矛盾」「二、定額稅與累進稅的影響」「三、超額儲蓄與超額儲蓄率」，加入定額稅／累進稅乘數比較表、\\(ES=S-I\\)、\\(es=(S-I)/Y\\times100\\%\\) 與 `macro-02#2-2` 超額儲蓄 SVG。兩張新圖皆為 640×480、參數標示完整，圖表以 `diagramKey` 綁定子區塊。390px／1280px、深淺主題：4 張圖、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 161,052 項、失敗 0；名詞卡 1,695 張；章節教學圖 64 張（總體 36）。

2026-11-24 將 `macro-02` 全面改用主流符號：消費函數 \\(C=C_a+cY_d\\)、可支配所得 \\(Y_d=Y-T_a\\)、自發支出 \\(A_a=C_a+I_a+G_a+NX_a\\)，並以 c 取代 MPC、A_a 取代 A₀、T_a 取代 T；加入定額稅均衡 \\(Y=\\dfrac{1}{1-c}(A_a-cT_a)\\)、政府支出乘數 \\(\\dfrac{1}{1-c}\\)、定額稅乘數 \\(-\\dfrac{c}{1-c}\\)。兩張 SVG 的參數面板、截距標示與變數／參數表同步改為 c、C_a、A_a、Y_d、T_a。390px／1280px、深淺主題：4 個 boxed 公式、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,701 項、失敗 0；名詞卡 1,686 張。

2026-11-24 補上 `macro-02` 兩張 SVG 的參數標示：在 AE 線截距標示 \\(A_0\\)、\\(A_0+\\Delta A_0\\)／\\(A_0-\\Delta A_0\\)，並加右側「參數」面板列出 MPC、A₀、C₀（節儉圖）、\\(k=\\dfrac{1}{1-MPC}\\)、\\(\\Delta Y=k\\Delta A_0\\) 與定額稅 T（凱因斯圖）；箭頭說明移到圖例，避免壓線。390px／1280px、深淺主題：0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,621 項、失敗 0；名詞卡 1,684 張。

2026-11-24 將 `macro-02` 第二張 SVG「節儉的矛盾」與凱因斯十字架一致化：改為 640×480、340×340 正方形繪圖區，45° 線 \\(dx=dy=340\\)，補上圖例、`<desc>`、KaTeX 變數／參數與「箭頭：自發消費↓（儲蓄↑）」說明；與 `macro-02#0` 使用相同的軸長、圖例位置與線型。390px／1280px、深淺主題：0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,619 項、失敗 0；名詞卡 1,684 張。

2026-11-24 補上凱因斯十字架：`macro-02` 第1節新增「一、凱因斯十字架模型」子區塊，內含 \\(AE=C+I+G+NX\\)、\\(C=a+bY\\)、\\(Y=\\dfrac{1}{1-b}A_0\\) 三個 boxed 公式；`macro-02#0` SVG 改為 640×480、340×340 正方形繪圖區，45° 線 \\(dx=dy=340\\)，並以 `diagramKey` 綁定到子區塊，節尾不重複。變數與參數表改用 KaTeX 呈現 MPC、A₀、乘數與租稅公式。390px／1280px、深淺主題：1 個子區塊、2 個公式區塊、8 個圖表 KaTeX 公式、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,616 項、失敗 0；名詞卡 1,684 張。

2026-11-24 修正填空題 KaTeX fallback：`clauseToTex()` 將 2 個以上連續底線轉為 `\underline{\hspace{...}}`，避免 `\text{則}_____...` 被 KaTeX 解析失敗而顯示原始 LaTeX；實測 114Q1-macro-03、107Q1-macro-02 在 390px／1280px 均 0 `.katex-fallback`、0 `.katex-error`、0 頁面水平溢出。

2026-11-24 補上名目所得與實質所得：`macro-01` 第4節 CPI 子區塊新增 \\(\\text{實質所得}_t=\\dfrac{\\text{名目所得}_t}{CPI_t}\\times100\\)、\\(\\text{名目所得}_t=\\text{實質所得}_t\\times\\dfrac{CPI_t}{100}\\)、名目所得 50,000／CPI 108 → 實質所得約 46,296 的數例，以及 \\(1+g_n=(1+g_r)(1+\\pi)\\)、\\(g_r\\approx g_n-\\pi\\) 的成長率關係；CPI 公式區塊改為 CPI、通膨率、實質所得三個 boxed 公式，名詞卡新增名目所得與實質所得。390px／1280px：3 個 boxed 公式、0 `.katex-error`、0 水平溢出。驗證器 160,549 項、失敗 0；名詞卡 1,682 張。

2026-11-24 補上通貨膨脹率：`macro-01` 第4節 CPI 子區塊新增通膨率公式 \\(\\pi_t=\\dfrac{CPI_t-CPI_{t-1}}{CPI_{t-1}}\\times100\\%\\)、去年 CPI 105／今年 108 → 年通膨率約 2.86% 的數例，以及「CPI 108 是相對基期上漲 8%，不是今年通膨率」的區分；CPI 公式區塊改為 CPI 與通膨率兩個 boxed 公式，考試重點新增 CPI 水準與年通膨率的差異。390px／1280px、深淺主題：6 個子區塊、7 個公式區塊、2 張表、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,499 項、失敗 0；名詞卡 1,680 張。

2026-11-24 補上定基法與連鎖法：`macro-01` 第4節「六、經濟成長率」新增定基法與連鎖法說明，包含固定參考年價格的 \\(RGDP_t^{(0)}=\\sum p_0 q_t\\)、前一年價格權數的連鎖成長率 \\(g_t^{chain}=\\dfrac{\\sum p_{t-1}q_t}{\\sum p_{t-1}q_{t-1}}-1\\)、連鎖值連乘，以及我國官方實質 GDP 採連鎖法的說明；新增 5 列「定基法與連鎖法比較」表，名詞卡新增定基法、連鎖法與可加性。390px／1280px、深淺主題：6 個子區塊、7 個公式區塊、2 張表（六列公式比較在子區塊 4、五列定基／連鎖比較在子區塊 6）、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,489 項、失敗 0；名詞卡 1,680 張。

2026-11-24 重新排序 `macro-01` 第4節：改為「一、拉氏指數與帕氏指數」「二、CPI」「三、PCE」「四、GDP 平減指數（含名目 GDP、實質 GDP）」「五、WPI」「六、經濟成長率」；六列公式比較表移入 GDP 平減指數子區塊，移除獨立的「六個公式比較」與「記憶技巧」子區塊，記憶技巧改由章節 memory 呈現；GDP 平減指數新增名目 1,100／實質 1,000 → 110、物價上漲 10% 的數例。390px／1280px、深淺主題：6 個子區塊、7 個公式區塊（含節尾總公式）、1 張六列比較表在子區塊 4、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,406 項、失敗 0；名詞卡 1,677 張。

2026-11-24 改善驗證與部署管線：新增 `site/scripts/verify.sh`，以 `xargs -P 4` 平行檢查 170 個 JS／MJS，並與 `validate-content.js` 同時執行；本機完整流程由約 22 秒降至 6.4 秒，單獨 `node --check` 由 19.7 秒降至 5.2 秒。`pages.yml` 改呼叫此腳本，並將 Pages artifact metadata 等待由 15 秒縮短為 5 秒；實測 workflow 由約 42 秒降至 37 秒，Build and validate 步驟 4 秒、部署成功。

2026-11-24 補上洛侖士曲線 SVG：`macro-01` 第5節新增 `macro-01#4` 模型圖，並以 `diagramKey` 綁定至「一、洛侖士曲線與吉尼係數」子區塊，顯示於該子區塊公式下方、節尾不重複；以 640×480 inline SVG（繪圖區 340×340，兩軸 100% 等長）畫出累積家戶比例與累積所得比例、45° 完全平等線、2023 年五等分位資料點（單調三次插值平滑連接）的洛侖士曲線、A（45° 線與曲線之間）與 B（曲線下面積）兩塊面積、20% 切點的 5.64% 累積所得，以及曲線圖例；圖下以 KaTeX 呈現 `\(G=\dfrac{A}{A+B}=1-2B\)`，並含變數、參數與示意提醒。SVG 有 `viewBox`、`role="img"`、`aria-labelledby`、`<title>` 與 `<desc>`，ID 唯一。390px／1280px、深淺主題：0 `.katex-error`、0 頁面水平溢出、axe 0 violations；驗證器 160,406 項、失敗 0；章節教學圖 62 張（總體 34、投資 19、會計 9）。

2026-11-24 補上所得分配指標：`macro-01` 第5節新增「一、洛侖士曲線與吉尼係數」「二、戶數五等分位法」子區塊；以 KaTeX 呈現 `\(G=\dfrac{A}{A+B}=1-2B=1-2\int_0^1 L(p)\,dp\)`、梯形法 `\(G\approx1-\sum_{i=1}^{n}(x_i-x_{i-1})(L_i+L_{i-1})\)`、所得份額 `\(S_i\)` 與最高／最低倍數 `\(R=\dfrac{S_5}{S_1}\)`；以 2013／2023 五等分位資料說明吉尼係數 0.2996→0.3523、倍數約 5.55→7.83，並提醒曲線交叉與戶內人口調整。macro-01 第5節在 390px／1280px、深淺主題：2 個子區塊、2 個公式區塊（4 個 boxed 公式）、1 張五列所得份額表、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,381 項、失敗 0；名詞卡 1,677 張。

2026-11-24 補上 PCE：`macro-01` 第4節新增「四、個人消費支出物價指數（PCE）」子區塊，說明 PCE 衡量家庭消費商品與服務價格、採連鎖費雪指數、權數隨期間調整、涵蓋第三方代付，範圍比 CPI 廣；以 `\(PCE_t=\sqrt{L_t\times P^P_t}\times100\)` 呈現拉氏與帕氏幾何平均，並說明核心 PCE 排除食品與能源、是 Fed 主要參考。原「五個公式比較」改為「六個公式比較」，表內新增 PCE 列；WPI 改為第五子區塊，記憶技巧新增 PCE 對照；名詞卡新增 PCE 與核心 PCE。macro-01 第4節在 390px／1280px、深淺主題：7 個子區塊、7 個公式區塊、1 張六列比較表、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,258 項、失敗 0；名詞卡 1,673 張。

2026-11-24 補上 WPI：`macro-01` 第4節新增「四、躉售物價指數（WPI）」子區塊，說明 WPI 衡量原料、中間財與最終財在批發階段的價格，採固定基期交易量權數的拉氏公式 `\(WPI_t=\dfrac{\sum p_t q_0}{\sum p_0 q_0}\times100\)`；WPI 只含財貨、不含勞務，台灣舊制由國產內銷、出口與進口加權，通常領先 CPI 但傳導不完全；並說明 2023 年 1 月起停編、改看 PPI（國產出廠價、不含進口）。原「四個公式比較」改為「五個公式比較」，表內新增 WPI 列；記憶技巧新增 WPI／CPI／PPI 對照，名詞卡新增 WPI 與 PPI。macro-01 第4節在 390px／1280px、深淺主題：6 個子區塊、6 個公式區塊、1 張五列比較表、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,211 項、失敗 0；名詞卡 1,671 張。

2026-11-25 重繪 `macro-09` 菲利浦曲線 SVG 並重整第 9 章內容：`macro-09#2` 改為 680×420 精確座標圖，設定 uₙ=5%、β=0.5、πᵉ=4%→6%、ε=0，SRPC₀／SRPC₁、E₀=(5,4)、E₁=(5,6)、A=(3,5)、B=(3,7) 與垂直 LRPC 皆由方程式計算；加上 0–10%／0–8% 刻度、網格、預期上移箭頭、KaTeX 變數與參數表、`<desc>`。`macro-09#2-2` 改為 NKPC 與 Taylor 規則雙面板：NKPC 以 β=1、κ=0.5、Eπ=2%→3% 畫出 A→B；Taylor 規則以 r*=1%、π*=2%、φπ=1.5 畫出 i=2.5π−2 與 E*，並以 φπ=−0.5 虛線對照 Taylor 原則。第 9 章新增勞動市場衡量、失業統計盲點、通膨衡量與成本、預期與政策、短期／長期菲利浦曲線、NKPC/Taylor、停滯性通膨等子區塊與表格；名詞卡由 32 增至 50，總體名詞卡 484。390px／1280px、深淺主題、`file://`：5 個子區塊、2 張圖、0 `.katex-error`、0 頁面水平溢出；圖表在 390px 於容器內水平滑動；驗證器 195,435 項、失敗 0；SEO 603 項、失敗 0。

2026-11-25 修正 108Q2-macro-11 利率平價解析：原本 `1+5%=(1+10%)×20/S` 與 `S=22/1.05≒20.95` 和答案 21.05 不一致；改為 `當期匯率=20/(1+5%-10%)=21.05`，選項 C 解析同步改為 `20÷(1＋5%－10%)＝20÷0.95≒21.05`。

2026-11-25 快速搜尋恢復全題索引與 fuzzy 排序：`content-past-exam-search.js` 重新加入 `options` 與 `answer`，索引改為題幹、四個選項、答案、年度、科目與場次的完整題目資料，3,710 題、原始約 1.45 MB（gzip 約 440 KB）。精確搜尋會命中題幹與選項，並依題幹／科目／場次／文字命中與出現次數排序；MiniSearch 模糊索引納入全部考古題，另以字元 bigram coverage／Dice 作為 CJK 錯字後援，結果依相關度排序。實測「非農就業數據」可命中 115Q2-macro-22（選項命中），「比較利益定率」可模糊找到「比較利益定律」114Q2-macro-35；390px／1280px 與 `file://` 正常。驗證器新增索引選項四項、答案陣列與題庫逐題一致檢查；195,045 項、失敗 0。

2026-11-25 快速搜尋預設載入全部考古題索引：`content-past-exam-search.js` 改為只存題目 ID、題幹全文、年度、科目與場次，移除選項與答案；重建後 3,710 題、原始約 902 KB（gzip 約 246 KB）。首頁 render 後以 `requestIdleCallback` 背景載入，搜尋面板開啟時再補觸發，移除「載入考古題搜尋」按鈕與相關狀態；索引載入中／失敗改由 `#search-index-status` 顯示。實測題幹「每個月第一個星期五」可找到 115Q2-macro-22、只出現在選項的「非農就業數據」不再命中；搜尋結果可直接跳考古題。`file://` 與 390px／1280px 正常。驗證器新增索引 3,710 筆、每位題目題幹全文一致、不得含 options／answer 檢查；187,625 項、失敗 0。（此版後來改為全題索引與 fuzzy，見上則。）

2026-11-25 複習題列表加入 hover 刪除：`#/review` 每個題號列右側新增「×」刪除按鈕，桌面滑鼠移入或鍵盤 focus 時顯示，按下直接移除該題且不觸發選題；390px 與觸控裝置固定顯示。刪除後自動更新 tabs 題數、sidebar 與右側內容，若該科目已無題目則顯示空狀態。390px／1280px 0 頁面水平溢出、axe 0 violations；刪除非目前選取題時不會改變右側選題。驗證器 161,653 項、失敗 0。

2026-11-25 複習題加入科目 tabs：`#/review` 新增「全部、總體經濟學、投資學、會計學、證券法規」五個分頁，每個 tab 顯示該科目已記錄題數；按下後左側只列出該科目題目，右側同步顯示第一題或保留目前選取題。若該科目尚無題目，sidebar 顯示空狀態，右側提示切換科目或回題庫加入；清空全部後回到「全部」。390px tabs 自動換成兩列、1280px 單列，0 頁面水平溢出、axe 0 violations；加入／移除／清空、重新載入與各 tab 切換實測正常。驗證器 161,653 項、失敗 0。

2026-11-25 重新複核總體經濟考古題章節：逐題依主要命題概念重新指定單一主要章節，994 題全部改為一題一章（`sourceId`／`sourceIds`／`sourceRefs` 一致），避免同題在多章重複計算。複核後分布：國民所得 59（5.9%）、簡單凱因斯 58（5.8%）、貨幣概論 42（4.2%）、央行與銀行 42（4.2%）、貨幣供需與政策 125（12.6%）、IS-LM 53（5.3%）、總供需 65（6.5%）、成長與景氣 56（5.6%）、失業與通膨 60（6.0%）、開放經濟 164（16.5%）、金融體系 33（3.3%）、利率 190（19.1%）、金融工具 47（4.7%）；合計 994 題、100.0%。主要調整為債券評價／期限結構移至利率、央行政策工具移至貨幣政策、IS-LM 政策效果與流動性陷阱移至 IS-LM、金融監理與金融市場分流、停滯性通膨成因移至總供需。5 題章節解題範例同步移至新章節。科目頁新增「考古題章節分布」表；390px／1280px 可讀、0 水平溢出、axe 0 violations。完整紀錄見 `documents/reviews/2026-11-25-macro-past-exam-chapter-audit.md`。驗證器 161,653 項、失敗 0。

2026-11-25 擴充節儉的矛盾推導：`macro-02` 第3節「一、節儉的矛盾」改以封閉兩部門模型 `S=I` 完整推導，設定 `S=S_a+(1-c)Y`、`S_a=-C_a`、`I=I_a+eY`（e 為邊際投資傾向），解得 `Y^*=(I_a-S_a)/(1-c-e)`、`S^*=[(1-c)I_a-eS_a]/(1-c-e)`；節儉衝擊 `ΔS_a>0` 使 `ΔY^*=-ΔS_a/(1-c-e)<0`、`ΔS^*=-eΔS_a/(1-c-e)<0`（e>0），並說明 e=0 時所得下降但總儲蓄維持不變、合成謬誤與古典可貸資金市場的反駁。新增固定投資／誘發性投資比較表；更新 `macro-02#2` 的公式、圖說、參數（c+e、e、S_a、k=1/(1-c-e)）與 `FORMULA_TEX` 第3節。390px／1280px、深淺主題：3 個子區塊、5 個 boxed 公式、2 列比較表、0 `.katex-error`、0 頁面水平溢出、axe 0 violations。驗證器 161,826 項、失敗 0（3,405 個行內公式、204 個區塊公式）。

2026-11-25 補上四部門 AE 線完整推導：`macro-02` 第1節改為「一、凱因斯十字架模型」「二、四部門開放經濟的 AE 線推導」「三、均衡所得與開放經濟乘數」三個子區塊；從 `AE=C+I+G+NX`、`C=C_a+cY_d`、`Y_d=Y-T+TR`、`T=T_a+tY`、`TR=TR_a`、`M=M_a+mY` 逐項代入，整理成 `AE=A_a+[c(1-t)-m]Y`，其中 `A_a=C_a-cT_a+cTR_a+I_a+G_a+NX_a`；再令 `Y=AE` 解得 `Y^*=A_a/[1-c(1-t)+m]`、乘數 `k=1/[1-c(1-t)+m]`，並附 `c=0.8、t=0.25、m=0.1` 的數例（A_a=460、斜率 0.5、Y*=920）。新增四部門模型比較表，更新 `macro-02#0`、`macro-02#2`、`macro-02#2-1` 的公式、參數與圖說；`FORMULA_TEX` 的第1、3節同步。390px／1280px、深淺主題：3 個子區塊、12 個 boxed 公式、4 列比較表、0 `.katex-error`、0 頁面水平溢出、axe 0 violations；子區塊與圖表綁定維持。驗證器 161,826 項、失敗 0（3,405 個行內公式、204 個區塊公式）。

2026-11-25 新增複習題：Header 加入「複習題」（`#/review`），全站題目卡加入「加入複習題」按鈕，涵蓋考古題練習／瀏覽、348 題計算／申論、考前猜題 97 題組（118 個部分）、6 組整合題與章節解題／法規題目卡。清單存於 IndexedDB `analyst-review-db`（`questions` store），以 `exam::<id>`、`forecast::<組>::<部分>`、`integrated::<id>` 為主鍵；IndexedDB 不可用時才退回 `localStorage`。`#/review` 左側以一行一題列出題號（`white-space: nowrap`＋ellipsis），右側顯示題幹、選項、官方答案、選項解析、參考解答與原頁連結；`?question=` 可直接選題。390px／1280px、深淺主題：列表維持一行、0 `.katex-error`、0 水平溢出、axe 0 violations；實測加入／移除／清空、重新載入後保留、直接連結與 `file://`。驗證器 161,826 項、失敗 0。

2026-11-24 補上 CPI：`macro-01` 第4節新增「三、消費者物價指數（CPI）」子區塊，說明固定消費籃、拉氏公式 `\(CPI_t=\dfrac{\sum p_t q_0}{\sum p_0 q_0}\times100\)`、基期籃 1,000／當期 1,080 → CPI 108、通膨 8% 的數例，以及 CPI 與 GDP 平減指數的範圍差異（CPI 含進口消費品、不含投資財與政府支出；GDP 平減指數涵蓋國內生產最終財貨、不含進口）。原「三個公式比較」改為「四個公式比較」，表內新增 CPI 列；記憶技巧新增 CPI 與 GDP 平減指數的對照。macro-01 第4節在 390px／1280px、深淺主題：5 個子區塊、5 個公式區塊、1 張四列比較表、0 `.katex-error`、0 水平溢出、axe 0 violations。驗證器 160,169 項、失敗 0。

2026-11-24 補上 URE 專題：`macro-01` 第3節新增「URE 與 PI：保留盈餘為什麼要扣除？」小節，說明 URE 是公司稅後保留、未分配給股東的盈餘，從 NI 推到 PI 時扣除，並以 NI 850、CIT 50、URE 30、SSC 40、TR 80、INT 10 → PI 820 的數例呈現；URE 名詞卡同步補上 `\(PI = NI - CIT - URE - SSC + TR + INT\)`。macro-01 在 390px／1280px、深淺主題：6 節、5 個子區塊、2 個公式區塊、0 `.katex-error`、0 水平溢出、axe 0 violations；靜態頁同步。驗證器 160,140 項、失敗 0。

2026-11-20 KaTeX 數學式稽核：掃描 73 章正文、表格、公式註記與圖表文字，將 `macro-05` 泰勒法則長句、`investment-05` Fama-French 五因子公式改為明確 `\(...\)`；`FORMULA_TEX` 的 formula note 改以 `renderInlineMath()` 呈現，讓 `y_n`、`f_t`、`Δy`、`β` 等變數進入 KaTeX；新增 investment／accounting 圖表的 `formula` 欄（VaR、債券價格、DDM、期貨基差、避險契約數、可轉債、現金流量三分類、帳面金額），圖下以 KaTeX 模型式呈現；靜態章節頁的「本章公式」改讀 `FORMULA_TEX`，以 KaTeX 呈現。掃描結果：章節正文與表格已無未以 KaTeX 呈現的方程式；剩餘原始文字僅為 SVG 圖內標籤（依 spec 使用 `tspan`）與部分 3,710 題長題幹的資料表（避免自動轉換破壞題意）。73 章 × 390px／1280px、61 張章節圖、164 個靜態頁狀態 0 `.katex-error`、0 水平溢出、axe 0 violations；驗證器 160,130 項、失敗 0（3,145 個行內公式）。

2026-11-19 題庫導向補充 accounting／law：延續同一份 `content-exam-gap-supplements.js`，在 accounting 4 節（`accounting-13#1`、`accounting-03#2`、`accounting-01#4`、`accounting-06#1`）與 law 2 節（`law-13#1`、`law-02#0`）追加 8 個小節、21 個名詞條目；accounting 補現金流量表三分類、直接法／間接法、利息股利分類、營業週期、資本化／減損／處分、預期信用損失／應收處分／票據貼現、公司債有效利率與提前贖回；law 補全權委託契約／保管／報告／終止流程、全權委託／投顧／基金三架構比較、股東會與董事會決議門檻。新增 2 張會計教學流程圖（`accounting-13#1`、`accounting-03#2`），皆含 `kicker: "教學流程圖"`、`desc`、流程節點／會計基礎表與示意提醒。實測 6 個 target 章節在 390px／1280px、深淺主題 0 `.katex-error`、0 頁面水平溢出、0 空圖、axe 0 violations；驗證器 160,122 項、失敗 0；全站名詞卡 1,669 張；章節教學圖 61 張（總體 33、投資 19、會計 9）。

2026-11-19 題庫導向補充 macro／investment：新增 `content-exam-gap-supplements.js`，以既有節次掛載 34 個小節與 151 個名詞條目（淨增 112 張名詞卡），不新增章節、不改變 `chapterId#sectionIndex`。macro 補央行資產負債表與貨幣基數、FOMC／我國央行、操作／中間／最終目標、銀行資產負債表、完整貨幣乘數、泰勒法則／QTM、準備金走廊／QT、通膨類型與國際費雪、Okun 法則與犧牲比率、匯率報價與利率平價、J 曲線／三元悖論、期限結構計算、金融工具地圖、債券應計利息、股票評價與基金 NAV；investment 補算術／幾何報酬、VaR 與最大回撤、CAL 槓桿、SML／CML／Alpha、債券價格與 YTM、期限結構、DDM／P/E／FCFE、除息除權／TDR／融資、期貨基差、避險比率與保證金、可轉債／權證、衍生品風險、ETF／ETN、Sharpe／Treynor／Jensen α。新增 10 張 inline SVG 題庫導向圖（macro 4、investment 6），皆含 `sectionTitle`、`title`、`caption`、`variables`、`parameters`、`note`，macro 另含 KaTeX 模型式；SVG 使用 `viewBox`、`role="img"`、`aria-labelledby`、`title` 與唯一 ID。靜態章節頁新增第一則補充小節摘要。實測 16 個 target 章節在 390px／1280px、深淺主題：0 `.katex-error`、0 頁面水平溢出、0 空圖、axe 0 violations（導覽造成的資源重置不計）；驗證器 159,651 項、失敗 0；全站名詞卡 1,648 張；章節教學圖 59 張（總體 33、投資 19、會計 7）。

2026-10-27 依兩張圖補上 GDP 公式與比較：macro-01 第4節新增「一、實質 GDP（Real GDP）」「二、GDP 平減指數（GDP Deflator）」「三、三個公式比較」「四、證券分析人員考試記憶技巧」4 個子區塊；以 boxed KaTeX 呈現 `RGDP_t=\sum(P_0\times Q_t)`、`D_t=NGDP_t/RGDP_t×100`、`NGDP_t=\sum(P_t\times Q_t)`、`g=(RGDP_t-RGDP_{t-1})/RGDP_{t-1}×100%`，並加入 P0／Qt／NGDPt／RGDPt 名詞卡、三個公式比較表與記憶技巧。實測 macro-01 第4節在 390px／1280px、深淺主題：4 個子區塊、3 個公式區塊、1 張比較表、0 `.katex-error`、0 水平溢出、axe 0 violations；驗證器 157,567 項、失敗 0（3,143 個行內公式）；全站名詞卡 1,536 張。

2026-12-07 總體經濟學新增「公式專區」：`#/macro/formulas` 依第 1–14 章順序整理 45 條 KaTeX 公式，涵蓋國民所得會計、古典學派、簡單凱因斯、貨幣與銀行、IS-LM、AD-AS、成長、失業與通膨、開放經濟、金融體系、利率與金融工具；每條附公式名稱、說明與所屬節次連結，重複公式以正規化 TeX 去重，只保留第一次出現。總體經濟學快速導覽在 15 個章節連結後新增「公式專區」按鈕，靜態 `/subjects/macro/` 與各章靜態頁同步；公式頁另提供 14 章索引，點選後在頁內捲動，不改變 SPA 路由。1280／390、深淺主題：14 章分組、45 列、59 個 KaTeX、0 `.katex-error`、0 頁面水平溢出；驗證器 368,086 項、失敗 0，`check-ui.js` 新增公式頁與快速導覽 active 狀態檢查。

2026-12-07 投資學新增「公式專區」：`#/investment/chapter-formulas` 依投資學章節順序整理 16 章、91 條 KaTeX 公式，涵蓋金融市場、金融工具、報酬與風險、投資組合、CAPM、效率市場、債券、股票、選擇權、期貨、其他衍生性商品、總體與產業分析、財務比率、技術指標、投資策略與績效評估；每條附公式名稱、說明與所屬節次連結，重複公式以正規化 TeX 去重，只保留第一次出現。另補上單因子模型的共變異數與相關係數 \(\operatorname{Cov}(R_i,R_j)=\beta_i\beta_j\sigma_M^2\)、\(\rho_{ij}=\beta_i\beta_j\sigma_M^2/(\sigma_i\sigma_j)\)，在 `investment-05` 第 5 節加入一般寫法、\(\operatorname{Cov}(\epsilon_i,\epsilon_j)=0\) 假設、數值例（\(\rho=0.768\)）與考試提醒，並收錄於公式專區。投資學快速導覽在章節連結後新增「公式專區」按鈕，靜態 `/subjects/investment/` 與各章靜態頁同步；既有 `#/investment/formulas` 仍保留依主題分類的公式總表，並在頁尾加入「各章公式專區」連結。1280／390、深淺主題：16 章分組、91 列、0 `.katex-error`、0 頁面水平溢出；驗證器 369,542 項、失敗 0，`check-ui.js` 新增投資公式頁與快速導覽 active 狀態檢查。

2026-12-08 公式專區新增可展開的推導：新增 `window.FORMULA_DERIVATIONS`，`content-macro-formula-derivations.js` 收錄 20 筆總體經濟學推導、`content-investment-formula-derivations.js` 收錄 40 筆投資學推導，合計 60 筆、195 個步驟，以公式 id 對應兩份章節公式庫。公式專區只在有推導資料的公式旁顯示「推導」提示，點選後開啟 modal，依序呈現原始公式、推導說明、步驟、整理後結果與提醒；支援 Escape、點擊背景關閉、焦點返回原公式與 Tab 焦點限制，不改變路由。內容涵蓋吉尼係數、簡單凱因斯乘數、IS-LM、AD-AS、貨幣乘數、利率平價、存續期間、凸性、Gordon 成長模型、二項式定價、Black–Scholes、買賣權平價、避險比率、杜邦分析、Jensen Alpha、M² 與 EMA 等；投資學 `investment-05` 的單因子模型共變異數／相關係數可從公式頁直接查看完整推導。1280／390、深淺主題與 `file://`：20／40 個推導按鈕全部可開啟，步驟與結果正常，Escape／背景關閉、焦點返回正常，0 `.katex-error`、0 頁面水平溢出、手機版對話框 0 溢出；驗證器 372,959 項、失敗 0，`check-ui.js` 新增兩個公式專區的推導 modal 回歸檢查。

2026-12-08 修正公式推導視窗捲動時的焦點環閃爍：modal 開啟時會把焦點移到對話框容器，讓螢幕閱讀器從標題開始；但 Chrome 在滑鼠滾輪捲動後會把該容器判定為 `:focus-visible`，全域 3px 焦點外框突然出現在整個對話框四周，看起來像畫面閃一下。現在對話框容器不再顯示焦點外框（關閉按鈕仍保留清楚的鍵盤焦點指示），並在開啟時重設 `scrollTop`、以 `preventScroll` 聚焦，避免切換公式時停在上一則的捲動位置。`check-ui.js` 新增滾輪捲動後不得出現焦點外框的回歸檢查。

2026-12-08 補齊公式推導的先備公式與全站可點範圍：`equity.gordon` 與 `macro-14.gordon` 的無窮等比級數改為完整推導（部分和、乘公比相減、取極限、`|r|<1` 收斂條件、代入首項與公比、整理成 \(P_0=D_1/(r-g)\)），Gordon modal 共 11 步並在步驟上方列出「先備公式：無窮等比級數求和」。新增 `content-formula-references.js`：`FORMULA_REFERENCES` 收 7 條先備數學公式、`FORMULA_DERIVATION_REFERENCES` 收 40 筆推導的引用關係、`FORMULA_DERIVATION_ALIASES` 收 22 條跨公式庫 id 別名；modal 會列出被引用的公式，可再開啟其推導並以「返回上一個推導」回到原頁。推導增至 69 筆、238 個步驟（總體 21、投資 48，其中投資核心公式 6 筆獨立推導），新增有效年利率、零息債券、VaR、DOL／DFL／DTL、定額稅與累進稅、票券貼現率、股票報酬率分解。公式按鈕覆蓋章節公式專區、章節正文公式區塊（「本節推導」chip）、`#/investment/formulas` 的比例／核心／選擇權公式與 `#/investment/technical`；只有存在推導或別名的公式才可點擊。1280／390、深淺主題與 `file://`：21／42 個章節公式推導按鈕、Gordon 11 步＋先備公式 5 步、乘數引用均衡所得可開啟再返回、比率 3／核心 37／選擇權 7 個按鈕、EMA 推導，0 `.katex-error`、0 頁面水平溢出、手機版對話框 0 溢出；驗證器 374,406 項、失敗 0。

2026-12-08 重新設計 investment-07 第 3 節「存續期間與利率風險」的債券價格-殖利率圖：原本單一淺曲線與切線的示意容易讓人誤解價格變動幅度，現改為左右兩面板。左圖以 5 年期、6% 票面、年付息、面額 100 的普通債券實際價格繪製，實線為凸性曲線、虛線為 y₀=6% 的存續期間切線，明確標示利率上升與下降時「實際價格高於切線」。右圖疊加可買回債券：虛線為普通債券，實線為可買回債券，買回價 103 為價格上限，低利率區間以金色區域標示買回權價值，價格上漲被截斷、曲線由凸轉凹，呈現負凸性。圖說、變數、參數與提醒同步改寫，明示「可買回債券 = 普通債券 − 買回權價值」，並說明負凸性不是價格一定下跌，而是利率下降時漲幅小於普通債券、有效存續期間可能縮短。第 3 節新增「可買回債券：低利率下的負凸性」小節、普通債券／可買回債券利率敏感度比較表與公式 \(P_{\text{callable}}=P_{\text{straight}}-V_{\text{call}}\)；新增「可買回債券」「負凸性」2 張名詞卡（全站 2,359 張），並同步更新章節公式庫、`FORMULA_TEX` 與凸性推導的提醒。1280／390、深淺主題實測：圖表可讀、0 `.katex-error`、0 頁面水平溢出、手機版可左右滑動；驗證器 374,406 項、失敗 0，`check-ui.js` 108 個 route/viewport/theme 檢查通過。

2026-12-08 header 的「考前猜題」改為「題組解析」並新增 `#/question-groups`：先分七科（科目 tabs 使用短名：證券法規、期貨法規、風險管理、期貨衍生性商品），再依章節順序列出題組；總體經濟學另將學派、代表人物與國際貨幣事件（如理性預期／盧卡斯、馬斯垂克、牙買加、布雷頓森林）集中在「專有學派名詞及代表人物事件」題組，置於第 1 章之前；投資學第 7 章示範「債券價格定理、利率期限結構、存續期間／凸性與免疫、債券信用風險、債券種類、利率水準與費雪效果、債券價格與收益率、債券投資組合管理、理論及代表人物」，第 8 章則有「高登成長模型、股票評價、股票報酬與風險、股票種類與市場、交易制度與實務」。自動分組以主章節、節次與題幹關鍵字初分；跨章節題目預設放第一個章節，無章節題目集中在科目最後的「其他」。每組先列選擇題（小按鈕如「110 2 15」），再列計算題（小按鈕如「112 2」並加註 Q2）；滑入 100ms 後，選擇題顯示題幹與選項並以顏色標示正確選項，計算題顯示完整題目並一併渲染表格／圖表，點選後才在按鈕區下方延遲渲染題幹、選項解析、完整解答、應用公式與複習／原始試題連結；公式有推導時可直接開啟 modal。每題的「調整分組」提供章節下拉、題組下拉與「決定分組」，可選「建立新題組」輸入名稱；自訂分組存在 `analyst-question-group-overrides-v1`，可複製 JSON，重新整理後保留。七科題數 1,081／1,011／969／997／1,254／1,254／1,247 全部等於分組後題數。1280／390、深淺主題與手動分組實測：7 科 tabs、章節／題組／題目延遲展開、公式推導、新題組與「決定分組」均正常，0 console errors、0 `.katex-error`、0 頁面水平溢出；驗證器 374,406 項、失敗 0，`check-ui.js` 108 個 route/viewport/theme 檢查通過。

2026-12-09 統計學重作為 12 章、37 個學習重點：依 S01–S11 重新安排章節，第 1 章為統計學、資料與抽樣；第 2–12 章依序為敘述統計與報酬率、指數與成長率、機率與期望值、共變異數與相關係數、常見機率分配、抽樣估計與信賴區間、假設檢定與變異數分析、簡單線性迴歸與 CAPM、多元迴歸與因子模型、時間序列分析、風險值與績效指標。原本獨立的物價指數與成長率移入第 3 章；共變異數、相關係數與投資組合風險合併為第 5 章；t、卡方與 F 分配移到第 7 章；Beta、Alpha 與 CAPM 集中到第 9 章；新增多元迴歸、時間序列、VaR／ES 與風險調整績效等完整單元。`content-statistics.js` 現有 323 張名詞卡，`content-statistics-formulas.js` 重建為 88 條公式與 37 個知識概念（sectionIndex 改為 1 起算），`FORMULA_TEX` 為 36 個含公式學習重點建立精確 key；統計學章節公式改以與總體、投資相同的 stacked KaTeX 呈現。`content-statistics-links.js` 的 35 題人工關聯全部重新對應到新概念，`build-statistics-question-index.js` 重建精簡題目索引。首頁、科目頁、章節頁、README 與靜態頁文案同步為「37 個學習重點」；七個考試科目、7,168 題選擇題、645 題計算／申論題的 ID 與內容均未變動，統計學仍不新增考古題科目、不進入題組解析／複習題／考前猜題 tabs。1280／390、深淺主題實測科目頁、章節導覽、公式、概念 tooltip、題組統計 chip、完整單元與返回原題正常，0 console errors、0 `.katex-error`、0 頁面水平溢出；驗證器 380,752 項、失敗 0，SEO 1,084 項、0 失敗，9,095 個連結、0 破損，`check-ui.js` 124 個 route/viewport/theme 檢查通過。

2026-12-09 題組解析工具列移除「複製分組 JSON」與「清除自訂分組」按鈕，新增 fuzzy 搜尋框：可搜尋目前科目的題幹、選項、解答、章節與題組文字；輸入後 80ms 更新結果，顯示題號、章節／題組與含關鍵字的題幹／選項片段，點選結果會關閉搜尋、跳到對應章節與題組、展開該題的完整內容。支援 Enter 開啟第一筆、Escape 清空，並以 `analyst-question-group-overrides-v1` 保留手動分組。1280／390、深淺主題與「牙買加」「盧卡司（盧卡斯錯字）」實測：搜尋、fuzzy 比對、結果跳轉與題目展開正常，0 console errors、0 `.katex-error`、0 頁面水平溢出；驗證器 374,406 項、失敗 0，`check-ui.js` 108 個 route/viewport/theme 檢查通過。

2026-12-09 題組解析選擇題 tooltip 加入正確答案顏色：滑入選擇題小按鈕時，tooltip 顯示題幹、選項與正確選項；正確選項只以綠色文字標示，不另加「答案」文字或背景，維持原本簡潔版型。1280／390、深淺主題實測正確選項顏色與其他選項不同，0 console errors、0 `.katex-error`、0 頁面水平溢出；驗證器 374,406 項、失敗 0，`check-ui.js` 108 個 route/viewport/theme 檢查通過。

2026-12-09 題組解析把總體經濟學的置頂特殊題組推廣到其餘六科：每科第 1 章之前新增一個「專有」章節，只收具名學派、理論、人物、準則、制度、協定與事件題，排除一般計算與模型應用題。總體沿用「學派、代表人物與國際貨幣事件／專有學派名詞及代表人物事件」（46 題）、投資學「理論、人物與市場重要概念／專有名詞、理論與代表人物」（32 題）、會計學「準則、制度與重要事件／專有名詞、準則與重要事件」（20 題）、證券法規與期貨法規「制度、修法與重要事件／專有名詞、制度與重要事件」（16、17 題）、風險管理「模型、協定與代表人物事件／專有名詞、模型與代表人物」（24 題）、期貨衍生性商品「理論、模型與代表人物事件／專有名詞、理論與代表人物」（32 題）。投資學、會計學與兩科法規以「具名關鍵字＋概念題問法－計算題」自動判別；風險管理與期貨衍生性商品因模型關鍵字會吸入大量計算題，改用 curated 題目 ID。搜尋章節文字與手動「調整分組」的章節／題組下拉都改讀該科專有名稱。1280／390、深淺主題實測七科特殊章節位置、標題、題組名稱、題數、抽樣題目與展開正常，0 console errors、0 `.katex-error`、0 頁面水平溢出；驗證器 374,406 項、失敗 0，`check-ui.js` 108 個 route/viewport/theme 檢查通過。

2026-12-09 Header 右上角新增齒輪「設定」按鈕，把原本獨立的淺色／深色切換（`#theme-toggle` **◐**）與全站風格切換（`#pele-style-toggle` **◈**）合併為 `#settings-toggle`／`#settings-menu`：設定選單上方是「外觀模式」淺色／深色兩個選項，下方保留 20 種全站風格；選擇後立即套用並關閉選單，焦點回到齒輪按鈕；點選外部、按 Escape 也會關閉。外觀模式寫入 `analyst-theme`，全站風格寫入 `analyst-site-style`（舊鍵 `analyst-pele-style` 仍可讀），選單另顯示目前風格。舊的兩個按鈕與 ID 已移除。1280／390、深淺主題實測齒輪圖示、選單開關、aria 狀態、淺色／深色、NVIDIA 風格、Escape／外部點擊、焦點返回、選單不超出視窗與 0 console errors；驗證器 374,408 項、失敗 0，`check-ui.js` 新增設定選單回歸檢查，112 個 route/viewport/theme 檢查通過。

2026-12-09 新增第 8 個學習科目「統計學」，但不新增考古題科目：`content-statistics.js` 建立 5 階段、12 章、12 個核心單元（概論與資料、敘述統計與報酬率、機率與期望值、常見分配與常態、抽樣與 CLT、估計與信賴區間、假設檢定與母體比較、共變異數與相關、簡單迴歸與 CAPM、多元迴歸與診斷、時間序列、風險衡量與績效），共 158 張名詞卡；`content-statistics-formulas.js` 建立 27 條公式與 27 個知識概念，公式含變數、適用條件、假設與常見錯誤，並併入 `FORMULA_TEX` 供章節頁 KaTeX 渲染。`content-statistics-links.js` 第一版收錄 35 題人工確認關聯（投資學、總體經濟、風險管理、期貨衍生性商品），由 `build-statistics-question-index.js` 產生精簡題目索引。統計章節頁顯示「本章統計概念與相關考古題」，考古題／題組詳情顯示「統計觀念」chip，點擊開啟 tooltip（定義、公式、變數、適用條件、完整單元連結）；章節連結以 `?from=` 保存原題路由，統計章節提供「返回原題」。統計學有科目頁、12 個章節頁、靜態頁與搜尋入口，但不進入題組解析、複習題、考前猜題的科目 tabs；七個考試科目與 7,168 題選擇題、645 題計算／申論題的 ID 與內容不變。`verify.sh` 先執行統計題目索引建置再打包核心 bundle；靜態頁由 138 增至 150、sitemap 151 個 URL。1280／390、深淺主題實測科目頁、章節概念／相關題目／公式、題組統計 chip、桌面 tooltip、手機底部面板、完整單元與返回原題均正常，0 console errors、0 `.katex-error`、0 頁面水平溢出；驗證器 376,694 項、失敗 0，`check-ui.js` 124 個 route/viewport/theme 檢查通過。

2026-12-09 統計學新增「公式專區」：`#/statistics/formulas` 依 12 章、37 個學習重點順序整理 88 條 KaTeX 公式，涵蓋資料與抽樣、敘述統計與報酬率、指數與成長率、機率與期望值、共變異數與相關係數、常見機率分配、抽樣估計與信賴區間、假設檢定與變異數分析、簡單線性迴歸與 CAPM、多元迴歸與因子模型、時間序列分析、風險值與績效指標；每條附公式名稱、適用條件與所屬節次連結，重複公式以正規化 TeX 去重，只保留第一次出現。統計學快速導覽在 12 個章節連結後新增「公式專區」按鈕，科目頁另加入公式專區 CTA，靜態 `/subjects/statistics/` 與各章靜態頁同步；當時尚未加入公式推導資料。1280／390、深淺主題實測 12 章索引、12 個章節分組、88 列公式、88 個節次連結、KaTeX 96 個、0 `.katex-error`、0 水平溢出。

2026-12-09 統計學公式補上推導：新增 `content-statistics-formula-derivations.js`，收錄 42 筆需要推導的統計公式，涵蓋有限母體修正標準誤、樣本變異數的 \(n-1\)、幾何平均與 CAGR、Fisher 方程式、72 法則、加法法則、貝氏定理、變異數計算式、兩資產組合變異數、二項與 Poisson 分配、對數常態平均數、均勻與指數分配、抽樣標準誤、Z／t 統計量、卡方、F、MSE、比例標準誤、平均數信賴區間、樣本數、兩獨立樣本與成對 t、ANOVA F、OLS 斜率／截距、\(R^2\)、殘差標準誤、斜率標準誤、Beta、CAPM、OLS 矩陣解、調整後 \(R^2\)、整體／巢狀 F、VIF、AIC／BIC、隨機漫步、GARCH、常態 VaR、ES、時間平方根法則與 Jensen Alpha，共 161 個步驟。`FORMULA_DERIVATION_ALIASES` 另讓樣本共變異數、樣本標準差、CAGR、組合變異數、z 檢定、t 信賴區間、OLS 截距、巢狀 F 與 ES 定義共用同一份推導，統計公式頁因此有 51 個公式可開啟「推導」；統計章節頁另以「本節公式推導」chip 呈現。`formulaEntryIndex()` 與 `chapterSectionDerivationEntries()` 加入統計公式庫，統計章節正文會顯示「本節公式推導」chip；統計公式頁的說明文案同步移除「沒有推導資料」。驗證器新增統計公式 id 集合、42 筆推導與 9 條別名檢查，總推導數調整為 111 筆、399 個步驟。1280／390、深淺主題實測統計公式頁 51 個推導按鈕、統計章節 chip、modal 步驟與結果、0 `.katex-error`、0 水平溢出；驗證器 384,116 項、失敗 0，`check-ui.js` 128 個 route/viewport/theme 檢查通過。
2026-12-09 修正公式表格的分式字級：`formulaTableTex()` 在公式表格與選擇權公式卡加上 `\displaystyle`，並把 `\frac`／`\tfrac` 轉成 `\dfrac`，讓分式中的字母與其他行同級；`renderChapterFormulaMath()`、`ratioFormulaMarkup()` 與 `renderOptionFormulaList()` 共用這個轉換，涵蓋總體、投資、統計章節公式專區、比率表、核心公式表、技術指標與選擇權公式。表格列高由內容自動撐開，390px 卡片版仍可水平捲動；1280／390、深淺主題實測統計學第 5、6 章與投資學第 9 章分式不再縮小，0 `.katex-error`、0 頁面水平溢出。`check-ui.js` 新增公式表格與選擇權公式卡的分式字級檢查（不得小於主公式字級的 0.9 倍）。驗證器 384,116 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。
2026-12-09 擴充統計學考古題關聯：逐一檢查 7,168 題選擇題與 645 題計算／申論題後，把題幹明確使用統計學習重點的題目加入 `content-statistics-links.js`，由 35 題增至 146 題、238 個概念關聯。新增關聯涵蓋抽樣與拔靴法、算術／幾何平均、偏態、物價指數與平減指數、成長率、機率與條件機率、期望值、共變異數與相關係數、投資組合風險、二項／Poisson／常態／對數常態分配、CAPM／Beta、因子模型、時間序列、GARCH／EWMA、VaR／ES、Sharpe／Treynor／Jensen／Sortino 等；`role` 以 `core` 標示題目主要概念，`supporting` 標示計算所需的前備概念。部分學習重點（例如假設檢定、多元迴歸診斷、調整後 R²）在目前考古題中沒有直接題目，因此不強行加入。`build-statistics-question-index.js` 重建 146 題精簡索引，統計章節頁與考古題／題組的「統計觀念」chip 會同步增加。驗證器 385,184 項、失敗 0；1280／390、深淺主題與完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。
2026-12-09 搜尋涵蓋全部章節內容與 7,813 題考古題：`buildSearchIndex()` 補上 `section.highlights`、`section.formulaNote`、`ratioFormulaId` 對應公式與小節 highlights／formulaNote，確保章節正文、表格、公式說明、名詞、圖表、解題與補充內容都進入精確與 MiniSearch 索引。`build-past-search-index.js` 將 645 題計算／申論題併入 `content-past-exam-search.js`，索引選擇題與計算／申論題的題型、題幹、選項、答案與參考解答；`appendPastExamSearchIndex()` 依題型連到 `#/past-exams?question=` 或 `#/past-exams/written?question=`，補齊期貨三科科目名稱，並把答案納入 fuzzy 文字。搜尋測試新增章節 highlight、formulaNote、計算／申論參考解答與期貨題目四項斷言，並檢查索引總數 7,813。索引維持 lazy load，原始約 4.27 MB、gzip 約 1.23 MB。驗證器 398,802 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-09 統計學習重點顯示直接關聯題數：統計章節的概念卡新增「N 題」徽章；沒有直接考古題的學習重點顯示「暫無直接考古題」，章節下方說明統計學是共同基礎科目、部分純統計概念在目前題庫沒有直接題目，不強行連結。以 `statistics-08` 為例，單母體／雙母體檢定、型一／型二錯誤與 ANOVA 顯示暫無直接考古題；`check-ui.js` 新增 `statistics-empty-concept` 斷言。

2026-12-09 統計學考古題改為每個學習重點即時呈現：參考題組解析的按鈕版面，統計章節在每個學習重點內容結束後插入「本節相關考古題」；按鈕以年份、場次、題號呈現，hover 100ms 後顯示題目與選項預覽，點擊就地展開答案、解題摘要與逐選項分析，計算／申論題則展開完整參考解答與「在題庫中開啟題目」連結。原本章末與章節內舊式「考古題解題」清單已改為收合的「進階解題範例」，不再佔用主要版面；章末只保留概念總覽與各概念直接題數；沒有直接題目的學習重點顯示「目前考古題沒有直接對應這個學習重點」。`content-statistics-question-index.js` 由 146 題的精簡索引擴充為含選項、答案、逐選項解析與計算／申論參考解答（約 227 KB），只載入被關聯的題目，不載入 7,168 題完整題庫。`check-ui.js` 新增 hover 預覽、點擊展開答案與選項分析、章末無清單、空白學習重點提示等斷言。驗證器 399,521 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-09 將學習重點考古題練習擴及所有考試科目：章節頁的共用考古題元件改為比照題組解析的 chip、hover tooltip 與就地展開；總體、投資、會計、期貨三科在每個節次／學習重點結束後顯示考古題按鈕，法規章節則在每條條文後使用同一元件。選擇題 tooltip 會以綠色標示正確選項；點擊後顯示答案、解題摘要與逐選項分析，計算／申論題顯示完整參考解答。tooltip 與展開面板支援 390px／1280px、深淺主題與 0 水平溢出。統計學題目索引同步擴充為 146 題的選項、答案與解析資料；其他科目只在載入章節時使用該章題目，不增加全量索引。設計規範已將統計學考古題版面、tooltip 正確選項顏色、空白學習重點提示與其他科目沿用方式寫入 `specs/006-site-design/spec.md`。驗證器 399,521 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-09 統計學 statistics-07 新增債券拔靴法：在學習重點 3「點估計與估計量性質」下加入「四、拔靴法的概念與應用」「五、計算範例：1 年期到 3 年期即期利率」「六、核心公式與利率比較」三個小節；以 1／2／3 年期債券價格逐期反推即期利率，附三種債券資料表、YTM／即期利率／遠期利率比較表與核心公式，並新增 6 張名詞卡與 3 條考試重點。內容明確區分債券市場的拔靴法（利率期限結構校準）與統計重抽樣的 bootstrap。KaTeX 行內公式增為 10,940 個；驗證器 399,707 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-10 修正公式堆疊把 `\\[8pt]`／`\\[6pt]` 間距參數顯示成文字的問題：`splitTopLevelTex()` 在 `\\` 換行後沒有吃掉選用間距，導致下一行被 `\boxed{}` 包住時顯示 `[8pt]`。現在會跳過 `[...]` 間距，統計 07–12 等章節的堆疊公式只顯示獨立方框，不再出現 `[8pt]`、`[6pt]`。`check-ui.js` 新增 `.katex-html`／`.katex-fallback` 間距外洩斷言，並對統計 07–12 章節做內容檢查；掃描 137 個章節、3 個公式專區、考古題與申論題頁面，0 外洩、0 `.katex-error`。驗證器 399,707 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-10 統計學名詞速查改為預設收合並加入 hover 名詞卡：章節的「名詞速查」改成 `<details>`，預設不展開；名詞在該節內容第一次出現時以與名詞卡相同的藍色標示，滑入、鍵盤聚焦或點擊顯示縮寫、英文全名、中文名與定義，例如 MSB 顯示 `Mean Square Between`／組間均方、MSW 顯示 `Mean Square Within`／組內均方。新增 MSB、MSW、SSB、SSW、Tukey HSD、PD、LGD、EAD、ARMA、SARIMA 10 張名詞卡，並建立統計縮寫對照（ANOVA、CAPM、VaR、SST、SSE、SSR、VIF、OLS、CLT、LLN、EVT、GARCH、ARIMA 等）；搜尋深連結到名詞時會自動展開名詞速查並捲到該卡。同一套 tooltip 也套用到統計學章節的公式區塊：滑入、聚焦或點擊整個公式時，會用單一 tooltip 列出該公式實際使用的全部參數，例如 `Z` 顯示 `Z statistic`／標準化檢定統計量，`p-value`、`P`、`H0`、`α`、`z_obs` 也一併列出；不需精準命中很小的符號。公式變數優先採用該節公式庫的 `variables`，再用同章其他公式的變數與名詞定義補齊；同一 KEY FORMULA 的多個公式會取聯集並去重。已盤點 124 個統計公式區塊，補上卡方 `O`／`E`、ANOVA `SSB`／`SSW`／`N`、迴歸 `SSR` 等缺漏；`p-value` 被 KaTeX 拆成 `p` 與 `-value` 時仍會納入同一份參數清單。另全面檢查統計學分數：154 個行內分數公式中 147 個升級為 display style，83 個含分數的章節公式分子分母字級均 ≥ 主公式 0.9 倍；tooltip 參數主符號提升至 16px，列距加大，上標／下標仍正常縮小。另修正考古題 hover 預覽在移到公式時未關閉、會停留在畫面上的問題，並讓 KaTeX fbox／stretchy 裝飾線不攔截滑鼠，確保方框內的參數符號真的可以 hover。其他科目暫維持原本展開式名詞速查，未套用新行為。統計學名詞卡增為 339 張、全站 2,698 張；KaTeX 行內公式 10,942 個；驗證器 399,745 項、失敗 0；`check-ui.js` 新增收合、顏色、MSB/MSW tooltip、公式區塊多參數 tooltip、卡方 O/E、ANOVA SSB/SSW、迴歸 SSR 覆蓋、12 章分數字級、tooltip 參數字級、考古題預覽移到公式後關閉、390px 不溢出與名詞深連結檢查。

2026-12-10 依考試範圍把債券拔靴法移到投資學：統計學第 7 章恢復為 4 個學習重點，刪除原本新增的「學習重點 5」，統計 Bootstrap 留在抽樣與信賴區間內容，並在信賴區間小節加註「不要和債券市場的拔靴法混淆」。債券拔靴法整組移到投資學第 7 章「債券價格與收益率」的「學習重點 4：利率期限結構」下，新增「拔靴法：從債券價格反推即期利率」「1 年期到 3 年期計算範例」「核心公式與利率比較」三個小節，以及 4 張名詞卡、3 條考試重點、債券價格公式與兩個表格；即期利率、遠期利率沿用題庫補充的既有名詞卡。投資學公式專區同步新增拔靴法公式，增為 92 條。統計學回到 37 個學習重點、37 個知識概念、88 條公式、333 張名詞卡；全站 335 個學習單元、2,696 張名詞卡。`check-ui.js` 的拔靴法斷言改到 `investment-07` 第 4 節，統計公式專區恢復 88 列，投資學公式專區增為 92 列。驗證器 399,753 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-10 統計學依 12 章全文檢視重新設計：新增第 3 章「學習重點 4：股價指數編製與市場指標」（市值／價格／等權重、除數調整、價格與總報酬指數）、第 5 章「學習重點 4：最小變異數組合與相關係數特例」（MVP 權重、ρ=+1／0／−1、等權重 n 資產極限）、第 9 章「學習重點 4：最小變異數避險比率與避險效果」（h*=Cov(ΔS,ΔF)/Var(ΔF)=ρσS/σF、HE=ρ²）。補上 Chebyshev、季增率年化、Wiener／GBM、常態臨界值表、單母體變異數／兩比例／卡方適合度、Jarque-Bera、迴歸係數 t 與信賴區間、整體 F 的 R² 形式、BP／White／DW、EWMA、GARCH 長期變異數、共整合、組合 VaR、回溯測試／Kupiec POF、追蹤誤差等公式與解說。把有限母體修正移到第 7 章，移除第 1 章錯置的簡單報酬與有限母體公式；第 7 章刪除與第 1、8 章重複的抽樣方法與適合度／獨立性／ANOVA 名詞，改以跨章連結。靜態章節頁的「本章公式」改從完整 `STATISTICS_FORMULAS` 產生，不再只列 `FORMULA_TEX` 的每節一條。統計學增為 40 個學習重點、40 個知識概念、118 條公式、357 張名詞卡；全站 338 個學習單元、2,720 張名詞卡、164 組 KaTeX 公式、11,023 個行內公式。驗證器 400,678 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-10 統計學第 6、7 章補齊分配地圖與其他常用分配：第 6 章新增「學習重點 4：其他離散分配：超幾何、幾何與負二項」與「學習重點 5：其他連續分配：Gamma、Beta、Weibull 與厚尾分配」；第 7 章新增「學習重點 5：抽樣分配關係、非中央分配與檢定選擇」。兩章第一個學習重點加入「本章分配地圖／抽樣分配地圖」表，依離散、連續、檢定分配整理名稱、使用場景與注意事項；靜態章節頁同步輸出概要表。新增超幾何、幾何、負二項、多項、Beta-binomial、Gamma、Beta、Weibull、Cauchy、Pareto、t 平方=F、非中心參數等 12 條公式與 20 張名詞卡。統計學增為 45 個學習重點、45 個知識概念、146 條公式、396 張名詞卡；全站 343 個學習單元、2,607 張名詞卡、169 組 KaTeX 公式、11,139 個行內公式。驗證器 402,136 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-10 統計學補齊兩波應用與檢定：第 7 章新增「學習重點 6：統計拔靴法與模擬」，以有放回重抽樣、Bootstrap 標準誤、百分位數 CI、block bootstrap 與債券拔靴法比較表，明確區分統計重抽樣與投資學的利率期限結構校準。第 8 章新增「學習重點 4：多重比較、無母數與常態性檢定」，補 Bonferroni／FDR、Wilcoxon／Mann-Whitney／Kruskal-Wallis、Shapiro-Wilk／Anderson-Darling。第 10 章補 Cook's distance、槓桿值、RESET、Chow 與 Newey-West HAC；第 11 章補 AR(1) 長期均值與半衰期、GARCH 多期預測；第 12 章補 Component／Marginal VaR、Christoffersen 獨立性檢定、GPD／POT，並加入與投資學第 17 章績效指標的分工表；第 6 章補 Copula 與 EVT。新增 16 條公式與 30 張名詞卡。統計學增為 45 個學習重點、45 個知識概念、146 條公式、396 張名詞卡；全站 343 個學習單元、2,607 張名詞卡、169 組 KaTeX 公式、11,139 個行內公式。驗證器 402,136 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-10 統計學內容校正與小公式補強：修正第 5 章完全避險定義（ρ=−1 不需放空，ρ=+1 才需放空）、第 2 章簡單報酬率「直接加總」措辭、第 8 章 Wilcoxon／Mann-Whitney 秩和換算、ANOVA 的 MSW 分母統一為 N−k、Jarque-Bera 的原始峰態符號；第 12 章 Component VaR 改用 CompVaR 避免與 CVaR 衝突、Kupiec 明訂 p=1−α、存活者偏誤統一為倖存者偏誤；第 10 章 HC 與 HAC 的 Ω 矩陣分開標記。清除第 7 章重複的標準誤／Bootstrap／重抽樣名詞、第 8 章重複的兩比例檢定、第 3 章重複的 CPI 與追蹤誤差、第 11 章重複的回溯測試、第 6 章重複的 GPD；第 7 章第一段改為實質的抽樣分配定義，Bootstrap 與債券拔靴法的比較也寫進第一段。補上波動度年化、相關係數 t 檢定、卡方獨立性期望次數與自由度、避險口數、Fama-French 三因子迴歸、常態 ES 共 6 條公式。統計學維持 45 個學習重點、45 個知識概念，增為 152 條公式、393 張名詞卡；全站 343 個學習單元、2,604 張名詞卡、169 組 KaTeX 公式、11,162 個行內公式。驗證器 402,270 項、失敗 0；完整 `check-ui.js` 128 個 route/viewport/theme 檢查通過。

2026-12-10 統計學進入 P0 知識關聯建設：新增 9 題人工確認的考古題關聯，`content-statistics-links.js` 由 146 題增至 155 題、247 個概念關聯。新增題目涵蓋股價指數編製與費城半導體指數（107Q2-investment-15、107Q2-investment-27）、最小變異數組合與 ρ=−1 完全避險（110Q3-investment-16、110Q3-investment-19）、最小變異數避險比率與 Beta 避險口數（futures-105Q2-futures-derivatives-31、108Q1-investment-22），以及統計拔靴法用於小樣本與 VaR 估計（futures-106Q1-futures-risk-21、futures-107Q3-futures-risk-17、futures-114Q1-futures-risk-33）；Bootstrap 題目均為統計重抽樣，沒有和投資學第 7 章的債券即期利率拔靴法混用。統計學科目頁與靜態總覽新增「知識覆蓋率」面板，顯示 45 個概念中有 37 個有直接考古題（82%）、155 題人工確認題目、247 個概念—題目關聯，以及 152 條公式中有 124 條所屬概念有題目；另可展開 8 個待補概念與 28 條待補公式清單。`check-ui.js` 新增 1280／390、深淺主題的覆蓋率面板路由檢查；驗證器 402,387 項、失敗 0；完整 `check-ui.js` 132 個 route/viewport/theme 檢查通過。

2026-12-10 統計學 P1 第一波：公式計算練習。新增 `content-statistics-exercises.js` 與 `#/statistics/practice`，收錄 28 題本站自編練習，對應 28 條目前沒有直接官方考古題的公式，涵蓋均方誤差、比例標準誤、兩獨立／成對 t、ANOVA、多元迴歸與 OLS 矩陣解、卡方變異數／適合度／獨立性、兩比例、Jarque-Bera、超幾何、幾何、負二項、多項、Beta-binomial、Gamma、Beta、Weibull、Cauchy、Pareto、t 平方等於 F、非中心參數、Bonferroni／FDR、Wilcoxon／Mann-Whitney、Kruskal-Wallis 與高斯 Copula。每題有已知條件、答案、至少兩個計算步驟、常見錯誤與公式／概念綁定；頁面明確標示「本站自編、非官方考古題」，不新增或改寫 7,168 題選擇題與 645 題計算／申論題。統計學科目頁、公式專區與靜態總覽新增計算練習 CTA；知識覆蓋率面板增加「28 / 152 公式有專屬計算練習」與「28 / 28 零題目公式已補練習」，並可展開 28 條已有練習的公式清單。`check-ui.js` 新增 1280／390、深淺主題的計算練習路由與內容斷言；驗證器 403,981 項、失敗 0；完整 `check-ui.js` 136 個 route/viewport/theme 檢查通過。

2026-12-10 統計學 P1b 高頻核心：計算練習由 28 題增至 63 題，新增 35 題，涵蓋算術平均、樣本變異數、變異係數、幾何平均、Z 分數、貝氏定理、期望值與隨機變數變異數、共變異數與相關係數、兩資產組合變異數、MVP 權重、二項與 Poisson、對數常態、抽樣標準誤、Z／t 信賴區間、樣本數、Z 檢定、OLS 斜率、R 平方、殘差標準誤、Beta、CAPM、常態 VaR、組合 VaR、ES、時間平方根法則、Sharpe、Treynor、Jensen Alpha、AR(1) 長期均值與半衰期、GARCH 長期變異數與 RMSE。練習頁改為依 10 個章節分組，共 63 題、63 條公式、31 個概念；覆蓋率面板更新為「63 / 152 公式有專屬練習」，零官方題目公式仍維持 28 / 28 已補練習。`check-ui.js` 的練習頁斷言同步改為 63 張卡片、10 組、63 個可展開答案；驗證器 405,824 項、失敗 0；完整 `check-ui.js` 136 個 route/viewport/theme 檢查通過。

2026-12-10 統計學 P1c 進階核心：計算練習由 63 題增至 92 題，新增 29 題。風險管理補常態 ES、ES 分位數積分、Component VaR、Kupiec POF、Christoffersen 獨立性與 GPD／POT；時間序列補 ACF、隨機漫步、ARIMA、移動平均、GARCH 下一期預測、EWMA 與共整合；進階迴歸補調整後 R 平方、整體 F、巢狀 F、AIC／BIC、VIF、穩健標準誤、APT、整體 F 的 R 平方形式、Breusch-Pagan、White、Durbin-Watson、Cook's distance、RESET、Chow、Newey-West 與 Fama-French 三因子。練習頁仍依 10 個章節分組，共 92 題、92 條公式、34 個概念；覆蓋率面板更新為「92 / 152 公式有專屬練習」，零官方題目公式維持 28 / 28 已補練習。`check-ui.js` 的練習頁斷言同步改為 92 張卡片、10 組、92 個可展開答案；驗證器 407,447 項、失敗 0；完整 `check-ui.js` 136 個 route/viewport/theme 檢查通過。

2026-12-10 統計學 P1d 完成 152 / 152 公式練習：計算練習由 92 題增至 152 題，新增 60 題，補齊剩餘公式。第 1–4 章補母體平均、加權平均、中位數、樣本標準差、簡單／對數報酬、CAGR、偏態、峰態、Chebyshev、年化波動度、Laspeyres／Paasche、GDP 平減指數、名目轉實質、Fisher、成長率、72 法則、季增率年化與加法法則；第 3–7 章補市值／價格加權指數、指數除數、總報酬指數、情境變異數、期望損失、樣本共變異數、組合報酬／變異數、完全避險權重、等權重變異數、相關係數 t、常態密度、均勻、指數、Wiener、GBM、有限母體標準誤、CLT 與 t 統計量；第 7–12 章補卡方／F 統計量、設計效果、Bootstrap 標準誤與百分位數 CI、迴歸線、OLS 截距、斜率標準誤、係數 t／CI、避險比率、避險效果、避險口數、AR(1)、GARCH、資訊比率、Sortino、最大回撤、回溯穿透率與追蹤誤差。練習頁現在涵蓋全部 12 章、152 題、152 條公式、43 個概念；覆蓋率面板顯示「152 / 152 公式有專屬練習」與「28 / 28 零題目公式已補練習」。`check-ui.js` 斷言同步改為 152 張卡片、12 組、152 個可展開答案；驗證器 410,539 項、失敗 0；完整 `check-ui.js` 136 個 route/viewport/theme 檢查通過。

2026-12-11 統計學與投資學跨科連結：投資學第 5 章學習重點 5「總風險分解（單因子模型）」第 8 小節改為兩層：先用一般共同因子 \(F\) 推導 \(\operatorname{Cov}(R_A,R_B)=\beta_A\beta_B\sigma_F^2+0+0+0\)，再以 \(F=R_m\) 說明市場模型特例 \(\operatorname{Cov}(R_A,R_B)=\beta_A\beta_B\sigma_m^2\)；三個 0 只出現在推導，正式公式方塊同時列出 F 與 \(F=R_m\) 兩層，公式庫只保留標準公式。統計學第 5 章學習重點 3 新增「跨科連結」卡片，連到投資學第 5 章學習重點 5；互動章節頁與靜態章節頁都會渲染，並以 `section.crossLinks` 作為單一資料來源。驗證器新增跨科連結格式、統計學第 5 章必要連結與投資學 `+0+0+0` 展開式檢查；`check-ui.js` 新增兩項內容斷言。驗證器 410,564 項、失敗 0；完整 `check-ui.js` 136 個 route/viewport/theme 檢查通過。

2026-12-11 本機 UI 測試改為一次性腳本：新增 `site/scripts/check-ui-local.sh` 與 `npm run test:ui`，測試前自動啟動 `serve-static.js`、等待 HTTP 200，執行 `check-ui.js` 後透過 `trap` 關閉伺服器；中斷或失敗也會清理。這取代原本把 `npm run serve` 留在背景一小時的做法，避免 timeout 通知與背景伺服器殘留。需要手動控制時仍可使用 `npm run serve`，但測試後應立即停止。

## 更新流程

1. 先更新 `documents/` 下的來源目錄。
2. 修改對應的 `site/assets/content-*.js`；不要用另一個科目的章節補洞。模型圖變更則修改 `site/assets/diagrams-macro*.js`、`diagrams-investment.js` 或 `diagrams-accounting.js`，確認 `sectionTitle` 仍與節次相符。學派演進圖修改 `content-macro-evolution.js`；模型名稱與諾貝爾資料仍分別以 `diagrams-macro*.js`、`content-nobel.js` 為單一來源。諾貝爾年表修改 `content-nobel.js`，圖組修改 `diagrams-nobel.js`，維持 58 屆資料與 17 組模型的對應。
3. 執行 `npm ci` 安裝固定版本工具，再執行 `bash site/scripts/verify.sh`，一次完成核心 bundle／靜態頁建置、JavaScript 語法與內容平行檢查、SEO 驗證與 `site/version.json`；確認內容與網址差異都已被處理。通過後 commit、push `main`，GitHub Actions 會自動部署；可用 `bash site/scripts/check-live.sh` 比對正式站版本。
4. 用瀏覽器檢查首頁、四個科目頁（含每章「選擇題 N 題 · 頻率 X%」與「申論題 N 題 · 頻率 X%」；總體含第 12–14 章與學派演進圖）、至少一個含模型圖的總體章、`#/models/macro`、`#/models/macro?model=<anchor>` 的模型卡跳轉與高亮、`#/macro/evolution`（舊網址 `#/subject/macro?evolution=1` 仍可開啟）、`#/nobel`、`?group=`／`?year=`／`?table=`／`?models=` 跳轉、搜尋入口（含會計名詞）、`#/sources`、`#/past-exams` 的年度／科目篩選與作答、`#/past-exams/written` 的年度／科目篩選、`#/investment/formulas` 的公式總表、`#/investment/technical` 的技術分析 50 指標、`#/chapter/investment-14` 的綁定公式，會計第 14、15、23 章，以及證券法規章節；章節頁另檢查選擇題展開解答後在原選項顯示正解與說明。
5. 若修改模型圖，確認總覽頁與原章節顯示相同內容；可暫時修改記憶體中的 `MACRO_DIAGRAMS`、`INVESTMENT_DIAGRAMS`、`ACCOUNTING_DIAGRAMS` 或 `NOBEL_DIAGRAMS`，切換路由檢查資料綁定。諾貝爾頁是 `NOBEL_DATA`／`NOBEL_DIAGRAMS` 的唯一呈現頁；模型總覽不重複列諾貝爾模型。
6. 在桌機與 390px 寬度檢查頁面沒有水平溢出；諾貝爾頁為 17 組模型，每組在桌機左右 1:1、900px 以下為單欄，模型圖可在圖表區內滑動；年份下拉可切換所屬模型並捲動，屆別晶片只切換屆別資料；並以 `file://` 開啟確認可閱讀。
7. 若修改公式或模型圖，依 `SOURCES.md` 與 `documents/content_review_checklist.md` 記錄校對結果；29 條投資／總體公式與 21 張既有總體模型圖已完成公開教材核對；新增國民所得會計帳流程圖、NFIA 觀念圖、投資學 19 張教學圖（含 4 張 MMD 推導圖）與會計學 9 張教學圖（含 1 張 MMD 推導圖）為教學示意，尚未逐條教材核對；其他屆諾貝爾原始文獻與會計例題原始試卷逐題全文比對前保持「待查」；會計例題算術覆核已完成（review 2.3）。
8. 若修改首頁 head、路由 title／description 或 SEO 資產，檢查 canonical、Open Graph／Twitter Card、JSON-LD 是否為合法 JSON、`robots.txt`／`sitemap.xml`／`llms.txt` 是否回傳 200，以及關閉 JavaScript 時 `<main>` 的靜態摘要是否仍可讀；sitemap 不列 hash fragment URL。
9. 若修改科目、章節、考古題、考前猜題、時事或諾貝爾資料，先依序執行 `node site/scripts/build-practice-year-bundles.js`、`node site/scripts/build-chapter-data-bundles.js`、`node site/scripts/build-past-search-index.js`、`node site/scripts/build-core-bundle.js`、`node site/scripts/build-static-landing-pages.js`，重新產生年度分包、章節分包、搜尋索引、核心 bundle、82 個靜態頁與 `sitemap.xml`；若移動計算／申論題，另同步 `content-exam-solutions-*.js` 的解題範例並重跑章節分包。再抽查 `/subjects/macro/`、`/chapters/`、`/chapters/macro-06/`、`/past-exams/`、`/exam-forecast/`、`/macro-current/`、`/nobel/` 的 title、canonical、JSON-LD 與連回互動版的按鈕。

## 設計限制

- 靜態網站；建置與驗證由 Node 腳本執行，部署由 GitHub Actions 完成；瀏覽器執行時不載入外部套件。
- 模型圖是概念示意，用於理解曲線方向與移動，不提供互動拖曳、數值模擬或實證估計。
- 模型總覽頁是唯讀聚合視圖，不是另一份內容或線上編輯器；更新來源仍是 `diagrams-macro*.js`，變更後重新載入即可在章節頁與總覽頁看到同步結果。
- 窄螢幕下模型圖保留最小寬度，可在圖表區塊內水平滑動，並顯示「圖表較寬」提示；頁面本身不會水平溢出。
- 章節進度存在 `localStorage`，鍵名為 `analyst-prep-progress-v2`；考古題作答存在 `analyst-past-exam-progress-v1`；考古題年度／科目篩選存在 `analyst-past-exam-filter-v1`；複習題存在 IndexedDB 的 `analyst-review-db`（不可用時退回 `analyst-review-questions-v1`）；主題鍵名為 `analyst-theme`；全站風格鍵名為 `analyst-site-style`。投資學章節已重建，因此不使用舊版 `v1` 章節進度，避免舊章節 ID 對應到新章節。
- 不做即時行情、會員或後端同步；考古題練習是靜態題庫，答案與得分只存在瀏覽器，換裝置不會同步。
- 考古題收錄證券四科 107–115 年與期貨三科 105–115 年選擇題；107–108 年解答由使用者提供的逐題轉錄檔匯入，並與公開解答 PDF 及原始 JPG 解答抽查核對。計算／申論題提供本站參考解答（非官方），期貨三科 105–115 年 297 題已納入；不提供自動評分，也不宣稱解答為官方答案。
- 諾貝爾年表以使用者提供的《諾貝爾經濟學獎歷年學說》為表格來源；58 屆年份與得主已於 2026-10-20 對照諾貝爾獎官方 API（0 筆不一致），2026 屆官方公告為 Hall 與 Woodford「for microeconomic foundations of macroeconomic stabilisation」。2019–2020 屆公式與學說方向、2021 LATE 公式與 2022–2024 學說方向已對照官方科學背景（2019、2020 網站公式為概念式），2025 屆公式已依官方科學背景修正，2026 屆公式與學說已對照官方 popular information 與科學背景；2019–2026 代表原始論文書目已核對；2019–2026 每年至少一篇代表論文完成全文抽查（2026 為 Hall；Woodford 2003 專書未逐條），其他屆公式、全文、學說摘述與模型圖仍待原始文獻逐條核對，未完成前不宣稱所有公式經官方認證。
- 會計學目前有 6 張原生 SVG 教學流程圖（`accounting-14#0` 會計循環、`accounting-14#0-2` 主要財務報表架構、`accounting-14#0-3` 借記／貸記常用項目、`accounting-14#0-4` 交易到報表流程、`accounting-15#0` 財務分析總架構、`accounting-23#1` 四表連結）與 1 張 Mermaid 杜邦圖（`accounting-15#2`）；杜邦分析另以 KaTeX 公式與 Mermaid 圖呈現，其餘內容以分錄邏輯、公式與報表勾稽為主；23 章中第 8–11、16–19、21–23 章來源只列章名，章內單元標為「學習重點」，不冒充原書節名。會計公式 A1–A12 已核對：A1、A3、A4、A8、A12 依 IFRS 官方摘要，A5、A7 依 IFRS 9.5.4.1 與 IFRS 16.24，A2、A6、A9–A11 依公開教材；代表性分錄與報表勾稽已檢查，另抽查租賃、收入分攤、遞延所得稅、合併商譽與資本預算；各章例題逐題重算仍待。
- 投資學與總體經濟學 29 條公式與 21 張既有總體模型圖已於 2026-10-20 完成公開教材核對，狀態為「通過（教材）」；#27、#28 另以 BIS 與 SEC 官方資料交叉核對，B15 另以 CBC 官方外匯頁輔助。新增的 `macro-01#2` 國民所得會計帳流程圖、`macro-01#0-2` NFIA 觀念圖與會計學 9 張教學圖（8 張原生 SVG＋1 張 Mermaid 杜邦圖）為教學示意，已通過結構與章節綁定驗證，尚未逐條教材核對。這不是官方對本站全部內容的認證；諾貝爾其他屆原始文獻與會計各章例題逐題重算仍待。
- 外部連結以臺灣官方與繁體中文資料為主；維基百科只用於名詞初步核對。
- 中文介面與內容採臺灣繁體中文；諾貝爾得主姓名、獎項英文名稱、公式符號、GDP／CAPM 等國際通用縮寫，以及教材原文術語保留原文，以便與官方資料對照。

## 授權

本專案的程式碼、版面與建置／驗證腳本採用 [MIT License](../LICENSE)，著作權人為 Solomon Lee。

MIT 授權不涵蓋歷屆考古題、法規條文與主管機關公告（屬原公告單位）、第三方套件（KaTeX、MiniSearch、Pele 等，見 `vendor/` 內授權）及教科書引用內容；轉載或商業使用前請確認來源授權。
2026-12-15 匯入證基會 115 年第 3 次證券投資分析人員（`https://examweb.sfi.org.tw/Download/01/04.pdf`、`04a.pdf`）與期貨交易分析人員（`https://examweb.sfi.org.tw/Download/01/34.pdf`、`34a.pdf`）試題與選擇題解答：新增證券四科 126 題、期貨三科 105 題選擇題（合計 231 題）及證券四科 12 題、期貨三科 9 題計算／申論題（合計 21 題），全部依原題題號、題幹、選項與子題格式匯入；公式以 KaTeX 行內語法呈現，投資學與期貨選擇權題組表格、會計與總體計算題表格式版型、期貨與選擇權申論題到期報酬圖形均以結構化表格／SVG 重建。證券四科 126 題逐選項解析、21 題參考解答與 12 題章節解題同步新增；115 年第 2 次連結更新為 `/Download/02/04.pdf`、`/Download/02/34.pdf`。練習庫現為 64 次、7,399 題選擇題與 666 題計算／申論題（搜尋索引 8,065 題）；驗證器 422,114 項、失敗 0，SEO 1,084 項、失敗 0，站內連結 9,118 條、失敗 0。
2026-12-15 修正考古題科目列未同步重繪：切換「考試」或「年度」後，科目 chips 會立即依目前考試／年度重新計算，選擇「全部考試」且目前年度有證券與期貨場次時恢復顯示七個科目（證券法規、投資學、會計、總體、期貨法規、風險管理、期貨選擇權），避免先前期貨科別的重繪結果殘留造成摘要顯示 7,399 題但科目列只有三科期貨。`check-ui.js` 新增期貨→全部考試的科目列回歸檢查。
2026-12-15 考古題篩選列新增「次別」chips：`#/past-exams` 在年度與科目之間加入「次別」列（全部次別、第 1 次、第 2 次、第 3 次、第 4 次），依目前考試與年度顯示可用次別；`#/past-exams/written` 同步加入年度／次別／科目篩選。次別會套用到題庫列表、模糊搜尋、熱門題型排行與摘要（例如「35/35 題 · 1 個場次 · 115 年 · 第 3 次 · 總體 · 證券投資分析人員」），點選篩選會更新 `analyst-past-exam-filter-v1` 的 `session` 並在重新載入後還原；支援 `?session=3` 查詢參數，切換考試或年度後若選取次別不存在會自動重設為全部次別。`check-ui.js` 更新篩選列標籤與次別持久化回歸檢查；本機 390px／1280px 實測 115Q3 證券總體 35 題、期貨 108 僅第 1 次、申論 115Q3 法規 3 題均正確且 0 水平溢出。
2026-12-15 `#/past-exams` 選擇題頁將 hero 的「開啟解答」按鈕移到練習／瀏覽工具列，緊接在「全部未答」按鈕右側，兩者以 `.past-exam-answer-actions` 群組靠右排列；桌機與 390px 維持相鄰且位於工具列最右側，練習模式與題目瀏覽模式同步顯示／收合並保留 `aria-expanded` 與「開啟解答／收合解答」標籤，hero actions 不再重複出現該按鈕。`check-ui.js` 更新按鈕位置、右側對齊與瀏覽模式切換檢查，past-exams 相關檢查於 1280／390、深淺主題通過。
2026-12-15 考古題選擇題工具列的「開啟解答／收合解答」按鈕改為 `btn btn-small`，與左側「編輯題目」及「全部未答」按鈕同高、同字級、同 padding 與相同外觀，桌面與 390px 維持一致；`check-ui.js` 新增三顆按鈕高度與 computed style 一致性檢查。
