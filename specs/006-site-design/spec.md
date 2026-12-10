# Feature Specification: 全站設計規範

**Feature Branch**: `N/A（靜態網站，直接修改 main）`

**Created**: 2026-11-29

**Updated**: 2026-12-09

**Status**: Implemented

**Input**: User description: 「`no-entry-animation` 寫入全站設計spec。」後續追加：「公式表格的分式字級寫入全站設計spec。」「統計學考古題版面佈置方式寫入spec，其他科目沿用。」

## Purpose

本規格定義分析師備考站的全站設計契約，作為新增頁面、元件與互動時的共同基準。設計 token 的實際數值仍以 `site/assets/styles.css` 的 CSS 自訂屬性為單一來源；本規格負責約束「什麼情況可以使用哪種視覺與動態行為」，避免每個頁面各自實作。

適用範圍：

- `site/index.html` 載入的 SPA 頁面（hash route）。
- `site/scripts/build-static-landing-pages.js` 產生的靜態頁。
- 共用元件、導覽、章節頁、考古題、考前猜題、複習題與搜尋介面。

## Design Scope

### 1. 視覺 token

- 顏色、字體、圓角、陰影與間距 MUST 使用 `:root`／`[data-theme]` 的 CSS 自訂屬性；不得在頁面模板硬編碼新的色碼或重複定義 token。
- 深淺主題 MUST 透過 `data-theme` 切換，不得為單一頁面建立獨立主題。
- 科目色 MUST 透過 `.subject-macro`、`.subject-investment`、`.subject-accounting`、`.subject-law` 的 `--accent` 系列套用。

### 2. 版面

- SPA 頁面容器 `.page` 的水平寬度為 `min(100% - 40px, var(--maxw))`；390px 以下為 `min(100% - 28px, var(--maxw))`。
- `.page` 的上下 padding 為 `0`；頁面與 footer 之間保留 `.site-footer { margin-top: 30px; }`。
- 頁面 MUST 在 390px 與 1280px 不出現水平溢出。
- 靜態頁使用同一組 `.page`／`.landing-page` 版面契約，不得另建一套寬度。

### 3. 狀態命名

- `is-*`：目前狀態，例如 `.is-active`、`.is-visible`、`.is-loading`。
- `no-*`：停用某項預設行為，例如 `.no-entry-animation`。
- 狀態 class MUST 由程式或使用者互動加上／移除，不得寫死在內容資料中。

## Motion Contract

### 4. 預設頁面進場

- `.page > *` 預設播放 `rise-in 420ms ease both`：`opacity 0 → 1`、`translateY(10px) → 0`。
- 此動畫只用於一般頁面渲染；不得用來隱藏尚未載入的內容，也不得延長超過 420ms。
- 搜尋面板等區域性元件的動畫 MUST 使用較短時間（目前 `.search-panel` 為 220ms），不得套用整頁 420ms。

### 5. `no-entry-animation` 契約

`no-entry-animation` 是「本次路由切換不播放頁面進場動畫」的專用狀態 class。

- **FR-001**：class MUST 只加在 `.page` 元素上，不得加在 `html`、`body`、`#main` 或個別內容區塊。
- **FR-002**：`.page.no-entry-animation > *` MUST 套用：
  ```css
  animation: none;
  opacity: 1;
  transform: none;
  ```
- **FR-003**：class MUST 只由 `site/assets/app.js` 的 `render()` 在寫入 `#main` 後加上；不得由內容資料、靜態 HTML、CSS inline style 或使用者輸入產生。
- **FR-004**：class 為一次性路由狀態。`render()` 消耗 `suppressNextPageAnimation` 標記後，class 留在目前 `.page`，直到下一次 render 替換整個頁面；不得寫入 `localStorage`、`sessionStorage` 或跨頁保留。
- **FR-005**：只有下列點擊才會設定 `suppressNextPageAnimation`：
  - 站內 hash 路由連結 `a[href^="#/"]`（header、品牌、快速章節導覽、章節卡、footer）。
  - 主要滑鼠鍵或鍵盤啟用。
  - 沒有 Ctrl／Cmd／Shift／Alt。
  - `event.defaultPrevented === false`。
  - `href` 與目前 `location.hash` 不同。
- **FR-006**：`data-scroll-to` 等會 `preventDefault()` 的原頁錨點、搜尋按鈕、主題切換、摺疊答案與考古題作答 MUST NOT 設定此標記。
- **FR-007**：套用 `no-entry-animation` 時，路由切換 MUST 立即將 `scrollY` 設為 `0`；不得因 `html { scroll-behavior: smooth }` 產生中間捲動影格。
- **FR-008**：`no-entry-animation` MUST NOT 使用 `display: none`、`visibility: hidden`、`height: 0`、`overflow: hidden` 或 `pointer-events: none` 來隱藏內容；它只停用動畫與固定最終視覺狀態。
- **FR-009**：靜態頁的完整頁面載入不套用 `no-entry-animation`；靜態頁仍使用預設 `rise-in`。
- **FR-010**：`prefers-reduced-motion: reduce` 時，全域動畫與過場時間 MUST 縮短至 `0.01ms`；`no-entry-animation` 不得覆寫此設定。

