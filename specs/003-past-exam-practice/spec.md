# Feature Specification: 考古題練習庫搜尋、篩選與無閃爍切換

**Feature Branch**: `N/A（靜態網站，直接修改 main）`

**Created**: 2026-11-28

**Updated**: 2026-11-28

**Status**: Implemented

**Input**: User description: 「把題庫模糊搜尋與年度／科目整合成一個 section；按下各按鈕切換條件時螢幕會閃爍，改成不會閃爍，並寫入 spec。」

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 在同一張卡完成搜尋與篩選 (Priority: P1)

考生進入 `#/past-exams` 後，需要在同一個區塊中輸入題庫關鍵字，並用年度、科目縮小範圍；搜尋結果只包含選擇題題庫，且必須套用目前篩選條件。

**Why this priority**: 搜尋與篩選若分散成兩張卡，使用者會誤以為是兩套獨立功能，也不容易理解「搜尋只作用於目前題庫範圍」。

**Independent Test**: 開啟 `#/past-exams`，確認頁面只有一個 `.past-exam-filter-shell`，其中同時包含 `#past-exam-search-input` 與 `#past-exam-filter-rows`；輸入「存續期間」後，結果列在卡片下方，切換科目時結果同步縮小。

**Acceptance Scenarios**:

1. **Given** 使用者位於 `#/past-exams`, **When** 頁面載入完成, **Then** 題庫搜尋框、搜尋範圍、年度與科目都位於同一個 `section` 內。
2. **Given** 使用者輸入題庫關鍵字, **When** 結果出現, **Then** 只顯示選擇題題庫的題目，並套用目前年度／科目。
3. **Given** 使用者切換年度／科目, **When** 篩選狀態改變, **Then** 搜尋字串保留，結果與摘要依新範圍更新。

---

### User Story 2 - 切換條件不閃爍 (Priority: P1)

考生連續切換年度或科目時，畫面不應該整頁重繪、出現全螢幕載入遮罩、跳回頁首或短暫空白；搜尋框與篩選卡應保持在同一位置。

**Why this priority**: 篩選是考古題頁最頻繁的操作；全頁閃爍會中斷比較與練習節奏，也會讓使用者誤以為頁面重新載入。

**Independent Test**: 在 `#/past-exams` 依序點擊年度、科目；確認 `#main` 的子節點、搜尋輸入框、篩選列容器與練習面板容器仍是同一個 DOM 節點，頁面沒有 `.is-routing`、`#route-loader` 不可見，`scrollY` 不變。

**Acceptance Scenarios**:

1. **Given** 使用者在 `#/past-exams` 且已載入目前年度, **When** 點擊其他年度或科目, **Then** 只更新按鈕狀態、摘要、練習面板與搜尋結果，不呼叫整頁 `render()`。
2. **Given** 使用者正在某個捲動位置, **When** 切換篩選條件, **Then** 捲動位置維持不變（誤差 ≤ 1px）。
3. **Given** 使用者正在搜尋, **When** 切換年度或科目, **Then** 搜尋輸入框的值與 DOM 節點保留，結果依新範圍重新排序。
4. **Given** 切換條件, **When** 更新完成, **Then** 文件根節點沒有 `is-routing`、`#route-loader` 沒有顯示，`#main` 的直接子節點沒有被替換。

---

### User Story 3 - 年度題庫按需載入 (Priority: P2)

考生切換到尚未載入的年度時，系統應在背景載入該年度分包，並在原卡片內顯示載入狀態；載入期間仍保留目前畫面，不顯示全螢幕載入遮罩。

**Why this priority**: 年度分包是既有效能策略；若為了避免閃爍而一次載入全部 3,710 題，會失去分包效益。

**Independent Test**: 從預設 115 年切換到 113 年，觀察摘要顯示「正在載入 113 年題庫…」、年度晶片立即變為 113 年；載入完成後摘要與題數更新，過程中沒有 route loader、`#main` 不變、搜尋框節點不變。

**Acceptance Scenarios**:

