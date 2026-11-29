# Feature Specification: 快速章節導覽無閃爍切換

**Feature Branch**: `N/A（靜態網站，直接修改 main）`

**Created**: 2026-11-29

**Status**: Implemented

**Input**: User description: 「為何在 `<nav class="subject-quick-nav">…</nav>` 按鈕切換時畫面會閃，改成不會閃，寫入 spec。」

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 快速切換章節不閃爍 (Priority: P1)

考生在章節頁使用「快速切換章節」的數字按鈕切換到另一章時，畫面應直接顯示新章節，不應先淡出、消失或從下方滑入；也不應從目前捲動位置平滑捲回頁首。切換後只需要看到新章節與正確的 active 章號。

**Why this priority**: 快速章節導覽是跨章複習最頻繁的操作。若每次切換都閃一下，會中斷閱讀節奏，也讓使用者誤以為頁面重新載入或資料尚未準備好。

**Independent Test**: 在 `#/chapter/macro-01` 捲到頁面中段，點擊快速導覽的 `02`。確認新章節直接出現、`02` 取得 `is-active` 與 `aria-current="page"`、頁面立即回到頂端，且切換期間 `.page` 的第一個子元素 `opacity` 始終為 `1`、`animation-name` 為 `none`。

**Acceptance Scenarios**:

1. **Given** 使用者在章節頁且頁面已捲動，**When** 點擊快速導覽的另一個章號，**Then** 新章節直接渲染，不播放 `rise-in` 淡入／位移動畫，並立即回到頁首。
2. **Given** 使用者在科目首頁，**When** 點擊快速導覽的章號，**Then** 章節頁直接出現，科目首頁按鈕不再 active，只有目前章號 active。
3. **Given** 目標章節的內容分包尚未載入，**When** 點擊快速導覽，**Then** 允許顯示既有的 route loader，但新頁面渲染時仍不得播放頁面進場動畫或平滑捲動。
4. **Given** 使用者在 390px 或 1280px、淺色或深色主題，**When** 使用快速導覽切換，**Then** 0 水平溢出、0 `.katex-error`、0 console error，active 狀態正確。
5. **Given** 使用者以 Ctrl／Cmd／Shift 點擊或中鍵點擊快速導覽，**When** 目前頁面沒有實際切換，**Then** 不得影響目前頁面的動畫狀態。

### Edge Cases

- 點擊目前章號（href 與目前 hash 相同）時不應標記下一次 render，也不應重新載入。
- 非快速導覽的站內連結維持原本的頁面進場動畫；只有快速章節導覽需要抑制。
- 冷啟動載入分包時，loader 可以出現；「不閃爍」指頁面內容不得淡入、位移或平滑捲動，不要求消除網路載入提示。
- 靜態 `/subjects/<slug>/` 與 `/chapters/<slug>/` 是完整頁面載入，不套用 SPA 的快速導覽切換邏輯。
- 快速導覽抑制動畫後，`prefers-reduced-motion` 使用者仍維持無動畫。

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: 點擊 `.subject-quick-nav` 內的站內連結時，系統 MUST 在路由 render 前標記下一次頁面渲染，讓新 `.page` 加上 `no-entry-animation` class。
- **FR-002**: `.page.no-entry-animation > *` MUST 使用 `animation: none`、`opacity: 1`、`transform: none`，不得播放 `rise-in` 或任何等效的淡入／位移動畫。
- **FR-003**: 快速導覽切換造成的路由變更 MUST 立即將頁面捲動到頂端；不得因 `html { scroll-behavior: smooth }` 而產生中間捲動影格。
- **FR-004**: 快速導覽的 active 狀態 MUST 在切換後更新為目前章號，且僅目前章號具有 `aria-current="page"`；科目首頁按鈕在章節頁不得保持 active。
- **FR-005**: 快速導覽切換不得改變既有 URL hash 路由格式、章節內容、搜尋索引或考古題狀態。
- **FR-006**: 修飾鍵點擊、中鍵點擊、`event.defaultPrevented`、或 href 與目前 `location.hash` 相同時，MUST NOT 設定動畫抑制標記。
- **FR-007**: route loader 僅用於尚未載入的內容分包；loader 不得以全頁遮罩、`opacity` 動畫或空白內容取代既有頁面。
- **FR-008**: `check-ui.js` MUST 包含快速導覽無閃爍回歸檢查：切換期間 `.page` 第一個子元素 `opacity` 不得小於 `0.99`、`animation-name` 必須為 `none`、`scrollY` 必須為 `0`，且不得出現介於起點與 `0` 之間的水平捲動影格。
- **FR-009**: 無閃爍檢查 MUST 涵蓋 390px 與 1280px，並確認 active 章號與 0 水平溢出。
- **FR-010**: `documents/content_review_checklist.md` 與 `site/README.md` MUST 記錄本次修正、測試範圍與結果。

### Key Entities

- **quick chapter nav**：`.subject-quick-nav`，包含科目首頁按鈕與該科各章兩位數按鈕。
- **entry animation**：`.page > *` 的 `rise-in 420ms` 淡入與 `translateY(10px)`；快速導覽切換時必須抑制。
- **no-entry-animation**：加在目標 `.page` 上的 class，用來永久停用該次渲染的進場動畫。
- **instant route scroll**：路由變更後直接設定 `scrollY = 0`，不經過平滑捲動。
- **route loader**：`#route-loader`，只在分包尚未載入時出現，不是全頁閃爍動畫。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 快速導覽切換期間，`.page` 第一個子元素的 computed `opacity` 始終為 `1`，`animation-name` 為 `none`。
- **SC-002**: 從 `scrollY = 700` 切換章節後，下一個影格內 `scrollY` 為 `0`，且沒有 `0 < scrollY < 700` 的中間值。
- **SC-003**: 切換後 active 章號正確（例如 `01` → `02`），且只有一個 `.subject-quick-nav-num.is-active`。
- **SC-004**: 390px／1280px 皆 0 水平溢出、0 `.katex-error`、0 console error。
- **SC-005**: `node site/scripts/check-ui.js` 的 60 組路由／viewport／theme 檢查與快速導覽無閃爍檢查全數通過。
- **SC-006**: `bash site/scripts/verify.sh` 全數通過，站內連結 0 斷鏈。

## Out of Scope

- 不預先載入該科全部章節分包，也不為了消除 loader 而一次載入所有章節內容。
- 不改變章節資料格式、路由格式、搜尋索引或考古題分包策略。
- 不移除非快速導覽連結的頁面進場動畫。
- 不修改靜態頁的完整頁面載入行為。

## Assumptions

- 快速導覽連結使用 `#/chapter/<id>` 與 `#/subject/<id>` hash 路由。
- 既有 `.page > *` 進場動畫定義在 `site/assets/styles.css`，路由 render 集中在 `site/assets/app.js` 的 `render()`。
- `check-ui.js` 可在同一個 Chrome CDP page 中依序導覽章節並執行互動檢查。
