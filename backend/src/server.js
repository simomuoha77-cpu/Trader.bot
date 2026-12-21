import express from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();
const PORT = Number(process.env.PORT || 8080);
const allowedOrigin = process.env.ALLOWED_ORIGIN || false;
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "32kb" }));

const state = {
  mode: "DEMO_ONLY",
  botState: "STOPPED",
  mt5Connected: false,
  workerConfigured: false,
  startedAt: new Date().toISOString(),
  risk: { riskPerTradePercent: 0.5, maxDailyLossPercent: 2.0, maxDrawdownPercent: 5.0 },
  lastSafetyEvent: "Live execution is permanently disabled in this starter."
};

function demoOnly(req, res, next) {
  if (req.body?.mode && String(req.body.mode).toUpperCase() !== "DEMO") {
    return res.status(403).json({ ok: false, code: "DEMO_ONLY", message: "JUAN AI TRADER accepts demo-only requests." });
  }
  next();
}

app.get("/health", (_req, res) => res.json({
  ok: true, service: "juan-ai-trader-api", mode: state.mode,
  botState: state.botState, timestamp: new Date().toISOString()
}));

app.get("/api/v1/status", (_req, res) => res.json({
  mode: state.mode, botState: state.botState, mt5Connected: state.mt5Connected,
  workerConfigured: state.workerConfigured, risk: state.risk,
  message: "Starter API. No broker connection or market feed is configured."
}));

app.get("/api/v1/config", (_req, res) => res.json({
  project: "JUAN AI TRADER", mode: "DEMO_ONLY",
  markets: ["EURUSD", "GBPUSD", "USDJPY", "USDCHF", "AUDUSD", "NZDUSD", "USDCAD", "XAUUSD"],
  timeframes: ["M5", "M15", "M30", "H1", "H4", "D1"],
  modules: ["market-data", "technical-analysis", "news", "risk-guard", "paper-trader", "performance"],
  execution: "SIMULATED_ONLY"
}));

app.post("/api/v1/bot/start", demoOnly, (_req, res) => {
  state.botState = "RUN_REQUESTED";
  res.status(202).json({
    accepted: true, botState: state.botState, mode: state.mode,
    message: "Request recorded. Simulation remains inactive until a tested paper-trading worker is configured."
  });
});

app.post("/api/v1/bot/pause", (_req, res) => {
  state.botState = "PAUSED";
  res.json({ ok: true, botState: state.botState, mode: state.mode });
});

app.post("/api/v1/bot/stop", (_req, res) => {
  state.botState = "STOPPED";
  res.json({ ok: true, botState: state.botState, mode: state.mode });
});

app.post("/api/v1/risk", (req, res) => {
  const { riskPerTradePercent, maxDailyLossPercent, maxDrawdownPercent } = req.body || {};
  const values = [riskPerTradePercent, maxDailyLossPercent, maxDrawdownPercent];
  if (values.some(v => typeof v !== "number" || !Number.isFinite(v))) {
    return res.status(400).json({ ok: false, message: "All risk settings must be finite numbers." });
  }
  if (riskPerTradePercent <= 0 || riskPerTradePercent > 1 ||
      maxDailyLossPercent <= 0 || maxDailyLossPercent > 3 ||
      maxDrawdownPercent <= 0 || maxDrawdownPercent > 8) {
    return res.status(400).json({ ok: false, code: "RISK_LIMIT", message: "Starter limits: risk/trade <=1%, daily loss <=3%, max drawdown <=8%." });
  }
  state.risk = { riskPerTradePercent, maxDailyLossPercent, maxDrawdownPercent };
  res.json({ ok: true, risk: state.risk, mode: state.mode });
});

app.use((err, _req, res, _next) => {
  console.error("API error:", err?.message || err);
  res.status(500).json({ ok: false, message: "Internal server error." });
});

app.listen(PORT, "0.0.0.0", () => console.log(`JUAN AI TRADER API listening on ${PORT} [DEMO_ONLY]`));
