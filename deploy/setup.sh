#!/usr/bin/env bash
# Install or update Dotacampus on the VPS: bash /opt/dotacampus/deploy/setup.sh
# site/ is the committed static build (npm run build:site), so the VPS needs no Node.
set -euo pipefail
cd /opt/dotacampus
git pull --ff-only
cp deploy/dotacampus.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable -q dotacampus
systemctl restart dotacampus
sleep 1
curl -fsS -o /dev/null http://127.0.0.1:8003/ && echo "dotacampus up on :8003"
