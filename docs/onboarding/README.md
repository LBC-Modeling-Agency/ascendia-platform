# Ascendia Platform - Onboarding Guide

Welcome to the Ascendia Platform. This guide will help you spin up your Codespace independently.

## Prerequisites
- GitHub account with access to LBC-Modeling-Agency org
- Codespaces enabled on your account

## Quick Start

### Step 1 - Open your Codespace
1. Go to github.com/LBC-Modeling-Agency/ascendia-platform
2. Click the green **Code** button
3. Click **Codespaces** tab
4. Click **New codespace**
5. Select your devcontainer config:
   - Full Stack: `.devcontainer/devcontainer.json`
   - Frontend only: `.devcontainer/frontend/devcontainer.json`
   - Backend only: `.devcontainer/backend/devcontainer.json`

### Step 2 - Add your secrets
When prompted, enter your personal secrets:
- `AWS_ACCESS_KEY_ID` - your sandbox AWS key
- `AWS_SECRET_ACCESS_KEY` - your sandbox AWS secret
- `AWS_REGION` - e.g. us-east-1
- `VERCEL_TOKEN` - your personal Vercel token
- `TELEGRAM_BOT_TOKEN_DEV` - dev bot token only

### Step 3 - Verify setup
Run in terminal:
```bash
pnpm verify
pnpm verify:aws
```

### Step 4 - Start development
```bash
pnpm dev          # all apps
pnpm dev:web      # frontend only
pnpm dev:api      # backend only
pnpm dev:bot      # telegram bot only
```

## Branch Strategy
- `main` - production
- `staging` - pre-production
- `dev` - active development

Always branch off `dev` for new features.
