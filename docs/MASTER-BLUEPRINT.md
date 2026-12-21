# JUAN AI TRADER — Master Blueprint and 28-Section Scope

## Mission
Build an MT5-connected market-intelligence platform with Android and Windows clients, news analysis, technical analysis, strict RiskGuard controls and demo-only simulated trading. No profit or loss-free outcome is promised.

## 28 workstreams

1. Project vision and acceptance boundaries.
2. System architecture and module contracts.
3. MT5 connectivity and terminal health.
4. Market data ingestion and validation.
5. Technical indicators and price-action analysis.
6. AI intelligence and explainable decisions.
7. Financial news collection and source verification.
8. Economic calendar and event-time handling.
9. Signal generation and no-trade decisions.
10. RiskGuard and hard safety limits.
11. Paper-trading and simulated execution.
12. Android application.
13. Windows desktop application.
14. Backend API and authentication.
15. PostgreSQL data model and migrations.
16. Notification delivery.
17. VPS deployment and service management.
18. Security and secrets management.
19. Structured logs and observability.
20. Historical backtesting.
21. Forward testing and walk-forward validation.
22. Machine learning experiments and model registry.
23. Performance analytics and reporting.
24. Automated unit and integration testing.
25. Failure, recovery and stress testing.
26. CI/CD and reproducible builds.
27. Documentation and installation guides.
28. Release readiness and demo-only verification.

## Current implementation status

| Area | Status |
|---|---|
| Android Compose starter dashboard | Implemented as local preview |
| Node API health/status/config | Implemented |
| API demo-only control endpoints | Implemented as starter state controls |
| Python indicators | Initial EMA/SMA/RSI/ATR |
| OHLC validation | Initial |
| Signal baseline | Initial illustrative rules |
| RiskGuard | Initial deterministic checks |
| Paper trader | Local ledger only |
| News provider interface | Initial abstraction; no provider |
| MT5 EA | Demo-only read-only monitor; no orders |
| PostgreSQL | Not connected |
| MT5 Python live data bridge | Not connected |
| Authentication | Not implemented |
| Android API integration | Not implemented |
| Windows app | Not implemented |
| Push notifications | Not implemented |
| Backtesting | Not implemented |
| ML training/model registry | Not implemented |
| VPS deployment | Not implemented |
| Production signing | Not implemented |

## Safety invariants
- DEMO_ONLY is the only supported execution mode.
- No code path may submit a real-money order.
- MT5 EA in this starter contains no order-submission functions.
- RiskGuard rejects non-demo account contexts, stale data and breached limits.
- Android controls are local preview controls until authenticated backend integration exists.
- A signal is a candidate, never a promise.
- Missing/stale news or market data must be surfaced, not silently treated as safe.
- Model updates require evaluation and explicit version promotion.

## Proposed API
- GET /health
- GET /api/v1/status
- GET /api/v1/config
- POST /api/v1/bot/start
- POST /api/v1/bot/pause
- POST /api/v1/bot/stop
- POST /api/v1/risk

The current API does not authenticate users and is for local development only. Do not expose it publicly.

## Development gates
Gate A: Python unit tests pass.
Gate B: API tests and auth are implemented.
Gate C: MT5 demo account mode is verified.
Gate D: market data quality checks pass.
Gate E: RiskGuard independent tests pass.
Gate F: paper-trading accounting is reconciled.
Gate G: out-of-sample and forward demo testing are completed.
Gate H: Android and Windows clients use authenticated APIs.
Gate I: security and recovery tests pass.
Gate J: release is explicitly verified as demo-only.

## Not a production trading system
The current repository is an implementation foundation. It does not yet contain a connected broker data feed, a news provider, an authenticated user system, an operational VPS worker, or a validated profitable strategy.
