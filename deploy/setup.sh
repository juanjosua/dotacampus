#!/usr/bin/env bash
# Install or update Dotacampus on the VPS: bash /opt/dotacampus/deploy/setup.sh
# site/ is the committed static build (npm run build:site), so the VPS needs no Node.
set -euo pipefail
cd /opt/dotacampus
# re-run after the pull, so the new version of this script is the one that runs
[ -n "${SETUP_PULLED:-}" ] || { git pull --ff-only; SETUP_PULLED=1 exec bash "$0"; }
# Python packages for Gaben (deploy/requirements.txt) live in a venv; the site itself needs only the stdlib
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/pip install -q -r deploy/requirements.txt
cp deploy/dotacampus.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable -q dotacampus
systemctl restart dotacampus
curl -fsS --retry 15 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:8003/ && echo "dotacampus up on :8003"
