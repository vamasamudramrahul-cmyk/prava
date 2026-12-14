#!/usr/bin/env bash
# Builds, serves the site, runs the browser test, then stops the server.
set -e
cd "$(dirname "$0")/.."
npx vite build >/dev/null
npx vite preview --host 127.0.0.1 --port 4173 >/tmp/preview.log 2>&1 &
PID=$!
trap "kill $PID 2>/dev/null" EXIT
for i in $(seq 1 30); do curl -s -o /dev/null http://127.0.0.1:4173/ && break; sleep 0.3; done
python3 "${TEST:-tests/e2e.py}" "$@"
