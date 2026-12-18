#!/usr/bin/env bash
# Build locally and ship the static export to the VPS (no Node needed there).
# Usage (Git Bash): bash deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
VPS="root@169.58.44.32"; PORT=20500
npm run check:patches
npm run build
tar -czf - out deploy | ssh -p $PORT $VPS '
  set -e
  mkdir -p /opt/dotacampus && cd /opt/dotacampus
  rm -rf site.new && mkdir site.new
  tar --no-same-owner -xzf -
  rm -rf site.new site.old && mv out site.new
  [ -d site ] && mv site site.old || true
  mv site.new site && rm -rf site.old
  cp deploy/dotacampus.service /etc/systemd/system/
  systemctl daemon-reload && systemctl enable -q dotacampus && systemctl restart dotacampus
  sleep 1 && curl -fsS -o /dev/null http://127.0.0.1:8003/ && echo "dotacampus up on :8003"'
