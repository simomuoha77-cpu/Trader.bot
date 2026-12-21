from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Optional

@dataclass
class MarketSnapshot:
    symbol: str
    timeframe: str
    timestamp: datetime
    bid: float
    ask: float
    candles: list[dict] = field(default_factory=list)

    @property
    def spread(self) -> float:
        return self.ask - self.bid

@dataclass
class Signal:
    symbol: str
    direction: str
    timeframe: str
    confidence: float
    rationale: list[str]
    timestamp: datetime = field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "CANDIDATE"

@dataclass
class RiskDecision:
    allowed: bool
    reasons: list[str]