1. **Given** 目標年度分包尚未載入, **When** 使用者點擊該年度, **Then** 系統透過 `window.__loadPastYear()` 載入分包，並在現有篩選卡內顯示載入文字。
2. **Given** 年度分包載入中, **When** 使用者再次點擊年度或篩選按鈕, **Then** 操作被忽略或排隊，不會同時啟動第二個年度切換。
3. **Given** 年度分包載入失敗, **When** 錯誤發生, **Then** 系統回復原本年度／科目與搜尋狀態，顯示錯誤提示，不整頁重新載入。
4. **Given** 使用者在切換年度前已捲動到篩選卡, **When** 載入完成, **Then** 捲動位置維持不變。

---

### User Story 4 - 搜尋與篩選狀態可分享 (Priority: P3)

考生重新整理頁面時，目前年度應由 URL 還原；搜尋字串與科目不需要寫入 URL，但切換年度後網址必須同步。

**Why this priority**: 年度是既有 deep link 參數；保持 `?year=` 可讓重新整理與外部連結維持正確年度。

**Independent Test**: 切換到 113 年後確認網址為 `#/past-exams?year=113`；重新整理後仍載入 113 年。

**Acceptance Scenarios**:

1. **Given** 使用者切換年度, **When** 狀態更新, **Then** 網址以 `history.replaceState()` 同步為 `#/past-exams?year=<year>`，且不觸發 hashchange 路由重繪。
2. **Given** 使用者重新整理 `#/past-exams?year=113`, **When** 頁面載入, **Then** 預設顯示 113 年題庫。

---

### User Story 5 - 計算／申論題頁使用同一套搜尋與篩選格式 (Priority: P2)

考生進入 `#/past-exams/written` 時，需要看到與選擇題頁一致的搜尋／篩選版面：年度與科目在 `.past-exam-filter-shell`，搜尋框位於右側題卡上方；能模糊搜尋 348 題計算／申論題，未搜尋時左側 sidebar 顯示目前篩選的全部題目，搜尋時改顯示搜尋結果，右側永遠顯示選取題卡。

**Why this priority**: 兩頁都是考古題練習入口；若格式與操作不同，使用者必須重新學習一次，也容易誤以為申論題沒有搜尋。題目清單與題卡分離，能讓考生在 348 題之間快速切換，不必每次回到長列表尋找。

**Independent Test**: 開啟 `#/past-exams/written`，確認 `.past-exam-filter-shell` 只含 `#written-filter-rows`，`#written-search-input` 位於 `.exam-search-detail` 內、`#written-search-detail` 上方；未搜尋時左側 `#written-search-results-panel` 列出 348 題、右側 `#written-search-detail` 顯示第一題題卡與已展開的參考解答；輸入「存續期間」後 sidebar 改為 7 筆搜尋結果，右側顯示第一筆；點選第二筆後右側題卡與 active 狀態同步更新。

**Acceptance Scenarios**:

1. **Given** 使用者位於 `#/past-exams/written`, **When** 頁面載入, **Then** 年度與科目位於 `.past-exam-filter-shell`，搜尋框位於右側題卡上方；左側 sidebar 顯示目前篩選的全部題目，右側顯示第一題題卡，且參考解答預設展開。
2. **Given** 使用者輸入「存續期間」, **When** 結果出現, **Then** 只顯示計算／申論題庫的題目，並套用目前年度／科目；sidebar 改顯示搜尋結果，右側顯示目前選取題卡與已展開的參考解答。
3. **Given** 使用者點選 sidebar 的其他題目, **When** 題卡更新, **Then** 右側顯示該題、該結果取得 `is-active`／`aria-current="true"`、參考解答展開，搜尋字串保留。
4. **Given** 使用者切換年度／科目, **When** 條件改變, **Then** 篩選列、摘要、sidebar 題目清單與右側題卡原地更新，不整頁重繪；若目前題目不在新範圍內，改選第一題並展開參考解答。
5. **Given** 使用者在 390px 點選 sidebar 題目, **When** 右側題卡更新, **Then** sidebar 與題卡改為上下堆疊，sidebar 保持可捲動高度，畫面捲動到該題卡。

---

### User Story 6 - 選擇題頁使用 sidebar＋右側練習面板 (Priority: P1)

考生進入 `#/past-exams` 時，左側 sidebar 顯示目前年度／科目篩選的題目；輸入搜尋時 sidebar 改顯示搜尋結果；右側顯示目前題目的練習或瀏覽面板。點選 sidebar 題目可直接切換右側題目，不必在長列表中尋找。

