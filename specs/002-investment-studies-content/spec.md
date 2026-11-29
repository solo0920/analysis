# Feature Specification: 投資學學習內容（Investment Studies Learning Content）

**Feature Branch**: `N/A（此工作區不是 Git 儲存庫）`

**Created**: 2026-10-19

**Updated**: 2026-11-29（新增公式呈現規範與 FR-016／FR-017）

**Status**: Draft

**Input**: User description: "依 documents/investment_contents.md 定義投資學章節，不要與總體經濟學混合"

## Scope and Source of Truth

- 投資學的唯一章節權威來源是 `documents/investment_contents.md`。
- 總體經濟學的章節權威來源是另一份文件 `documents/gross_economics_contents.md`（Parts 1–2，第 1–13 章）；兩份文件不得互相混用章節。
- 投資學來源包含 Parts 1–5，共 16 個列出的章：第一章至第十一章、第十三章至第十七章。
- 來源目錄沒有第十二章；本站保留原始編號，不自行補章。
- 來源目錄只提供 Part 名稱、章名與各 Part 起始頁，沒有提供節名或各章頁碼。因此：
  - 章名、章號、Part 名稱與 Part 順序必須與來源一致。
  - 章內「學習重點」是本站編寫的複習單元，不是原書節名，不得標示為官方節次。
  - 頁碼只顯示來源提供的 Part 起始頁，不推測各章頁碼。

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 瀏覽投資學課程大綱 (Priority: P1)

準備「證券投資分析人員考試」的考生需要一個清楚的投資學研讀範圍。他們可以依來源目錄的 Parts 1–5 瀏覽 16 個章，並看到各 Part 的起始頁，以便規劃讀書進度。

**Why this priority**: 這是內容集最核心的價值：讓使用者看得到、找得到完整的投資學章節範圍。沒有這個能力，其餘功能都沒有意義。

**Independent Test**: 開啟投資學科目頁，確認 Parts 1–5 依序出現，且 16 個章名、章號與順序與 `documents/investment_contents.md` 完全相同。

**Acceptance Scenarios**:

1. **Given** 投資學內容已建立, **When** 使用者開啟投資學科目頁, **Then** 畫面依序顯示 Parts 1–5，且每個 Part 下的章名與來源完全相同。
2. **Given** 來源目錄從第十一章直接跳到第十三章, **When** 使用者瀏覽 Part 3 與 Part 4, **Then** 畫面保留第十一章、第十三章的原始編號，不憑空出現第十二章。
3. **Given** 使用者正在檢視某一章, **When** 該章被顯示, **Then** 章名、章號與所屬 Part 均正確，且不會出現總體經濟學的章節。

---

### User Story 2 - 核對投資學範圍完整性 (Priority: P2)

考生或內容審閱者需要確認投資學沒有漏掉任何列出的章，也沒有混入總體經濟學內容。他們可以查看章節總數，並逐章比對標題、編號、Part 與順序。

**Why this priority**: 章節界線正確性直接決定考生是否會讀錯範圍或漏讀投資相關考點。

**Independent Test**: 查看內容摘要，確認投資學顯示 16 章、5 個 Part；逐章比對來源，確認標題、編號、Part 歸屬與順序完全一致，且總體經濟學第 1 至 10 章未出現在投資學科目中。

**Acceptance Scenarios**:

1. **Given** 投資學內容已建立, **When** 使用者查看科目摘要, **Then** 摘要顯示 16 章，並以 Parts 1–5 分組。
2. **Given** 任一列出的章, **When** 與來源文件比對, **Then** 章號、章名、Part 歸屬與全篇順序均與來源一致。
3. **Given** 來源文件沒有第十二章, **When** 使用者檢視完整章節清單, **Then** 第十二章不會被自動補上，也不會被其他章取代。
4. **Given** 總體經濟學內容存在於同一網站, **When** 使用者檢視投資學科目, **Then** 總體經濟學第 1 至 10 章及其節次都不會出現在投資學章節清單中。

---

### User Story 3 - 區分官方章節與複習單元 (Priority: P2)

考生需要知道哪些標題來自原始目錄、哪些是網站為了複習而整理的重點，避免把補充內容誤認為原書節名。

**Why this priority**: 來源只提供章級目錄；若把自行編寫的重點偽裝成官方節次，會降低內容可信度。

**Independent Test**: 開啟任一章，確認章名與 Part 名稱來自來源；章內單元標示為「學習重點」，且關於頁面明確說明來源未提供節名。

**Acceptance Scenarios**:

