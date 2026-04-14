# Codespaces Secrets Guide

## How to add your personal Codespaces secrets

1. Go to github.com/settings/codespaces
2. Click **New secret**
3. Add each secret below

## Required Secrets

| Secret | Description |
|--------|-------------|
| AWS_ACCESS_KEY_ID | Sandbox AWS access key only |
| AWS_SECRET_ACCESS_KEY | Sandbox AWS secret only |
| AWS_REGION | Default AWS region e.g. us-east-1 |
| VERCEL_TOKEN | Personal Vercel token |
| TELEGRAM_BOT_TOKEN_DEV | Dev bot token only |
| IDENFY_API_KEY_DEV | Dev iDenfy key only |
| STRIPE_SECRET_KEY_DEV | Dev Stripe key only |

## Important
- Never use production keys in Codespaces
- Each developer has their own personal secrets
- Secrets are encrypted and only available to your Codespace
