#!/usr/bin/env bash

set -euo pipefail

if [[ -z "${AWS_REGION:-}" ]]; then
  echo "[verify-aws] AWS_REGION is not set"
  exit 1
fi

echo "[verify-aws] AWS_REGION=${AWS_REGION}"

if command -v aws >/dev/null 2>&1; then
  aws --version
else
  echo "[verify-aws] aws CLI not found"
  exit 1
fi
