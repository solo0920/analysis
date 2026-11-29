# Feature Specification: 站內路由切換無閃爍

**Feature Branch**: `N/A（靜態網站，直接修改 main）`

**Created**: 2026-11-29

**Status**: Implemented

**Input**: User description: 「為何在 `<nav class="subject-quick-nav">…</nav>` 按鈕切換時畫面會閃，改成不會閃，寫入 spec。」；「header 按鈕，切換畫面也會閃，改成不會閃。」

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 站內導覽切換不閃爍 (Priority: P1)

考生使用 header 導覽或快速章節導覽切換頁面時，畫面應直接顯示新頁面，不應先淡出、消失或從下方滑入；也不應從目前捲動位置平滑捲回頁首。切換後只需要看到新頁面與正確的 active 導覽狀態。

**Why this priority**: header 與快速章節導覽是站內最頻繁的兩個入口。若每次切換都閃一下，會中斷閱讀節奏，也讓使用者誤以為頁面重新載入或資料尚未準備好。

**Independent Test**: 在 `#/chapter/macro-01` 捲到頁面中段，點擊 header 的「投資學」，確認科目頁直接出現、header 的「投資學」取得 `aria-current="page"`、頁面立即回到頂端，且切換期間 `.page` 第一個子元素 `opacity` 始終為 `1`、`animation-name` 為 `none`。再回到章節頁，點擊快速導覽的 `02`，確認相同行為與 `02` 的 active 狀態。

**Acceptance Scenarios**:

1. **Given** 使用者在任何 SPA 頁面且頁面已捲動，**When** 點擊 header 的站內路由連結，**Then** 新頁面直接渲染，不播放 `rise-in` 淡入／位移動畫，並立即回到頁首。
2. **Given** 使用者在章節頁且頁面已捲動，**When** 點擊快速導覽的另一個章號，**Then** 新章節直接渲染，不播放頁面進場動畫，`02` 取得 `is-active` 與 `aria-current="page"`。
3. **Given** 使用者在科目首頁，**When** 點擊快速導覽的章號，**Then** 章節頁直接出現，科目首頁按鈕不再 active，只有目前章號 active。
4. **Given** 目標章節的內容分包尚未載入，**When** 點擊 header 或快速導覽，**Then** 允許顯示既有的 route loader，但新頁面渲染時仍不得播放頁面進場動畫或平滑捲動。
5. **Given** 使用者在 390px 或 1280px、淺色或深色主題，**When** 使用 header 或快速導覽切換，**Then** 0 水平溢出、0 `.katex-error`、0 console error，active 狀態正確。
6. **Given** 使用者以 Ctrl／Cmd／Shift 點擊或中鍵點擊路由連結，**When** 目前頁面沒有實際切換，**Then** 不得影響目前頁面的動畫狀態。

### Edge Cases

