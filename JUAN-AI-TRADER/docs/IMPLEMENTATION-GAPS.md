# Implementation gaps before production

This source workspace is deliberately honest about what is and is not implemented.

Not implemented yet:
- User registration, password reset, JWT/session lifecycle and account ownership checks.
- Broker credential provisioning and secure secret storage.
- Authenticated Android-to-backend API integration.
- MT5 worker orchestration and terminal provisioning.
- EA-to-backend authenticated command transport.
- Actual market data ingestion and strategy implementation.
- Broker order placement, position reconciliation and trade history.
- Push notifications, monitoring, alerting and production deployment.
- Android release signing and a compiled APK.

Required before real-money use:
1. Complete authentication and authorization.
2. Implement signed, replay-protected commands.
3. Implement and independently test trading risk controls.
4. Implement broker-confirmed order execution and reconciliation.
5. Backtest and forward-test strategies on demo accounts.
6. Conduct security review and live-mode approval tests.
