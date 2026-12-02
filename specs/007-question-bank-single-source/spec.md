# Feature Specification: 題庫單一來源與複習題資料一致性

**Feature Branch**: `N/A（靜態網站，直接修改 main）`

**Created**: 2026-12-02

**Status**: Implemented

**Input**: User description: 「題庫應單一來源，不應不同頁面就出現同題目但不同版本，立刻更正；題庫單一來源寫入 spec。」

## Purpose

本規格定義考古題題庫的資料契約：同一題的題幹、選項、答案與解析只能有一份正式來源；練習頁、複習頁、搜尋與其他入口都必須以題目 ID 即時反查，不得各自保存內容快照。複習清單以「使用者選了哪一題」為主，不以題目內容快照作為顯示來源。

此契約解決的實際問題：複習題在加入時曾把當下的 `analysis` 解析快照寫入 IndexedDB，題庫頁更新後，`#/review` 仍顯示舊版選項分析，造成同一題在不同頁面出現不同版本。

相關規格：

- [`specs/003-past-exam-practice/spec.md`](../003-past-exam-practice/spec.md)：考古題練習、搜尋與 sidebar。
- [`specs/004-targeted-testing/spec.md`](../004-targeted-testing/spec.md)：目標式 UI 檢查與全站 smoke test 邊界。

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 同一題在所有入口顯示同一版本 (Priority: P1)

考生在考古題頁看完某題解析後加入複習題，之後從複習頁開啟同一題，看到的題幹、選項、答案與解析必須與考古題頁一致。

**Why this priority**: 題目與解析是備考內容的核心；同一題出現兩個版本會直接誤導考生，也讓使用者無法判斷哪一份才是最新版。

**Independent Test**: 開啟 `#/past-exams?question=109Q4-investment-20`，確認解析顯示「通則／捷徑」新版；加入複習題後開啟 `#/review?question=exam::109Q4-investment-20`，確認兩個頁面的題幹、選項、答案、2 個小標與 6 個區塊公式完全一致，且沒有舊摘要「設存款比例x，5%分位數…」。

**Acceptance Scenarios**:

1. **Given** 題庫頁與複習頁都存在同一題, **When** 兩頁完成渲染, **Then** 題幹、選項、答案與解析文字必須來自同一份正式資料，不得出現版本差異。
2. **Given** 使用者已把題目加入複習清單, **When** 題庫解析更新並重新載入頁面, **Then** 複習頁也顯示更新後的解析，不需要重新加入題目。
3. **Given** 複習清單中存在舊版快照, **When** 使用者開啟複習頁, **Then** 系統忽略舊快照並顯示目前題庫版本，不得要求使用者先清除複習清單。

---

### User Story 2 - 解析改版只改一處 (Priority: P1)

維護者修改某題的 `analysis` 後，練習頁、複習頁與其他顯示該題解析的入口都同步更新，不需要在多個檔案或儲存結構中重複修改。

**Why this priority**: 題庫有 3,710 題；若每個入口都保存一份解析，任何修正都會變成多點維護，長期必然再次出現版本不一致。

**Independent Test**: 只修改 `site/assets/content-past-exams-explanations.js` 中 `109Q4-investment-20` 的 `analysis`，重新建置資產 manifest 後開啟練習頁與複習頁；兩頁都顯示新內容，且複習清單的 IndexedDB 紀錄不需要改寫。

**Acceptance Scenarios**:

1. **Given** 維護者只更新 `PAST_EXAM_EXPLANATIONS` 的 `analysis`, **When** 練習頁與複習頁重新載入, **Then** 兩頁都顯示新解析。
2. **Given** 維護者更新題幹、選項或答案, **When** 複習頁重新載入, **Then** 複習頁以目前題庫資料顯示，不顯示加入當時的舊題幹、舊選項或舊答案。
3. **Given** 搜尋索引由題庫產生, **When** 題庫內容更新, **Then** 搜尋索引必須重新建置，不得成為第二份手動維護的題目來源。

---

### User Story 3 - 複習清單不以內容快照作為顯示來源 (Priority: P2)

複習清單保存題目鍵、題目 ID、類型、加入時間與列表標籤；題幹、選項、答案與解析一律在顯示時從題庫反查。新寫入的紀錄不再保存解析快照；舊紀錄即使保留內容欄位，也不得作為顯示來源。

**Why this priority**: 複習清單是使用者資料，不應該承擔題庫內容快取的責任；把內容與使用者選題分開，才能保證題庫改版後所有入口一致。

**Independent Test**: 檢查新加入的複習題紀錄，確認沒有 `analysis` 解析快照；再手動在舊紀錄加入舊版 `analysis`，重新載入複習頁，確認畫面仍顯示目前題庫解析。

**Acceptance Scenarios**:

1. **Given** 使用者加入一題複習題, **When** 系統寫入 IndexedDB, **Then** 紀錄不得包含 `analysis` 解析快照；列表標籤可以保留，但不得作為題目內容來源。
2. **Given** IndexedDB 中已有含舊 `analysis` 的紀錄, **When** 複習頁渲染, **Then** 舊欄位必須被忽略，不得作為顯示來源。
3. **Given** 題庫載入失敗或尚未完成, **When** 複習頁需要顯示解析, **Then** 系統顯示載入提示或基本答案，載入完成後重新渲染，不得退回舊快照。

