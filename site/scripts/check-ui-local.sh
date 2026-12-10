#!/usr/bin/env bash
# 啟動短命的本機靜態伺服器、執行 check-ui.js，結束後立刻關閉。
set -euo pipefail

cd "$(dirname "$0")/../.."

PORT="${PORT:-8765}"
LOG="$(mktemp "${TMPDIR:-/tmp}/analysis-ui-server.XXXXXX.log")"
SERVER_PID=""

cleanup() {
  if [ -n "$SERVER_PID" ] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true
  fi
  rm -f "$LOG"
}
trap cleanup EXIT INT TERM

node site/scripts/serve-static.js --port "$PORT" >"$LOG" 2>&1 &
SERVER_PID=$!

ready=0
for _ in $(seq 1 50); do
  if curl -fsS "http://127.0.0.1:${PORT}/" >/dev/null 2>&1; then
    ready=1
    break
  fi
  if ! kill -0 "$SERVER_PID" 2>/dev/null; then
    echo "本機伺服器啟動失敗：" >&2
    cat "$LOG" >&2
    exit 1
  fi
  sleep 0.2
done

if [ "$ready" -ne 1 ]; then
  echo "本機伺服器在 10 秒內未就緒：" >&2
  cat "$LOG" >&2
  exit 1
fi

node site/scripts/check-ui.js --base "http://127.0.0.1:${PORT}" "$@"
