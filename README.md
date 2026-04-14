# Ascendia Platform

Production-grade monorepo for the Ascendia platform built with Next.js, Node.js, AWS, and Telegram integration.

## Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Node.js, Express
- **Cloud**: AWS (DynamoDB, Lambda, S3, CloudFront, SQS)
- **Deployment**: Vercel (frontend), AWS (backend)
- **Telegram**: Bot + WebApp integration
- **Fintech**: Stripe + iDenfy

## Apps

- `apps/web` - Next.js frontend
- `apps/api` - Node.js backend
- `apps/telegram-bot` - Telegram bot

## Packages

- `packages/shared-types` - DTOs and common contracts
- `packages/config` - env parsing and feature flags
- `packages/ui` - shared React/Tailwind components
- `packages/logging` - logger and audit helpers
- `packages/aws-core` - AWS SDK wrappers
- `packages/booking-core` - booking rules and contracts
- `packages/fintech-core` - Stripe/iDenfy shared logic
- `packages/telegram-core` - Telegram session helpers
- `packages/repositories` - repository interfaces and adapters

## Getting Started

### Prerequisites
- Node.js 22.14.0
- pnpm 10.6.3
- AWS CLI
- Vercel CLI

### Setup

```bash
pnpm install
bash scripts/bootstrap.sh
```

### Development

```bash
pnpm dev          # Run all apps
pnpm dev:web      # Run frontend only
pnpm dev:api      # Run backend only
pnpm dev:bot      # Run telegram bot only
```

### Verify Setup

```bash
pnpm verify
pnpm verify:aws
```

## Codespaces

Three devcontainer configurations are available:
- **Full Stack** - `.devcontainer/devcontainer.json`
- **Frontend** - `.devcontainer/frontend/devcontainer.json`
- **Backend** - `.devcontainer/backend/devcontainer.json`

## Branch Strategy

- `main` - production
- `staging` - pre-production
- `dev` - active development

## License

Private - All rights reserved