---

### User Story 4 - 新入口不得再建立第二份內容 (Priority: P2)

未來新增題目相關頁面或元件時，必須使用共用的題庫查詢與解析函式，不得複製題幹、選項、答案或解析。

**Why this priority**: 單一來源不是一次性的修正，而是持續的資料契約；沒有規範時，新頁面很容易再次用「先存一份比較快」的方式造成分裂。

**Independent Test**: 新增任何顯示考古題的頁面時，程式碼只透過 `examQuestionMap`、`pastExamExplanationFor()`、`pastExamAnalysisContent()` 或等價的共用查詢取得內容；不得在頁面狀態、localStorage 或 IndexedDB 中保存題目內容作為顯示來源。

**Acceptance Scenarios**:

1. **Given** 新頁面需要顯示選擇題, **When** 取得題幹、選項、答案與解析, **Then** 必須以題目 ID 從正式題庫與解析資料反查。
2. **Given** 新頁面需要保存使用者狀態, **When** 寫入儲存空間, **Then** 只能保存題目 ID、識別鍵與進度，不得保存題目內容快照。
3. **Given** 程式碼審查發現重複的題目內容, **When** 合併前檢查, **Then** 必須改為共用查詢或標記為衍生資料並由建置流程產生。

---

### Edge Cases

- 複習清單是在舊版網站加入的，IndexedDB 紀錄含 `analysis` 快照；新網站必須忽略該欄位，不得顯示舊解析。
- `PAST_EXAM_EXPLANATIONS` 尚未載入時，複習頁先顯示「完整選項解析請回原題庫頁面查看」或載入提示；載入完成後必須自動重繪為最新解析。
- `file://` 開啟時沒有伺服器快取；仍必須以相同題庫資料顯示，不得因路徑不同而讀取另一份內容。
- 章節頁使用 `CHAPTER_DATA` 的題庫切片；切片只是完整題庫的子集，不得改寫題目內容或建立另一版解析。
- 計算／申論題、考前猜題與複習題使用不同題型；各題型只能有一個正式內容來源，複習清單不得保存其內容快照。
- 題庫更新後，舊的搜尋索引可能仍在瀏覽器快取中；建置流程必須更新資產 manifest 或版本，讓瀏覽器取得新索引。
- 解析載入失敗時，頁面不得顯示上一個版本的快照；應顯示目前答案與可重試的載入提示。

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: 每一道考古題 MUST 有一個正式內容來源；選擇題以 `PAST_EXAMS`／`PAST_EXAMS_YEAR_BUNDLES`／`CHAPTER_DATA` 為來源，計算／申論題以 `PAST_EXAMS_WRITTEN`／`CHAPTER_DATA` 為來源，考前猜題以 `EXAM_FORECAST` 為來源。
- **FR-002**: 選擇題解析 MUST 以 `PAST_EXAM_EXPLANATIONS` 為唯一來源；`analysis` 為完整解析，`summary` 只作為搜尋、摘要或完整解析尚未載入時的備援。
- **FR-003**: 所有顯示題目內容的頁面 MUST 以題目 ID 即時反查正式來源，不得把題幹、選項、答案或解析複製到頁面狀態、localStorage 或 IndexedDB 後作為顯示來源。
- **FR-004**: 複習清單 MAY 保存 `key`、`questionId`、`type`、`addedAt`、列表標籤與舊版相容欄位；MUST NOT 以 `analysis`、`stem`、`options`、`answer` 等內容快照作為顯示來源。新寫入的紀錄 MUST NOT 保存 `analysis` 快照；舊紀錄的內容欄位 MAY 保留，但 MUST 被忽略。
- **FR-005**: `#/review` MUST 以 `examQuestionMap` 取得目前題幹、選項與答案，以 `PAST_EXAM_EXPLANATIONS` 取得目前解析；不得讀取複習紀錄中的舊 `analysis` 欄位。
- **FR-006**: 若複習紀錄含舊版 `analysis`、`stem`、`options` 或 `answer` 欄位，當正式題庫有對應題目時系統 MUST 忽略它們，且 MUST NOT 要求使用者清除複習清單或重新加入題目。
- **FR-007**: `#/past-exams` 的解析摘要 MUST 優先使用 `analysis`；`summary` 只在沒有 `analysis` 時作為備援，且不得在完整解析存在時顯示舊摘要。
- **FR-008**: 解析尚未載入時，頁面 MUST 顯示載入提示或目前答案，並在解析載入完成後重新渲染；MUST NOT 退回上一個版本的內容快照。
- **FR-009**: 搜尋索引 MUST 由正式題庫與解析資料建置；索引可以包含衍生文字，但 MUST NOT 成為手動維護的第二份題目或解析來源。
- **FR-010**: 任何新增頁面、元件或互動若需要題目內容，MUST 使用共用查詢函式或等價的正式來源查詢；程式碼審查必須拒絕在頁面層重複保存題目內容。
- **FR-011**: `check-ui.js` MUST 包含複習頁解析回歸檢查，涵蓋 1280px／390px、深淺主題，確認新解析標題、舊摘要不得出現、KaTeX 數量、區塊公式數量、0 `.katex-error` 與 0 水平溢出。
- **FR-012**: `validate-content.js` MUST 持續驗證 `analysis` 的 KaTeX 編譯與題目 ID 對應；題庫或解析變更後 MUST 重建資產 manifest，讓瀏覽器取得新版本。
- **FR-013**: 題庫內容或解析更新後，練習頁、複習頁與搜尋入口 MUST 在重新載入後反映同一版本，不得需要使用者手動清除瀏覽器資料。
- **FR-014**: 題庫的年度與章節分包 MUST 視為同一份完整題庫的切片；分包載入不得改寫題目內容，也不得建立第二套解析。