1. **Given** 投資學來源沒有節名, **When** 使用者開啟章節, **Then** 章內單元以「學習重點」呈現，不以「第1節」冒充來源節次。
2. **Given** 使用者查看頁碼, **When** 該頁碼來自 Part 起始頁, **Then** 畫面標示為 Part 頁碼，不宣稱是該章的精確起始頁。
3. **Given** 使用者查看關於頁面或科目說明, **When** 內容提到章節來源, **Then** 明確區分 `gross_economics_contents.md` 與 `investment_contents.md` 的用途。

### User Story 4 - 以一致的教材式盒裝公式閱讀 (Priority: P2)

考生需要在投資學章節看到一致、可掃讀的公式排版：每個公式各自有清楚的外框，多個公式垂直堆疊，而不是全部塞進單一「KEY FORMULA」卡片或擠在同一行。

**Why priority**: 投資學有大量比率、評價與風險公式；一致的盒裝排列能讓考生快速辨識單一公式、聯立條件與推導步驟。

**Independent Test**: 開啟 `investment-04` 第 2 節、`investment-05` 第 2 節與 `investment-09` 第 3 節，確認每個公式各自 boxed、垂直堆疊，頁面沒有 `KEY FORMULA` 標籤，390px 無頁面水平溢出。

**Acceptance Scenarios**:

1. **Given** 章節只有一個公式, **When** 顯示, **Then** 該公式以一個 `\boxed{}` 外框呈現。
2. **Given** `gathered` 或 `aligned` 多行公式, **When** 顯示, **Then** 每個主要公式各自 boxed 並垂直堆疊；`aligned` 的 `&` 續行先併回上一行，不單獨成盒。
3. **Given** 以 `\qquad` 分隔的多個公式, **When** 顯示, **Then** 拆成多個 boxed 外框，不擠在同一行。
4. **Given** 章節公式區塊, **When** 顯示, **Then** 不出現 `KEY FORMULA` 標籤或外層卡片；公式說明文字 MAY 保留在盒裝公式下方。
5. **Given** 390px 寬度與過寬公式, **When** 顯示, **Then** 公式只在公式區塊內水平捲動，頁面本身 MUST NOT 水平溢出。

---

### Edge Cases

- 來源缺少第十二章時，保留第十一章到第十三章之間的編號跳號，不自行補章。
- 來源只提供 Part 起始頁時，不推測章頁碼；顯示 Part 頁碼並清楚標示。
- 來源沒有節名時，不發明官方節名；補充單元一律標示為「學習重點」。
- 來源章名含「CAPM模型」等未加空格的寫法時，保留來源用字，不自行改寫成不同標題。
- 來源檔案無法讀取時，既有內容維持可瀏覽，並回報最後一次成功更新時間。
- 來源新增、刪除、改名或重排章節時，更新流程必須產生差異報告，不得無聲套用。
- 已含 `\boxed{}` 的公式不得再被外層重複包一層；已完成的 boxed 堆疊應原樣保留。
- `aligned` 中以 `&` 開頭的續行不得自成一個空盒子；必須先併回上一行再 boxed。
- 公式過寬時，只能在 `.formula-stack` 容器內水平捲動，不得讓頁面產生水平溢出。
- 投資學章節公式區塊不得再顯示 `KEY FORMULA` 標籤或外層卡片；公式說明文字不是公式本體，可保留在盒子下方。
- 公式呈現規範只套用投資學章節；會計學、證券法規與總體經濟學的既有公式呈現不因本規範改變。

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: 投資學內容 MUST 以 `documents/investment_contents.md` 作為 Part、章號、章名與順序的唯一權威來源。
- **FR-002**: 內容 MUST 完整涵蓋來源的 Parts 1–5，共 16 個列出的章。
- **FR-003**: 內容 MUST 依來源順序列出 Parts 1–5，並將每一章歸屬於正確的 Part。
- **FR-004**: 內容 MUST 保留來源的章號與章名原始用字，包括第十一章後直接跳到第十三章的編號。
- **FR-005**: 內容 MUST NOT 自行補上第十二章、來源未列出的章，或總體經濟學的章節。
- **FR-006**: 使用者 MUST 能以「Part → 章 → 學習重點」的階層瀏覽投資學內容。
- **FR-007**: 章內補充單元 MUST 標示為「學習重點」，不得標示為來源的「第N節」。
- **FR-008**: 頁碼 MUST 只顯示來源提供的 Part 起始頁，並標示其為 Part 頁碼；不得推測章頁碼。
- **FR-009**: 內容 MUST 顯示投資學的章數（16 章）與 Part 數（5 個 Part）。
- **FR-010**: 內容 MUST 與總體經濟學科目分開呈現；投資學科目中出現的總體經濟學章節數 MUST 為 0。
- **FR-011**: 內容 MUST 標示兩份來源文件與最後一次成功更新時間。
- **FR-012**: 來源變更時，更新流程 MUST 產生差異報告，涵蓋新增、刪除、改名與重排。
- **FR-013**: 來源缺少節名或章頁碼時，內容 MUST 明確標示缺少，不得自行發明。
- **FR-014**: 來源文件無法讀取時，既有內容 MUST 維持可瀏覽，且更新失敗 MUST 被明確回報。
- **FR-015**: 學習重點 MAY 以單一比較表呈現；此類單元 MUST 保留正文並以 `layout: "table-only"` 標示，不強制名詞卡與考試重點。
- **FR-016**: 投資學章節頁的公式區塊 MUST 使用教材式 boxed 堆疊：每個公式各自以 `\boxed{}` 呈現，多個公式以 `gathered` 垂直堆疊；MUST NOT 顯示 `KEY FORMULA` 標籤或外層卡片。單行公式、`gathered`、`aligned`、`\qquad` 分隔與既有 `\boxed` 公式 MUST 依同一規則呈現。
- **FR-017**: 公式區塊在 390px MUST 保留可讀性；過寬公式 MUST 只在公式區塊內水平捲動，頁面 MUST NOT 水平溢出；渲染後 MUST 為 0 個 `.katex-fallback` 與 0 個 `.katex-error`。

