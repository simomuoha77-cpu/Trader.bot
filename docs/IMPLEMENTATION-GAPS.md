# Implementation gaps and release blockers

This repository is a development starter, not a production trading platform.

## Not yet implemented
- Secure user registration and authentication.
- API authorization and device identity.
- MT5 Python worker and authenticated transport.
- Actual market data ingestion and storage.
- Broker-specific symbol mapping.
- News provider credentials and data ingestion.
- Economic calendar provider.
- Signal validation against real historical datasets.
- Full paper-trading fill model and reconciliation.
- PostgreSQL migrations and backups.
- Android-to-backend integration.
- Windows desktop client.
- Push notifications.
- Backtesting and walk-forward evaluation.
- ML model training, calibration and registry.
- VPS deployment and monitoring.
- Signed release APK and Windows installer.

## Safety
- MT5 Expert Advisor is read-only and demo-account restricted.
- Python paper trader is a local ledger, not broker execution.
- API bot controls only change starter state; they do not launch an execution worker.
- Android controls are explicitly labelled local preview controls.
- Do not expose the development API to the public internet.
- Do not add live order submission to this project.
