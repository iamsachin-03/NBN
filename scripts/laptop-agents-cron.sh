#!/usr/bin/env bash
# Run news agents on laptop — schedule via cron or launchd (no HTTP server required)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/web"
npm run agents:daily
