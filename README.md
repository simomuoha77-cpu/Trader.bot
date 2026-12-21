# JUAN AI TRADER

JUAN AI TRADER is an Android + Windows + MT5 market-intelligence development project.

## Current build
This update adds:
- Python AI/market-analysis foundation.
- OHLC validation and indicator functions.
- Baseline signal evaluator.
- News-provider interface and freshness checks.
- RiskGuard.
- Local paper-trading ledger.
- Performance summary.
- Demo-only MT5 read-only monitoring EA.
- Expanded Android preview dashboard.
- Node API starter endpoints.
- Master blueprint tracking all 28 workstreams.

## Quick start: Python foundation
```bash
cd ai-engine
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:PYTHONPATH="."
pytest -q
```

## Backend: Cloudflare Workers
The backend now includes a Cloudflare Workers API with D1 persistence. Follow `backend/CLOUDFLARE-DEPLOY.md` to create the D1 database, set the `API_TOKEN` secret, and deploy. POST control routes require the bearer token.

The Cloudflare API is a control/status foundation only. It does not yet connect to MT5, collect live market data, or execute trades.

## Android
Open `android-app` in Android Studio and build the debug APK. The app currently shows a local preview dashboard; it is not yet connected to MT5 or the API.

## MT5
Compile `mt5-engine/Experts/JUAN_AI_TRADER.mq5` in MetaEditor and attach it to a DEMO account chart. It is a read-only monitor and contains no order-submission code.

## Important
No broker worker, real-time feed, news provider, production authentication, Windows app, or validated strategy is included yet. All trading functionality remains demo-only and simulated.