### 6. 其他動態

- 快速章節導覽 tooltip：hover／focus 後延遲 100ms 顯示，移出、scroll、resize 立即隱藏；不得使用原生 `title`。
- 平滑捲動只用於 in-page 錨點與 `data-scroll-to`；路由切換一律使用 instant scroll。
- 不得新增自動輪播、無限循環動畫或超過 420ms 的進場動畫。

## Formula Typography Contract

### 7. 公式表格與公式卡的分式字級

公式表格與公式卡中的分式 MUST 以 display style 呈現，不得因行內排版把分子、分母縮成約 0.7 倍字級。此契約只約束「公式展示區」，不改變正文行內數學。

- **FR-011**：公式表格與選擇權公式卡的公式 MUST 加上 `\displaystyle`；`\frac`／`\tfrac` MUST 轉為 `\dfrac`，包含 `cases` 等環境內的分式。
- **FR-012**：分式分子與分母的 computed font-size MUST 大於等於同一公式主字母字級的 `0.9` 倍；不得只放大外層公式而讓分式維持 text style。
- **FR-013**：轉換 MUST 由 `site/assets/app.js` 的 `formulaTableTex()` 單一實作，並套用於 `renderChapterFormulaMath()`、`ratioFormulaMarkup()` 與 `renderOptionFormulaList()`；涵蓋總體／投資／統計章節公式專區、比率表、核心公式表、技術指標與選擇權公式卡。
- **FR-014**：表格列高 MUST 由公式內容自動撐開，不得以固定高度、`overflow: hidden` 或負 margin 裁切分式；390px 卡片版可在公式區水平捲動，但頁面本身 MUST NOT 水平溢出。
- **FR-015**：正文行內數學（`renderInlineMath()`、變數符號、解題敘述與名詞說明）MUST 維持 inline style，不得因本契約全部改成 display style。
- **FR-016**：未來新增公式表格或公式卡時 MUST 共用 `formulaTableTex()`，不得在個別 renderer 複製 `\displaystyle`／`\dfrac` 轉換邏輯。

## Learning-Point Past-Exam Practice

### 8. 學習重點結束後的考古題練習

統計學章節的每個學習重點 MUST 在內容結束後，立刻顯示「本節相關考古題」區塊；考古題不得只集中在整章最後。其他非條號制科目 MUST 沿用同一個元件，讓每個學習重點結束後都能直接練習考古題。

- **FR-017**：考古題按鈕 MUST 比照題組解析的 chip 版面，以年份、場次、題號呈現；同一個學習重點的所有題目放在同一個 chip 列表。
- **FR-018**：滑入按鈕約 100ms 後 MUST 顯示 tooltip，內容包含題幹與選項；選擇題的正確選項 MUST 以 `qg-preview-option.is-correct` 的綠色樣式標示。
- **FR-019**：點擊按鈕 MUST 就地展開詳情，依序顯示題幹、答案、解題摘要與逐選項分析；計算／申論題 MUST 顯示完整參考解答。不得另開新頁或改變路由。
- **FR-020**：每個學習重點只使用一個詳情面板；切換題目時 MUST 關閉其他題目的展開狀態。詳情中的「在題庫中開啟題目」可連回原題。
- **FR-021**：章末 MUST 只保留概念總覽與各概念直接題數，不得再重複列出整章考古題清單。沒有直接題目的學習重點 MUST 顯示「目前考古題沒有直接對應這個學習重點」。
- **FR-022**：統計學題目索引 MUST 只包含已關聯的 155 題，不得為此載入全部 7,168 題；選擇題索引需含選項、答案與逐選項解析，計算／申論題需含完整參考解答。
- **FR-023**：法規章節以條號為學習單位，MUST 在每條條文後使用同一個考古題 chip 元件；其他科目以節次為學習單位。
- **FR-024**：tooltip 與展開面板 MUST 在 390px、1280px、深淺主題下不造成頁面水平溢出，且 KaTeX 不得出現 `.katex-error`。
- **FR-025**：原有「解題方法」與進階解題範例可保留為收合區塊，但不得作為考古題練習的主體；考古題練習 MUST 由 FR-017 的 chip 元件呈現。
- **FR-026**：公式堆疊與換行 MUST 正確解析 `\\[8pt]`、`\\[6pt]` 等 TeX 間距參數，不得把 `[8pt]` 等字樣顯示在 `.katex-html` 或 fallback；公式內也不得使用 LaTeX 字級命令（`\\tiny`、`\\small`、`\\large` 等）改變字級。

