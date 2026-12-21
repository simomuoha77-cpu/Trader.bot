# Deploy JUAN AI TRADER API to Cloudflare Workers

This build is preconfigured for the existing Cloudflare D1 database named `trader` using binding `DB`. The database ID is already set in `wrangler.toml`. The API token must be stored as a Cloudflare Worker secret; it is intentionally not included in this ZIP or source code.

## Deploy from Termux or a computer

Run these commands from this `backend` folder:

```bash
npm install
npx wrangler login
npx wrangler d1 migrations apply trader --remote
npx wrangler secret put API_TOKEN
npx wrangler deploy
```

When Wrangler prompts for `API_TOKEN`, paste your token into the prompt. Do not put it in `wrangler.toml`, GitHub, the Android app, or a public file.

If you already added the secret to this Worker, the `secret put` command can be skipped unless you need to replace it. To update it, run `npx wrangler secret put API_TOKEN` again and enter the new value.

## Verify deployment

Wrangler prints the Worker URL after deployment. Test the public health endpoint:

```bash
curl https://YOUR-WORKER-URL/health
```

The protected API routes require this header:

```text
Authorization: Bearer YOUR_API_TOKEN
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

Cloudflare Workers is the HTTPS API/control plane, not an MT5 terminal. This API is a control/status foundation only: it does not connect to MT5, fetch live prices, run the AI model, or place broker orders. The existing MT5 monitor and Python analysis engine still need a separate supported runtime/market-data bridge. Keep the system demo-only. Never put broker passwords or API tokens in the Android app.
