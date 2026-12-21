import pandas as pd
import pytest
from juan_ai.indicators import ema, rsi, validate_ohlc
from juan_ai.risk_guard import validate_candidate
from juan_ai.paper_trader import PaperTrader
from juan_ai.signal_engine import evaluate_trend

def test_ema_returns_series():
    result = ema(pd.Series([1, 2, 3, 4]), 2)
    assert len(result) == 4

def test_ohlc_validation_rejects_invalid_high():
    frame = pd.DataFrame({"open":[5], "high":[4], "low":[2], "close":[3]})
    with pytest.raises(ValueError):
        validate_ohlc(frame)

def test_risk_guard_blocks_non_demo_and_stale_data():
    result = validate_candidate(demo_account=False, data_fresh=False, spread_points=2,
        daily_loss_pct=0, drawdown_pct=0, open_positions=0)
    assert not result.allowed
    assert len(result.reasons) == 2

def test_risk_guard_blocks_daily_limit():
    result = validate_candidate(demo_account=True, data_fresh=True, spread_points=2,
        daily_loss_pct=2, drawdown_pct=0, open_positions=0)
    assert not result.allowed

def test_paper_trader_only_simulates_and_calculates_pnl():
    trader = PaperTrader()
    trade = trader.open_trade("EURUSD", "BUY", 1.1000, 1000)
    closed = trader.close_trade(trade.trade_id, 1.1010, estimated_cost=0.2)
    assert closed.status == "CLOSED"
    assert closed.pnl == pytest.approx(0.8)

def test_signal_can_return_no_trade():
    signal = evaluate_trend("EURUSD", "H1", 1.0, 1.0, 49, True)
    assert signal.direction == "NO_TRADE"
