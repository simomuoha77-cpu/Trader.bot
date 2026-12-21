from dataclasses import dataclass
from datetime import datetime, timezone
from uuid import uuid4

@dataclass
class SimulatedTrade:
    trade_id: str
    symbol: str
    direction: str
    entry_price: float
    quantity: float
    opened_at: str
    status: str = "OPEN"
    exit_price: float | None = None
    pnl: float | None = None

class PaperTrader:
    """Local paper-trading ledger. It never connects to a broker or sends orders."""
    def __init__(self):
        self.trades: dict[str, SimulatedTrade] = {}

    def open_trade(self, symbol: str, direction: str, entry_price: float, quantity: float) -> SimulatedTrade:
        if direction not in {"BUY", "SELL"}:
            raise ValueError("direction must be BUY or SELL")
        if entry_price <= 0 or quantity <= 0:
            raise ValueError("entry_price and quantity must be positive")
        trade = SimulatedTrade(str(uuid4()), symbol, direction, entry_price, quantity,
                               datetime.now(timezone.utc).isoformat())
        self.trades[trade.trade_id] = trade
        return trade

    def close_trade(self, trade_id: str, exit_price: float, estimated_cost: float = 0.0) -> SimulatedTrade:
        trade = self.trades[trade_id]
        if trade.status != "OPEN":
            raise ValueError("trade is already closed")
        if exit_price <= 0 or estimated_cost < 0:
            raise ValueError("invalid exit price or cost")
        movement = exit_price - trade.entry_price
        if trade.direction == "SELL":
            movement = -movement
        trade.exit_price = exit_price
        trade.pnl = movement * trade.quantity - estimated_cost
        trade.status = "CLOSED"
        return trade
