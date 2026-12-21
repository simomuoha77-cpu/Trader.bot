from __future__ import annotations
import pandas as pd

REQUIRED = {"open", "high", "low", "close"}

def validate_ohlc(frame: pd.DataFrame) -> None:
    missing = REQUIRED - set(frame.columns)
    if missing:
        raise ValueError(f"Missing OHLC columns: {sorted(missing)}")
    if frame.empty:
        raise ValueError("OHLC data is empty")
    if frame[list(REQUIRED)].isna().any().any():
        raise ValueError("OHLC data contains missing values")
    if (frame["high"] < frame[["open", "close", "low"]].max(axis=1)).any():
        raise ValueError("Invalid candle: high is below another OHLC value")
    if (frame["low"] > frame[["open", "close", "high"]].min(axis=1)).any():
        raise ValueError("Invalid candle: low is above another OHLC value")

def ema(series: pd.Series, period: int) -> pd.Series:
    if period < 2:
        raise ValueError("EMA period must be at least 2")
    return series.ewm(span=period, adjust=False).mean()

def sma(series: pd.Series, period: int) -> pd.Series:
    if period < 2:
        raise ValueError("SMA period must be at least 2")
    return series.rolling(period, min_periods=period).mean()

def rsi(close: pd.Series, period: int = 14) -> pd.Series:
    if period < 2:
        raise ValueError("RSI period must be at least 2")
    delta = close.diff()
    gain = delta.clip(lower=0).ewm(alpha=1/period, adjust=False).mean()
    loss = (-delta.clip(upper=0)).ewm(alpha=1/period, adjust=False).mean()
    rs = gain / loss.replace(0, float("nan"))
    return 100 - (100 / (1 + rs))

def atr(frame: pd.DataFrame, period: int = 14) -> pd.Series:
    validate_ohlc(frame)
    previous = frame["close"].shift(1)
    tr = pd.concat([
        frame["high"] - frame["low"],
        (frame["high"] - previous).abs(),
        (frame["low"] - previous).abs()
    ], axis=1).max(axis=1)
    return tr.ewm(alpha=1/period, adjust=False).mean()
