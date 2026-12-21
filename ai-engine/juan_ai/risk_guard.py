from dataclasses import dataclass
from .models import RiskDecision

@dataclass(frozen=True)
class RiskLimits:
    risk_per_trade_pct: float = 0.5
    max_daily_loss_pct: float = 2.0
    max_drawdown_pct: float = 5.0
    max_open_positions: int = 3
    max_spread_points: float = 35.0

def validate_candidate(*, demo_account: bool, data_fresh: bool, spread_points: float,
                       daily_loss_pct: float, drawdown_pct: float, open_positions: int,
                       limits: RiskLimits = RiskLimits()) -> RiskDecision:
    reasons = []
    if not demo_account:
        reasons.append("Account is not verified as demo.")
    if not data_fresh:
        reasons.append("Market data is stale or unavailable.")
    if spread_points < 0 or spread_points > limits.max_spread_points:
        reasons.append("Spread is outside the configured limit.")
    if daily_loss_pct >= limits.max_daily_loss_pct:
        reasons.append("Daily loss limit reached.")
    if drawdown_pct >= limits.max_drawdown_pct:
        reasons.append("Maximum drawdown limit reached.")
    if open_positions >= limits.max_open_positions:
        reasons.append("Maximum open-position count reached.")
    return RiskDecision(allowed=not reasons, reasons=reasons)