**Why this priority**: 選擇題與計算／申論題都是考古題入口；兩頁使用相同的 sidebar／detail 格式，能讓考生一致地在題目之間切換，也讓搜尋結果與目前題目保持分離。

**Independent Test**: 開啟 `#/past-exams`，確認左側 `#past-exam-search-results-panel` 顯示目前篩選題目、右側 `#past-exam-panel` 顯示第一題；點第二題後右側題幹與 `is-active` 同步更新；輸入「存續期間」後 sidebar 改為搜尋結果，點第一筆可載入右側練習面板；清除搜尋後 sidebar 恢復目前篩選題目；390px 時上下堆疊。

**Acceptance Scenarios**:

1. **Given** 使用者位於 `#/past-exams`, **When** 頁面載入, **Then** 左側 sidebar 顯示目前年度／科目篩選後的全部題目，右側顯示第一題的練習面板。
2. **Given** 使用者輸入題庫關鍵字, **When** 搜尋結果出現, **Then** sidebar 標題改為「搜尋結果」、只顯示符合題目；點選結果會載入右側練習面板並同步 active。
3. **Given** 使用者切換年度／科目, **When** 條件改變, **Then** sidebar 題目清單、摘要與右側練習面板原地更新；若目前題目不在新範圍內，改選第一題。
4. **Given** 使用者按「下一題」或「上一題」, **When** 右側題目改變, **Then** sidebar 的 active 題目同步更新，且不重建整個 sidebar。
5. **Given** 使用者在 390px 點選 sidebar 題目, **When** 右側面板更新, **Then** sidebar 與面板上下堆疊，sidebar 保持可捲動高度，畫面捲動到練習面板。
6. **Given** 使用者捲動到年度一覽, **When** 選擇年度卡片, **Then** sidebar 與右側面板更新，年度一覽保留在頁面下方。

### Edge Cases

