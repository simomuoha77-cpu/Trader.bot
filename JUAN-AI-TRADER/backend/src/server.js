import express from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || false }));
app.use(express.json({ limit: "32kb" }));

app.get("/health", (_req, res) => res.json({ ok: true, service: "juan-ai-trader-api", mode: "not-connected" }));
app.get("/api/v1/status", (_req, res) => res.status(503).json({
  connected: false,
  message: "MT5 worker is not configured. No account or trading data is simulated."
}));

app.post("/api/v1/bot/start", (_req, res) => res.status(503).json({
  accepted: false,
  code: "WORKER_NOT_CONFIGURED",
  message: "Trading is disabled until authenticated MT5 worker integration and risk checks are deployed."
}));

const port = Number(process.env.PORT || 8080);
app.listen(port, () => console.log(`JUAN AI TRADER API listening on ${port}`));