## Term Quick Reference and Formula Symbols

### 9. 統計學名詞速查與公式符號

統計學章節的「名詞速查」MUST 以 `<details>` 呈現並預設收合，summary 顯示名詞數量；名詞在該節內容第一次出現時 MUST 使用與名詞卡名稱相同的強調色。公式區塊的參數符號 MUST 可獨立取得定義，不改變 KaTeX 排版。

- **FR-027**：統計學章節的「名詞速查」MUST 預設收合；名詞在該節內容第一次出現時 MUST 使用與名詞卡 `dt` 相同的強調色。滑入、聚焦或點擊名詞 MUST 顯示 tooltip，內容包含縮寫、英文全名、中文名與定義；行動裝置可點擊開啟，Escape 或點擊外部關閉。tooltip MUST 在 390px／1280px 不造成水平溢出。搜尋深連結到名詞時 MUST 自動展開名詞速查並捲到該名詞卡。
- **FR-028**：統計學章節的公式區塊 MUST 在滑入、聚焦或點擊時，以單一 tooltip 列出該公式實際使用到的所有參數；每一列 MUST 顯示符號、英文全名（若有）與中文意義／定義。不得要求使用者精準命中微小的單一符號。變數定義 MUST 優先採用該節公式庫的 `variables`；常見符號僅在沒有更特定定義時作為 fallback，不得以通用定義覆蓋公式專屬定義。同一 KEY FORMULA 含多個公式時，MUST 取所有公式參數的聯集並依符號去重，每個參數只出現一次。公式工具列 MUST 能從整個公式區塊接收滑鼠命中；裝飾性的 fbox／stretchy 線條不得攔截 pointer events。
- **FR-029**：名詞與公式符號 tooltip MUST 共用同一個 tooltip 元件與約 100ms hover 延遲，不得新增第三方 tooltip library；公式符號標記 MUST 只加在 KaTeX 的 `.katex-html` 顯示層，不得修改 MathML 或公式 TeX。其他科目在完成檢視前 MUST 維持原本展開式名詞速查，且不套用公式符號 tooltip。
- **FR-030**：統計學所有顯示分數的公式（章節公式、行內公式與 tooltip 參數符號）MUST 使用 display style 或 `\dfrac` 呈現，分子與分母的 computed font-size MUST ≥ 同一公式主字級的 `0.9` 倍；上標與下標 MAY 依 KaTeX 正常比例縮小。行內分數 MUST 以 inline-block 撐高行距，不得與上下行文字重疊或造成頁面水平溢出。
- **FR-031**：統計學 MUST 提供 `#/statistics/practice` 公式計算練習頁，練習資料存於 `window.STATISTICS_EXERCISES`，每題 MUST 有穩定的 `id`、`formulaId`、`conceptId`、已知條件、答案、至少兩個計算步驟與常見錯誤。練習 MUST 明確標示「本站自編、非官方考古題」，不得改寫或冒充 7,168 題選擇題與 645 題計算／申論題。練習預設只顯示題目與已知條件，答案與步驟 MUST 以 `<details>` 收合；頁面 MUST 在 390px／1280px、深淺主題下無水平溢出與 `.katex-error`。知識覆蓋率面板 MUST 顯示「公式有專屬計算練習」與「零官方題目公式已補練習」兩個指標，並可連到練習頁。
- **FR-032**：統計學第 5 章 MUST 以 `section.crossLinks` 連到投資學第 5 章學習重點 5；連結 label、href 與 note MUST 完整，互動章節頁與靜態章節頁 MUST 同步渲染。投資學第 5 章學習重點 5 MUST 分成兩層：一般共同因子 \(F\) 的 \(\operatorname{Cov}(R_A,R_B)=\beta_A\beta_B\sigma_F^2\)，以及市場模型特例 \(F=R_m\) 的 \(\operatorname{Cov}(R_A,R_B)=\beta_A\beta_B\sigma_m^2\)。推導 MUST 明列 \(\beta_A\beta_B\sigma_F^2+0+0+0\) 並說明三個 0 的來源；正式公式方塊與公式庫 MUST 不得包含 \(+0+0+0\)。

## Verification

