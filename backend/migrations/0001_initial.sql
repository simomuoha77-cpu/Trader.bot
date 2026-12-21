CREATE TABLE IF NOT EXISTS runtime_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  mode TEXT NOT NULL DEFAULT 'DEMO_ONLY',
  bot_state TEXT NOT NULL DEFAULT 'STOPPED',
  mt5_connected INTEGER NOT NULL DEFAULT 0,
  worker_configured INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS risk_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  risk_per_trade_percent REAL NOT NULL DEFAULT 0.5,
  max_daily_loss_percent REAL NOT NULL DEFAULT 2.0,
  max_drawdown_percent REAL NOT NULL DEFAULT 5.0,
  updated_at TEXT NOT NULL
);
