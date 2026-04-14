#!/bin/bash
set -euo pipefail

echo "[toolchain] checking node version"
node --version

echo "[toolchain] checking pnpm version"
pnpm --version

echo "[toolchain] checking aws cli"
aws --version || echo "[toolchain] aws cli not found (optional locally)"

echo "[toolchain] checking vercel cli"
vercel --version || echo "[toolchain] vercel cli not found (optional locally)"

echo "[toolchain] all checks passed"
