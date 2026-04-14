#!/bin/bash
set -euo pipefail

echo "[git-hooks] installing husky"
pnpm exec husky install

echo "[git-hooks] setting up commit-msg hook"
pnpm exec husky add .husky/commit-msg "pnpm exec commitlint --edit $1"

echo "[git-hooks] setting up pre-commit hook"
pnpm exec husky add .husky/pre-commit "pnpm exec lint-staged"

echo "[git-hooks] done"
