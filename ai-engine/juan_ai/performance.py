def summarize(closed_trades: list[dict]) -> dict:
    pnls = [float(t["pnl"]) for t in closed_trades if t.get("pnl") is not None]
    wins = [p for p in pnls if p > 0]
    losses = [p for p in pnls if p < 0]
    gross_profit = sum(wins)
    gross_loss = abs(sum(losses))
    return {
        "closed_trades": len(pnls),
        "wins": len(wins),
        "losses": len(losses),
        "win_rate_percent": (len(wins) / len(pnls) * 100) if pnls else 0.0,
        "net_pnl": sum(pnls),
        "profit_factor": (gross_profit / gross_loss) if gross_loss else None,
        "gross_profit": gross_profit,
        "gross_loss": gross_loss
    }
