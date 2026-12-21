from .models import Signal

def evaluate_trend(symbol: str, timeframe: str, fast_ema: float, slow_ema: float,
                   rsi_value: float, data_valid: bool) -> Signal:
    reasons = []
    if not data_valid:
        return Signal(symbol, "NO_TRADE", timeframe, 0.0, ["Market data validation failed."], "REJECTED")
    if fast_ema > slow_ema and 50 <= rsi_value <= 68:
        direction = "BUY_CANDIDATE"
        confidence = 0.60
        reasons.extend(["Fast EMA is above slow EMA.", "RSI is within the configured momentum band."])
    elif fast_ema < slow_ema and 32 <= rsi_value <= 50:
        direction = "SELL_CANDIDATE"
        confidence = 0.60
        reasons.extend(["Fast EMA is below slow EMA.", "RSI is within the configured momentum band."])
    else:
        direction = "NO_TRADE"
        confidence = 0.0
        reasons.append("Trend and momentum conditions do not align.")
    return Signal(symbol, direction, timeframe, confidence, reasons)
