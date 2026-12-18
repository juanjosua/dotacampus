#!/usr/bin/env bash
# From Windows (Git Bash): build site/, then commit + push yourself, then run this to update the VPS.
# Usage: bash deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -n "$(git status --porcelain)" ]; then echo "Commit your changes (incl. site/ from npm run build:site) first."; exit 1; fi
git push origin main
ssh -p 20500 root@169.58.44.32 'bash /opt/dotacampus/deploy/setup.sh'