### Key Entities

- **canonical question**: 正式題庫中的一題，包含 `id`、題幹、選項、答案、科目、年度、章節與題型。
- **canonical explanation**: `PAST_EXAM_EXPLANATIONS` 中的一筆解析，包含 `summary`、`analysis` 與逐選項說明。
- **review item**: 使用者的複習清單紀錄，只代表「要複習哪一題」；內容由題目 ID 即時反查。
- **live resolver**: 以題目 ID 取得目前題目與解析的共用查詢，例如 `examQuestionMap`、`pastExamExplanationFor()`、`pastExamAnalysisContent()`、`reviewAnalysisFor()`。
- **legacy snapshot**: 舊版複習紀錄中保存的 `analysis`、`stem`、`options` 或 `answer` 欄位；只能被忽略，不得作為顯示來源。
- **derived index**: 由正式題庫產生的搜尋索引；可重建，不得手動編輯成第二份題目來源。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 同一題在 `#/past-exams` 與 `#/review` 的題幹、選項、答案與解析文字完全一致；109Q4 投資學第 20 題在兩頁都顯示「通則／捷徑」、2 個小標、6 個區塊公式與 15 個 KaTeX。
- **SC-002**: 只修改 `PAST_EXAM_EXPLANATIONS` 的 `analysis` 後，練習頁與複習頁在重新載入後都顯示新內容；複習清單不需要重新加入。
- **SC-003**: 在 IndexedDB 中手動注入舊版 `analysis` 快照後，複習頁仍顯示目前版本，舊摘要「設存款比例x，5%分位數…」不得出現。
- **SC-004**: 新加入的複習紀錄不包含 `analysis` 內容快照；舊紀錄即使保留該欄位，也不會影響畫面。
- **SC-005**: `check-ui.js` 的 `review analysis` 檢查在 1280px／390px、深淺主題通過；0 `.katex-error`、0 水平溢出。
- **SC-006**: `bash site/scripts/verify.sh` 通過內容、SEO、連結與版本驗證；內容檢查 200,347 項、0 失敗，SEO 612 項、0 失敗，4,320 條連結、0 斷鏈。
- **SC-007**: `file://` 與正式站都顯示同一版本；正式站 `version.json` 的 commit 與目前 `HEAD` 一致。
- **SC-008**: 未來新增題目頁面時，程式碼中不得出現第二份題目內容或解析快照；審查者能以本規格要求改為共用查詢。

## Testing Scope

依 [`specs/004-targeted-testing/spec.md`](../004-targeted-testing/spec.md)：

- 修改 `#/review` 或複習題資料結構時，必須執行 `bash site/scripts/verify.sh` 與 `node site/scripts/check-ui.js --only past-exam`，確認 `review analysis` 與練習頁解析檢查。
- 修改題庫內容或解析時，必須執行 `bash site/scripts/verify.sh`，並以目標題目在 390px／1280px、深淺主題、`file://` 與正式站檢查。
- 修改共用查詢、儲存結構或搜尋索引時，視為跨頁變更，必須執行完整 `check-ui.js` smoke test。
- 測試紀錄必須註明是否執行全站 smoke test；未執行時不得寫成「全站通過」。

## Out of Scope

- 不改變題目內容、答案或解析的學術正確性；本規格只約束資料來源與顯示一致性。
- 不重新設計 IndexedDB schema；舊欄位可以保留，但必須被忽略。
- 不新增後端 API、即時同步或跨裝置複習紀錄。
- 不把搜尋索引拆成多份，也不要求每次載入都重建索引。
- 不把題目內容快取到 Service Worker 或另一個前端儲存層。

## Assumptions

- `PAST_EXAM_EXPLANATIONS` 可能按需載入；複習頁必須在載入完成後重新渲染。
- `examQuestionMap` 在應用程式啟動時由目前載入的題庫建立，並包含選擇題與計算／申論題。
- IndexedDB 中可能存在舊版複習紀錄，含已不再使用的內容快照欄位。
- 搜尋索引由建置腳本從正式題庫產生，瀏覽器只讀取建置產物。
