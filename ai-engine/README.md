# AI Engine

This is the first local, testable foundation for JUAN AI TRADER.

## Included
- OHLC validation and EMA/SMA/RSI/ATR calculations.
- A transparent baseline trend candidate evaluator.
- News freshness assessment and a provider interface.
- RiskGuard checks.
- A local paper-trading ledger.
- Basic performance summary.
- Unit tests.

## Run
```bash
cd ai-engine
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/macOS:
source .venv/bin/activate
pip install -r requirements.txt
$env:PYTHONPATH="."  # PowerShell
pytest -q
```

No live broker orders are supported. News providers, MT5 data ingestion, model training and production API integration are not yet configured.