- 點擊目前頁面（href 與目前 hash 相同）時不應標記下一次 render，也不應重新載入。
- 章節目錄的 `data-scroll-to` 連結會 `preventDefault()` 並在原頁平滑捲動；此類點擊不得標記動畫抑制，否則下一次真正的路由切換會被誤判。
- 非路由互動（搜尋按鈕、主題切換、摺疊答案、考古題作答）不受影響。
- 冷啟動載入分包時，loader 可以出現；「不閃爍」指頁面內容不得淡入、位移或平滑捲動，不要求消除網路載入提示。
- 靜態 `/subjects/<slug>/` 與 `/chapters/<slug>/` 是完整頁面載入，不套用 SPA 的路由切換邏輯。
- 抑制動畫後，`prefers-reduced-motion` 使用者仍維持無動畫。

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: 點擊任一站內 hash 路由連結（`a[href^="#/"]`，包含 header、快速章節導覽、章節卡與 footer）時，系統 MUST 在路由 render 前標記下一次頁面渲染，讓新 `.page` 加上 `no-entry-animation` class。
- **FR-002**: `.page.no-entry-animation > *` MUST 使用 `animation: none`、`opacity: 1`、`transform: none`，不得播放 `rise-in` 或任何等效的淡入／位移動畫。
- **FR-003**: 路由切換造成的頁面變更 MUST 立即將頁面捲動到頂端；不得因 `html { scroll-behavior: smooth }` 而產生中間捲動影格。
- **FR-004**: 快速導覽的 active 狀態 MUST 在切換後更新為目前章號，且僅目前章號具有 `aria-current="page"`；科目首頁按鈕在章節頁不得保持 active。
- **FR-005**: header 導覽的 active 狀態 MUST 在切換後更新為目前頁面，且僅目前項目具有 `aria-current="page"`。
- **FR-006**: 路由切換不得改變既有 URL hash 路由格式、章節內容、搜尋索引或考古題狀態。
- **FR-007**: 修飾鍵點擊、中鍵點擊、`event.defaultPrevented`、或 href 與目前 `location.hash` 相同時，MUST NOT 設定動畫抑制標記。
- **FR-008**: route loader 僅用於尚未載入的內容分包；loader 不得以全頁遮罩、`opacity` 動畫或空白內容取代既有頁面。
- **FR-009**: `check-ui.js` MUST 包含 header 與快速導覽的無閃爍回歸檢查：切換期間 `.page` 第一個子元素 `opacity` 不得小於 `0.99`、`animation-name` 必須為 `none`、`scrollY` 必須為 `0`，且不得出現介於起點與 `0` 之間的水平捲動影格。
- **FR-010**: 無閃爍檢查 MUST 涵蓋 390px 與 1280px，並確認快速導覽 active 章號、header active 狀態與 0 水平溢出。
- **FR-011**: `documents/content_review_checklist.md` 與 `site/README.md` MUST 記錄本次修正、測試範圍與結果。

### Key Entities

- **route link**：任何以 `#/` 開頭的站內連結，包含 header、快速章節導覽、章節卡與 footer。
- **quick chapter nav**：`.subject-quick-nav`，包含科目首頁按鈕與該科各章兩位數按鈕。
- **entry animation**：`.page > *` 的 `rise-in 420ms` 淡入與 `translateY(10px)`；路由切換時必須抑制。
- **no-entry-animation**：加在目標 `.page` 上的 class，用來永久停用該次渲染的進場動畫。
- **instant route scroll**：路由變更後直接設定 `scrollY = 0`，不經過平滑捲動。
- **route loader**：`#route-loader`，只在分包尚未載入時出現，不是全頁閃爍動畫。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: header 或快速導覽切換期間，`.page` 第一個子元素的 computed `opacity` 始終為 `1`，`animation-name` 為 `none`。
- **SC-002**: 從 `scrollY = 700` 切換頁面後，下一個影格內 `scrollY` 為 `0`，且沒有 `0 < scrollY < 700` 的中間值。
- **SC-003**: 快速導覽切換後 active 章號正確（例如 `01` → `02`），且只有一個 `.subject-quick-nav-num.is-active`。
- **SC-004**: header 切換後只有目前頁面的導覽項目具有 `aria-current="page"`。
- **SC-005**: 390px／1280px 皆 0 水平溢出、0 `.katex-error`、0 console error。
- **SC-006**: `node site/scripts/check-ui.js` 的 60 組路由／viewport／theme 檢查與 header／快速導覽無閃爍檢查全數通過。
- **SC-007**: `bash site/scripts/verify.sh` 全數通過，站內連結 0 斷鏈。

## Out of Scope

- 不預先載入該科全部章節分包，也不為了消除 loader 而一次載入所有章節內容。
- 不改變章節資料格式、路由格式、搜尋索引或考古題分包策略。
- 不移除 in-page 錨點或 `data-scroll-to` 的平滑捲動。
- 不修改靜態頁的完整頁面載入行為。

## Assumptions

- header 導覽與快速導覽連結使用 `#/` hash 路由。
- 既有 `.page > *` 進場動畫定義在 `site/assets/styles.css`，路由 render 集中在 `site/assets/app.js` 的 `render()`。
- `check-ui.js` 可在同一個 Chrome CDP page 中依序導覽頁面並執行互動檢查。
