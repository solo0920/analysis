# QA 分級與快速流程

更新：2026-11-29

正式規範：[`specs/004-targeted-testing/spec.md`](../specs/004-targeted-testing/spec.md)。

目標：小改動不要每次都跑完整 60 組 `check-ui.js`。先用 `verify.sh` 把內容與建置錯誤擋掉，再依變更範圍選擇瀏覽器檢查。

## 分級

| 等級 | 適用 | 指令 | 參考時間 |
| --- | --- | --- | --- |
| V：純視覺 CSS | 只改單一 leaf selector 的顏色、字級、間距、圓角；不改 layout／display／position／overflow／z-index／design token | `verify.sh` ＋目標路由 390／1280 深淺截圖或 CDP 斷言；必要時 `check-ui.js --only <route>`；部署後目標路由 | 本機約 1–3 分鐘；不跑 60 組 |
| A：內容文字 | 解析、文案、錯字、單一題目 | `bash site/scripts/verify.sh`；必要時 `check-ui.js --only <route>` | verify 約 1.6 秒 |
| B：單一 UI 元件 | 按鈕、卡片、hero、單一頁面版面 | `verify.sh` ＋ `check-ui.js --only <route>`（390／1280、深淺主題）＋ `file://` ＋正式站 `--only` | 本機約 2–10 秒；正式站約 5–15 秒 |
| C：路由／全域版面 | router、全站 CSS／design token、搜尋／篩選、多頁共用元件、layout 屬性 | 完整 `check-ui.js`（本機＋正式站） | 本機約 25 秒；正式站約 92 秒 |

### V 級的判定條件

以下全部成立才可走 V 級，否則升級 B 或 C：

1. `git diff -- site/assets/styles.css` 只改顏色、字級、間距、圓角、背景、邊框等視覺屬性。
2. 沒有改 `display`、`position`、`grid`、`flex`、`width`、`height`、`overflow`、`z-index` 或 design token。
3. selector 只影響單一元件或單一目標路由，沒有跨頁共用。
4. 能用截圖或 CDP 取得 computed style／目標元素位置佐證。

V 級不跑 full 60 組；changelog／checklist 要明確寫「未執行全站 smoke test」。若改的是全站 `--accent`、`body`、`.section-block`、`.search-result` 這類共用 selector，直接升級 C。

## 常用指令

啟動本機伺服器（HTTP/1.1＋keep-alive＋no-store；不要用 Python 3.9 `http.server`）：

```bash
npm run serve
# 或 node site/scripts/serve-static.js
```

只跑指定路由與相關互動檢查（不執行其他路由的內容、搜尋、申論題 smoke test）：

```bash
node site/scripts/check-ui.js --only past-exam
```

指定多個路由：

```bash
node site/scripts/check-ui.js --only subject,chapter
```

正式站指定路由：

```bash
node site/scripts/check-ui.js --base https://analysis.ragdemo.win --remote --only past-exam
```

完整回歸（路由／全域版面變更才需要）：

```bash
node site/scripts/check-ui.js
node site/scripts/check-ui.js --base https://analysis.ragdemo.win --remote
```

## 建議流程

1. 修改前先用 `grep` 找到實際渲染函式，不要先全域搜尋所有文件。
2. 改完先跑 `bash site/scripts/verify.sh`；失敗就先修，不要啟動 Chrome。
3. 依上表選 V／A／B／C；V 級用目標路由截圖或 computed-style 斷言，B 級先用 `--only` 本機檢查，再部署後用 `--only` 檢查正式站。
4. `file://` 只需測受影響路由；不需要每次重跑全部頁面。
5. 同一次修改的程式、測試與 changelog 放在同一個 commit，避免多觸發一次部署。
6. 部署後先跑 `bash site/scripts/check-live.sh`；需要時再跑正式站 `check-ui.js --only`。

## 注意

- `--only` 只跑指定路由；`past-exam` 會加跑練習模式「下一題」互動檢查，`written-exams`／`written-search` 會加跑計算／申論題 sidebar 互動檢查。
- `--quick` 只跑 1280px 淺色路由；需要 390px／深色時不要加 `--quick`。
- 完整 `check-ui.js` 仍是路由、全站 CSS／design token、搜尋／篩選與多頁共用元件的必跑項目。
- 若 `check-ui.js` 出現 console error 或 selector missing，先重跑一次確認是否為網路瞬斷；`ERR_CONNECTION_RESET` 已有一次重試。
- `check-ui.js` 現在一律停用瀏覽器快取，避免本機測試讀到舊 CSS。
- 不要同時執行兩個 `check-ui.js`；它們會共用同一個 Chrome CDP page，互相導航會造成 selector missing 的假失敗。

## `ERR_CONNECTION_RESET` 根因

2026-11-29 重現並確認是本機伺服器問題，不是網站 JS：

- Python 3.9.6 `http.server`：`SimpleHTTPRequestHandler.protocol_version = "HTTP/1.0"`、`ThreadingHTTPServer.request_queue_size = 5`。
- 對 `assets/diagrams-macro-2.js` 連發 500 次請求：concurrency 6／12／50 分別出現 306／411／321 次 `ECONNRESET`；concurrency 1／2 為 0。
- 同一個檔案改用 HTTP/1.1＋backlog 128 的 Python server，或 `site/scripts/serve-static.js`（Node HTTP/1.1、預設 backlog 511），concurrency 6／12／50 都是 0 次。
- 因此請用 `npm run serve` 啟動本機伺服器；`check-ui.js` 的 network-only 重試只是保險，不應依賴它來掩蓋伺服器問題。