### Key Entities

- **投資學內容集**: 代表 Parts 1–5 的完整章級大綱；包含來源文件、Part 數、章數與最後更新時間。
- **Part**: 來源目錄中的五個部分；包含 Part 編號、名稱、起始頁與所屬章清單。
- **章（Chapter）**: 來源目錄列出的投資學主題單元；包含章號、章名、所屬 Part 與全篇順序。
- **學習重點（Study Unit）**: 本站編寫的章內複習單元；不是來源節名，包含主題、名詞、考試重點、記憶句與公式，或是以 `layout: "table-only"` 呈現的單一比較表。
- **公式區塊（Formula Block）**: 章節或子區塊中的公式呈現單元；單一公式以一個 `\boxed{}` 呈現，多個公式以 `gathered` 垂直堆疊；包含原始 TeX、盒裝後 TeX 與下方說明文字，不含 `KEY FORMULA` 卡片。
- **來源目錄文件（Source Contents Document）**: `documents/investment_contents.md`，提供 Parts、章號、章名與 Part 起始頁。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 來源列出的 16 章中，100%（16/16）依來源順序呈現。
- **SC-002**: 來源的 5 個 Part 中，100%（5/5）依序呈現，且每章歸屬正確。
- **SC-003**: 投資學科目中出現的總體經濟學章節數為 0。
- **SC-004**: 章號、章名、Part 名稱與 Part 順序與來源文件的一致率為 100%。
- **SC-005**: 第十二章被誤補或誤顯示的次數為 0。
- **SC-006**: 章內補充單元被標示為官方「第N節」的次數為 0。
- **SC-007**: 審閱者可在 2 分鐘內利用科目頁的 16 章摘要完成完整性確認。
- **SC-008**: 來源文件變更時，100% 的新增、刪除、改名與重排項目都會出現在差異報告中，無聲刪除數為 0。
- **SC-009**: 投資學章節頁的公式區塊 100% 使用 boxed 垂直堆疊；`KEY FORMULA` 標籤數為 0；390px 頁面水平溢出為 0；`.katex-fallback` 與 `.katex-error` 皆為 0。

## Assumptions

- 主要使用者為準備「證券投資分析人員考試」的考生與自學者，內容語言為繁體中文。
- 投資學範圍以 `documents/investment_contents.md` 的 Parts 1–5 為準；總體經濟學範圍以另一份文件 `documents/gross_economics_contents.md` 的 Parts 1–2（第 1–13 章）為準。
- 來源目錄是章級大綱的權威版本，但不提供節名、各章頁碼或章節內文。
- 章內「學習重點」是本站的複習整理，用於補充名詞、考試重點與公式，不主張是原書節名。
- Part 起始頁是紙本教材的參考位置，以文字呈現，不作為自動跳轉連結。
- 內容更新由維護者在來源文件變更後手動觸發，不需要即時同步。
- 本功能不包含使用者帳號、測驗題庫、即時市場資料、投資組合試算或跨裝置同步。

## Out of Scope

- 總體經濟學第 1 至 13 章（`gross_economics_contents.md` 的 Parts 1–2）。
- 來源目錄未列出的第十二章，或任何自行推測的章節。
- 教科書全文、圖表、例題與試題詳解。
- 即時行情、個股分析、投資組合管理與報酬風險試算工具。
- 個人化學習計畫、測驗與成績分析。