- 目標年度分包已載入時，切換必須同步完成，不顯示載入文字。
- 目標年度分包正在載入時，重複點擊不得重複載入或回到舊年度。
- 搜尋字串只在年度／科目切換時保留。
- 科目在年度切換時保留。
- `history.replaceState()` 在 `file://` 或受限環境失敗時，畫面仍必須完成切換，不得退回整頁重新載入。
- 載入失敗時，搜尋結果、摘要與練習面板必須回到切換前狀態。
- 搜尋框在第一個字元輸入時只新增／移除篩選卡內的搜尋提示列，不得重建整個篩選列。
- 篩選列載入中不得使用 `opacity` 閃爍或空白遮罩；只用 `aria-busy`、游標與摘要文字表示。

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `#/past-exams` 必須只有一個 `.past-exam-filter-shell`，且同時包含題庫搜尋與年度／科目篩選。
- **FR-002**: 搜尋結果必須列在篩選卡之外、卡片下方；結果點選後載入練習面板。
- **FR-003**: 搜尋只索引目前已載入的選擇題題庫；全部年度時為 3,710 題。不得搜尋章節、名詞或申論題。
- **FR-004**: 搜尋必須套用年度與科目。
- **FR-005**: 年度／科目切換必須以原地狀態更新完成，不得呼叫 `render()`、替換 `#main` 子節點、顯示 `#route-loader` 或加上 `is-routing`。
- **FR-006**: 年度／科目切換必須保留搜尋輸入框節點與搜尋字串、篩選列容器節點、練習面板容器節點與捲動位置。
- **FR-007**: 年度切換必須以 `history.replaceState()` 同步 `?year=`，不得使用會觸發 hashchange 的 `location.hash` 導覽。
- **FR-008**: 年度分包必須透過 `window.__loadPastYear()` 載入；載入期間在現有摘要顯示載入文字，並以 `aria-busy` 標記篩選列。
- **FR-009**: 年度切換不得清除科目。
- **FR-010**: 載入失敗時必須回復切換前的年度、科目、索引與捲動位置，並顯示錯誤提示。
- **FR-011**: 搜尋字串在第一個字元輸入或清除時，只能更新搜尋提示列與結果，不得重建整個篩選列。
- **FR-012**: `check-ui.js` 必須包含無閃爍回歸檢查：切換年度後 `#main` 子節點、搜尋框、篩選列、面板節點不變，且沒有 route loader、`scrollY` 誤差 ≤ 1px。
- **FR-013**: `#/past-exams/written` 必須與 `#/past-exams` 使用相同版面：`.past-exam-filter-shell` 只含 `#written-filter-rows`，`#written-search-input` 位於 `.exam-search-detail` 內、`#written-search-detail` 上方；未搜尋時左側 `#written-search-results-panel` sidebar 顯示目前篩選的全部題目，搜尋時顯示搜尋結果；右側 `#written-search-detail` 永遠顯示目前題卡。
- **FR-014**: 計算／申論題搜尋只索引 348 題計算／申論題庫，支援精確子字串、MiniSearch 前綴／錯字容忍與中文字元 bigram，並套用年度／科目。
- **FR-015**: 點選 sidebar 搜尋結果必須更新右側 `.written-card`、保留搜尋字串、同步 `is-active`／`aria-current`，並展開該題參考解答；不得改為捲動長列表。
- **FR-016**: 計算／申論題的年度／科目切換必須原地更新 `#written-search-results`、`#written-search-detail`、`#written-filter-summary` 與 `#written-filter-rows`，不呼叫 `render()`、不替換 `#main`、不顯示 route loader；年度／科目切換保留搜尋字串。
- **FR-017**: 未搜尋時 sidebar 必須顯示目前年度／科目篩選後的全部題目（預設 348 題），並預設選取第一筆；搜尋結果出現時同樣預設選取第一筆。若目前選取題目不在新清單中，必須自動改選第一筆。
- **FR-018**: 390px 時 sidebar 與右側題卡必須上下堆疊，sidebar 必須保持可捲動高度（不展開 348 題撐高頁面）；點選 sidebar 題目後必須將該題卡捲入視窗。
- **FR-019**: 清除搜尋後 sidebar 必須恢復目前篩選的全部題目，右側保留或改選有效題卡；不得留下空白列表、舊搜尋結果或重複的題卡 ID。
- **FR-020**: `#/past-exams/written` 的右側題卡在頁面載入、搜尋結果出現、切換題目與年度／科目切換後，預設必須展開參考解答；使用者仍可用「收合解答」按鈕收合。
- **FR-021**: `#/past-exams` 必須與 `#/past-exams/written` 使用相同的 sidebar／detail 版面：左側 `#past-exam-search-results-panel` 顯示題目，右側 `.exam-search-detail` 內含搜尋框與 `#past-exam-panel` 練習或瀏覽面板；不得再使用獨立的全寬搜尋結果區塊。
- **FR-022**: `#/past-exams` 未搜尋時 sidebar 顯示目前年度／科目篩選後的全部題目；搜尋時顯示搜尋結果；搜尋筆數顯示於 `#past-exam-filter-summary` 的 `#past-exam-search-status`（`N/總數`），不另設 sidebar 標題。
- **FR-023**: 點選 `#/past-exams` sidebar 題目必須設定 `practiceState.index`、切換為練習模式、更新右側 `#past-exam-panel`、同步 `is-active`／`aria-current`，不得整頁重繪。
- **FR-024**: `#/past-exams` 的「下一題／上一題」切換必須同步更新 sidebar active 題目，不重建整個 sidebar。
- **FR-025**: 390px 時 `#/past-exams` sidebar 與右側面板必須上下堆疊，sidebar 保持可捲動高度；點選題目後必須將右側面板捲入視窗。
- **FR-026**: `#/past-exams` 年度一覽必須保留在 sidebar／detail 版面下方；選擇年度卡片後 sidebar 與右側面板更新，年度一覽不消失。
- **FR-027**: `#/past-exams/written` 與 `#/past-exams` 的 sidebar 題目卡不得顯示 `<small>` metadata 行；年度／科目／次別／章節資訊改放在按鈕 `title` 屬性，讓每題高度維持約兩行題幹。
- **FR-028**: 當焦點在 sidebar 題目按鈕時，`ArrowDown`／`ArrowUp` 必須切換上一題／下一題，右側題卡／練習面板即時更新、active 與焦點同步移動，抵達清單兩端時環繞；不得讓頁面捲動。`#/past-exams/written` 由 `writtenMoveSelection()` 實作，`#/past-exams` 由 `practiceMoveSelection()` 實作。
- **FR-029**: sidebar 題目按鈕的 hover 不得把邊框改成 accent 色；只有 `.is-active`（點選或上下鍵選取）才顯示 accent 外框。非選取項目的鍵盤 focus 使用中性 `--line-strong` outline，避免與「目前選取題目」混淆；`#/past-exams` 與 `#/past-exams/written` 共用同一規則。
- **FR-030**: `#/past-exams` 與 `#/past-exams/written` 的 sidebar 題目卡 padding 必須約為原 `12px 13px` 的三分之一（`4px`），讓 1280px 下題目卡高度約 55px、同一 sidebar 可顯示更多題目；兩個頁面共用 `.past-exam-search-result` 規則。
- **FR-031**: 兩個考古題頁面的篩選列只能有「年度」與「科目」兩列，不得出現「次別」標籤、次別下拉選單、`data-practice-session`／`data-written-session`，也不得有「範圍內精確篩選」列或 `data-practice-search`／`data-written-keyword`；搜尋統一使用上方模糊搜尋框。選擇年度時必須包含該年度全部次別（115 年為 252 題），不得預設只顯示最新一次考試；`?session=` 參數不得再影響結果。
- **FR-032**: `#/past-exams` 與 `#/past-exams/written` 的 sidebar 模糊搜尋必須顯示全部符合結果，不得限制前 12 筆或截斷清單；狀態文字為「共 N 筆」，且 N 必須等於 sidebar 實際題目數。`#/past-exams` 預設 115 年搜「利率」為 52 筆、written 全年度為 95 筆，兩頁都必須完整列出。
- **FR-033**: 兩頁 hero actions 必須有「熱門題型排行」按鈕；開啟後在「科目」列下方顯示「題型」chips，依目前年度／科目統計題幹、選項與題型中的財金／會計／法規／總體專有名詞，依命中題數由高到低排序並顯示題數，至少包含利率、外匯、通膨。點選題型必須同時篩選 sidebar、右側題目與摘要；「全部題型」清除篩選；切換年度／科目時排名與題數重算；收合排行時清除題型篩選。

