# Deploy JUAN AI TRADER API to Cloudflare Workers

This folder contains a Cloudflare Workers API and a D1 database migration. It replaces the Express server for Cloudflare deployment. The API is a control/status foundation only: it does not connect to MT5, fetch live prices, run an AI model, or place broker orders. All behavior remains demo-only.

## 1. Requirements
- A Cloudflare account.
- Node.js and npm on a computer or Termux environment.
- Wrangler CLI authentication: `npx wrangler login`.

## 2. Create the D1 database
From this `backend` directory run:

```bash
npm install
npx wrangler login
npx wrangler d1 create juan-ai-trader-db
```

Cloudflare prints a `database_id`. Open `wrangler.toml` and replace `REPLACE_WITH_YOUR_D1_DATABASE_ID` with that exact ID.

Apply the schema:

```bash
npx wrangler d1 migrations apply juan-ai-trader-db --remote
```

## 3. Set the API secret
Create a long random token and store it as a Worker secret (do not put it in source code):

```bash
npx wrangler secret put API_TOKEN
```

Paste the secret when prompted. Set your dashboard/app origin in `wrangler.toml` under `ALLOWED_ORIGIN` before deploying. For local development, copy `.dev.vars.example` to `.dev.vars` and replace its values.

## 4. Deploy

```bash
npx wrangler deploy
```

Wrangler will show the Worker URL, normally `https://juan-ai-trader-api.<your-subdomain>.workers.dev`.

## 5. Verify

```bash
curl https://YOUR-WORKER-URL/health
curl https://YOUR-WORKER-URL/api/v1/status
curl https://YOUR-WORKER-URL/api/v1/config
```

For POST requests, send the secret as `Authorization: Bearer YOUR_API_TOKEN`. Example:

```bash
curl -X POST https://YOUR-WORKER-URL/api/v1/bot/start \
  -H 'Authorization: Bearer YOUR_API_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{"mode":"DEMO"}'
```

## API routes
- `GET /health`
- `GET /api/v1/status`
- `GET /api/v1/config`
- `POST /api/v1/bot/start`
- `POST /api/v1/bot/pause`
- `POST /api/v1/bot/stop`
- `POST /api/v1/risk`

All POST routes require the API token. Risk settings and bot state are stored in D1.

## Important architecture boundary
Cloudflare Workers is the HTTPS API/control plane, not an MT5 terminal. The existing MT5 monitor and Python analysis engine still need a separate supported runtime/market-data bridge. Do not put broker passwords or API tokens in the Android app. Do not enable real-money execution; this starter intentionally contains no order-placement implementation.
