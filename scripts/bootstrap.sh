#!/usr/bin/env bash
set -euo pipefail
echo "[bootstrap] Starting Ascendia Platform bootstrap..."
echo "[bootstrap] enabling corepack"
corepack enable
echo "[bootstrap] preparing pnpm"
corepack prepare pnpm@10.6.3 --activate
echo "[bootstrap] installing dependencies"
pnpm install --frozen-lockfile
echo "[bootstrap] setting git hooks"
bash scripts/setup-git-hooks.sh
echo "[bootstrap] validating JSON schemas"
node scripts/json/validate-schemas.mjs || true
echo "[bootstrap] validating environment"
bash scripts/validate-environment.sh
echo "[bootstrap] complete - environment ready!"