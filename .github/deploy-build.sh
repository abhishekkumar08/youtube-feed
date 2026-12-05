#!/usr/bin/env bash
# Builds youtube-feed into ./_deploy for .github/workflows/deploy.yml (same command works locally).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf _deploy && mkdir _deploy
pnpm install --frozen-lockfile
pnpm build
cp -R dist/. _deploy/