- **SC-001**：`check-ui.js` 的 `quick nav no-flicker` 與 `header nav no-flicker` MUST 驗證：切換後 `.page` 具有 `no-entry-animation`、第一個子元素 `animation-name === "none"`、`opacity === 1`、`scrollY === 0`，且無中間捲動影格。
- **SC-002**：`check-ui.js` MUST 在 390px 與 1280px 驗證 0 水平溢出、0 `.katex-error`、0 console error。
- **SC-003**：`bash site/scripts/verify.sh` MUST 通過內容、SEO、連結與版本驗證。
- **SC-004**：`prefers-reduced-motion: reduce` 下不得出現大於 0.01ms 的動畫或平滑捲動。
- **SC-005**：新增頁面若使用 `.page`，不須額外實作 `no-entry-animation`；路由連結會自動套用共用契約。
- **SC-006**：若未來新增其他 `no-*` 狀態 class，MUST 在本規格登記其用途、作用範圍與測試方式。
- **SC-007**：`check-ui.js` MUST 在 `macro-formulas`、`investment-chapter-formulas` 與 `statistics-formulas` 量測 `.formula-library-table .mfrac .mord` 對 `.katex` 的字級比值，且 MUST ≥ `0.9`。
- **SC-008**：`check-ui.js` MUST 在 `#/investment/formulas` 的 `.option-formulas .mfrac` 量測同一比值，且 MUST ≥ `0.9`；1280px 淺色與 390px 深色皆須 0 `.katex-error`、0 頁面水平溢出。
- **SC-009**：公式表格與公式卡在 390px 不得出現分式被固定高度裁切；必要時只能讓公式區水平捲動。
- **SC-010**：`check-ui.js` MUST 在統計學章節驗證 hover 預覽、正確選項綠色標示、點擊展開答案與選項分析、章末不再有考古題清單。
- **SC-011**：`check-ui.js` MUST 在 `investment-05` 與 `law-01` 驗證學習重點／條文後的「本節相關考古題」或「相關考古題」區塊存在。
- **SC-012**：空白學習重點與空白章節 MUST 顯示暫無直接考古題提示，不得留下空白區塊。
- **SC-013**：`check-ui.js` MUST 驗證統計學名詞速查預設收合、名詞顏色與名詞卡一致、MSB／MSW tooltip 含英文全名與中文定義、390px 不溢出，以及名詞深連結會自動展開名詞速查。
- **SC-014**：`check-ui.js` MUST 驗證統計學公式區塊的單一 tooltip 含 `Z statistic`、「標準化檢定統計量」、`p 值`、`機率` 與多個參數列，且在 390px／1280px 不造成水平溢出或 `.katex-error`。
- **SC-015**：`check-ui.js` MUST 逐一檢查統計學 12 章所有含 `.mfrac` 的章節公式與行內公式，排除上標／下標後，分子分母 computed font-size MUST ≥ 主公式的 `0.9` 倍；tooltip 參數主符號字級 MUST ≥ 15px，且 390px／1280px 無水平溢出或 `.katex-error`。
- **SC-016**：`check-ui.js` MUST 驗證 `#/statistics/practice` 在 390px／1280px、深淺主題下可載入，頁面含「本站自編、非官方考古題」與第一題內容，152 題練習與答案 `<details>` 可展開，且無水平溢出或 `.katex-error`。
- **SC-017**：`check-ui.js` MUST 驗證統計學第 5 章第 3 節含連到投資學第 5 章的 `.section-cross-links`，以及投資學第 5 章第 5 節第 8 小節的推導文字含 `0+0+0` 與「市場模型的特例」，但正式公式方塊不含 `0+0+0`。

## Out of Scope

- 不定義新的品牌色、字體或間距數值；token 仍以 `styles.css` 為準。
- 不把 `no-entry-animation` 套用到靜態頁或非路由互動。
- 不移除 `rise-in` 預設動畫，也不改變 420ms 時間，除非另立規格。
- 不新增 JavaScript 動畫框架或第三方 motion library。
- 不把正文行內數學、變數符號與解題敘述全部改為 display style。
- 不引入新的公式排版引擎；KaTeX 仍是唯一公式渲染器。
- 不以固定列高或裁切方式控制公式表格高度。
- 不改變考古題題庫、題目 ID、答案或計分；本規格只處理章節頁的呈現與索引。

## Assumptions

- `.page > *` 的 `rise-in` 定義在 `site/assets/styles.css`。
- `render()` 與路由點擊攔截集中在 `site/assets/app.js`。
- `formulaTableTex()` 是公式表格與公式卡分式轉換的單一來源。
- `check-ui.js` 可在同一個 Chrome CDP page 中依序導覽 header 與快速章節導覽。
- `check-ui.js` 以 computed style 量測 `.formula-library-table .mfrac .mord` 與 `.katex` 的字級比值。
- 非統計科目的考古題來自 `practiceSectionQuestions`；統計學考古題來自 `STAT_QUESTION_INDEX` 的 155 題關聯索引。
- 法規章節的考古題以條號區塊呈現，其餘科目以節次區塊呈現。
