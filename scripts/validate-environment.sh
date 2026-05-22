#!/usr/bin/env bash
set -euo pipefail
PASS=0
FAIL=0
check() {
  if command -v $1 &>/dev/null; then
    echo "[PASS] $1 found: $($1 --version 2>&1 | head -1)"
    PASS=$((PASS+1))
  else
    echo "[FAIL] $1 not found"
    FAIL=$((FAIL+1))
  fi
}
echo "=== Ascendia Environment Validation ==="
check node
check pnpm
check aws
check vercel
check docker
check gh
check terraform
check psql
check redis-cli
echo "=== Results: ${PASS} passed, ${FAIL} failed ==="
if [ $FAIL -gt 0 ]; then
  echo "[WARNING] Some tools missing - expected in local dev, all required in Codespaces"
fi