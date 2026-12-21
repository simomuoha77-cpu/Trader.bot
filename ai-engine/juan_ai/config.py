from dataclasses import dataclass

@dataclass(frozen=True)
class Settings:
    project_name: str = "JUAN AI TRADER"
    execution_mode: str = "DEMO_ONLY"
    symbols: tuple = ("EURUSD", "GBPUSD", "USDJPY", "USDCHF", "AUDUSD", "NZDUSD", "USDCAD", "XAUUSD")
    timeframes: tuple = ("M5", "M15", "M30", "H1", "H4", "D1")
    risk_per_trade_pct: float = 0.5
    max_daily_loss_pct: float = 2.0
    max_drawdown_pct: float = 5.0
    max_open_positions: int = 3

SETTINGS = Settings()