### Key Entities

- **practiceState**: 目前年度、科目、模式、索引與作答狀態。
- **PAST_EXAMS_YEAR_BUNDLES**: 以年度為鍵的分包資料；`__loadPastYear()` 按需載入。
- **PAST_EXAMS_FULL**: 全部年度題庫；載入後可跳過後續年度分包。
- **filter rows**: `#past-exam-filter-rows`，年度／科目與摘要的容器。
- **search jumpbar**: 搜尋提示列，獨立於篩選列，避免搜尋字串變動時重建篩選列。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 在 390px／1280px、深淺主題、`file://` 與正式站，切換年度／科目時 `#main` 直接子節點變更次數為 0。
- **SC-002**: 同上情境，route loader 顯示次數為 0、`is-routing` 出現次數為 0。
- **SC-003**: 切換前後 `scrollY` 差異 ≤ 1px；搜尋輸入框與篩選列容器 DOM 身分不變。
- **SC-004**: 從預設 115 年切換到 113 年時，年度晶片立即更新，載入完成後摘要顯示 113 年題數；整個過程沒有全頁空白。
- **SC-005**: 「存續期間」在 115 年（全部次別）為 5 筆、全部年度為 58 筆；搜尋字串在年度切換後保留。
- **SC-006**: `check-ui.js` 現有 60 組路由／viewport／theme 檢查與新增無閃爍檢查全數通過。
- **SC-007**: `#/past-exams/written` 未搜尋時 sidebar 顯示 348 題、右側顯示第一題；搜尋「存續期間」7 筆、「股東會」13 筆；1280px 時 sidebar 在左、題卡在右，390px 時上下堆疊且 sidebar 可捲動；預設第一筆、點第二筆後右側題卡與 active 同步；清除搜尋恢復 348 題 sidebar。
- **SC-008**: 目標式檢查 `check-ui.js --only written-exams` 涵蓋 390／1280、深淺主題、未搜尋 348 題 sidebar、搜尋 sidebar、點選切換、預設展開參考解答與清除恢復；`file://` 與正式站同路由通過，0 `.katex-error`、0 水平溢出。
- **SC-009**: `#/past-exams` 未搜尋時 sidebar 顯示目前篩選題目（115 年全部次別為 252 題）、右側顯示第一題；點第二題後右側題幹與 active 同步；搜尋「存續期間」sidebar 顯示符合結果，點結果可載入右側面板；清除搜尋恢復目前篩選題目。
- **SC-010**: `check-ui.js --only past-exams` 涵蓋 390／1280、深淺主題、sidebar 題目列表、搜尋 sidebar、點選切換、清除恢復與年度一覽保留；`file://` 與正式站同路由通過，0 `.katex-error`、0 水平溢出。
- **SC-011**: `#/past-exams/written` 與 `#/past-exams` sidebar 的 `<small>` 數量為 0，題目卡高度約 55px（1280px、348 題清單）；焦點在題目卡時 `ArrowDown` 選下一題、`ArrowUp` 選上一題，右側題卡／練習面板與 active 同步，兩端可環繞，頁面不因方向鍵捲動。
- **SC-012**: hover 非選取題目時 computed border color 與預設相同（不變 accent），outline 為 none；點選或上下鍵選取後才出現 accent border，`is-active` 與右側內容同步；兩個考古題頁面皆一致。
- **SC-013**: 兩個考古題 sidebar 題目卡的 computed padding 為 `4px`，1280px 下前 20 題最大高度不超過 58px（實測 54.66px），且不產生水平溢出。
- **SC-014**: 兩個考古題頁面的篩選列標籤只有「年度／科目」，次別 select 數量為 0、`次別` 篩選標籤數量為 0、`data-practice-search`／`data-written-keyword` 數量為 0；`#/past-exams` 預設 115 年顯示 252 題（兩個次別合計），`?session=115Q2` 不改變題數。
- **SC-015**: 兩頁 sidebar 模糊搜尋「利率」時，`#/past-exams` 顯示 52 筆、`#/past-exams/written` 顯示 95 筆；狀態皆為「共 N 筆」，N 等於實際 `[data-past-open]`／`[data-written-open]` 數量，沒有「顯示前 12 筆」文字，且不產生水平溢出。
- **SC-016**: 兩頁「熱門題型排行」開啟後，題型 chips 依題數遞減排序且包含利率、外匯、通膨；選擇題 115 年利率為 57 題、written 全年度利率為 110 題，點選後 sidebar 題數與 chip 題數一致；「全部題型」恢復 252／348 題；收合後題型列消失且摘要不再含題型。

## Testing Scope

依 [`specs/004-targeted-testing/spec.md`](../004-targeted-testing/spec.md)：

- **預設範圍**：本次修改的檔案＋直接受影響的路由與互動。計算／申論題 sidebar 變更只跑 `bash site/scripts/verify.sh` 與 `node site/scripts/check-ui.js --only written-exams`；選擇題 sidebar 變更只跑 `--only past-exams`。
- **相關互動**：`written-exams`／`written-search` 必須加跑 sidebar 配置、預設參考解答、點選切換與清除恢復；`past-exams`／`past-search`／`past-exam` 必須加跑練習 sidebar 題目列表、搜尋、點選切換與清除恢復；`past-exam` 另加跑練習模式下一題檢查。
- **全站 smoke test**：只在修改 router、全站 CSS／design token、跨頁共用元件、搜尋索引、`check-ui.js` 本身，或使用者明確要求時執行完整 60 組。
- **未執行全站 smoke test 時**：changelog／`documents/content_review_checklist.md` 必須明確記錄已測路由、viewport／theme、`file://`、正式站結果與「未執行全站 smoke test」，不得寫成「全站通過」。

## Out of Scope

- 不改變題目內容、答案、解析或年度分包格式。
- 不把搜尋索引拆分為多檔；全站搜尋索引維持單一完整檔。
- 不新增後端 API、即時同步或跨裝置練習紀錄。
- 不把科目／搜尋字串寫入 URL；只有年度維持 `?year=`。
