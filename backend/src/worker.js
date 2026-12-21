const DEFAULT_RISK = {
  riskPerTradePercent: 0.5,
  maxDailyLossPercent: 2,
  maxDrawdownPercent: 5
};

const CONFIG = {
  project: 'JUAN AI TRADER',
  mode: 'DEMO_ONLY',
  markets: ['EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD', 'NZDUSD', 'USDCAD', 'XAUUSD'],
  timeframes: ['M5', 'M15', 'M30', 'H1', 'H4', 'D1'],
  modules: ['market-data', 'technical-analysis', 'news', 'risk-guard', 'paper-trader', 'performance'],
  execution: 'SIMULATED_ONLY'
};

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers }
  });
}

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin');
  const allowed = env.ALLOWED_ORIGIN;
  const headers = { 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-allow-headers': 'Content-Type,Authorization' };
  if (allowed && origin === allowed) headers['access-control-allow-origin'] = origin;
  headers.vary = 'Origin';
  return headers;
}

async function ensureState(db) {
  await db.prepare(`INSERT OR IGNORE INTO runtime_state (id, mode, bot_state, mt5_connected, worker_configured, updated_at)
    VALUES (1, 'DEMO_ONLY', 'STOPPED', 0, 0, ?)`)
    .bind(new Date().toISOString()).run();
  await db.prepare(`INSERT OR IGNORE INTO risk_settings (id, risk_per_trade_percent, max_daily_loss_percent, max_drawdown_percent, updated_at)
    VALUES (1, ?, ?, ?, ?)`)
    .bind(DEFAULT_RISK.riskPerTradePercent, DEFAULT_RISK.maxDailyLossPercent, DEFAULT_RISK.maxDrawdownPercent, new Date().toISOString()).run();
}

async function readState(db) {
  const result = await db.prepare('SELECT mode, bot_state, mt5_connected, worker_configured, updated_at FROM runtime_state WHERE id = 1').first();
  const risk = await db.prepare('SELECT risk_per_trade_percent, max_daily_loss_percent, max_drawdown_percent FROM risk_settings WHERE id = 1').first();
  return {
    mode: result?.mode || 'DEMO_ONLY',
    botState: result?.bot_state || 'STOPPED',
    mt5Connected: Boolean(result?.mt5_connected),
    workerConfigured: Boolean(result?.worker_configured),
    updatedAt: result?.updated_at || null,
    risk: risk ? {
      riskPerTradePercent: risk.risk_per_trade_percent,
      maxDailyLossPercent: risk.max_daily_loss_percent,
      maxDrawdownPercent: risk.max_drawdown_percent
    } : DEFAULT_RISK
  };
}

function authorized(request, env) {
  if (!env.API_TOKEN) return false;
  const header = request.headers.get('Authorization') || '';
  return header === `Bearer ${env.API_TOKEN}`;
}

async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request, env);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/health' && request.method === 'GET') {
      return json({ ok: true, service: 'juan-ai-trader-cloudflare-api', mode: 'DEMO_ONLY', timestamp: new Date().toISOString() }, 200, headers);
    }

    if (!env.DB) return json({ ok: false, code: 'DATABASE_NOT_CONFIGURED', message: 'Bind a Cloudflare D1 database as DB.' }, 503, headers);
    await ensureState(env.DB);

    if (path === '/api/v1/config' && request.method === 'GET') return json(CONFIG, 200, headers);
    if (path === '/api/v1/status' && request.method === 'GET') {
      const state = await readState(env.DB);
      return json({ ...state, message: 'Cloudflare API is online. No MT5 broker connection or market-data feed is configured.' }, 200, headers);
    }

    if (path.startsWith('/api/v1/') && request.method === 'POST' && !authorized(request, env)) {
      return json({ ok: false, code: 'UNAUTHORIZED', message: 'A valid API bearer token is required.' }, 401, headers);
    }

    if (path === '/api/v1/bot/start' && request.method === 'POST') {
      const body = await readJson(request);
      if (body?.mode && String(body.mode).toUpperCase() !== 'DEMO') return json({ ok: false, code: 'DEMO_ONLY', message: 'Only demo-mode requests are accepted.' }, 403, headers);
      await env.DB.prepare("UPDATE runtime_state SET bot_state = 'RUN_REQUESTED', updated_at = ? WHERE id = 1").bind(new Date().toISOString()).run();
      return json({ accepted: true, botState: 'RUN_REQUESTED', mode: 'DEMO_ONLY', message: 'Request saved. No trading worker or broker order execution is enabled.' }, 202, headers);
    }

    if (path === '/api/v1/bot/pause' && request.method === 'POST') {
      await env.DB.prepare("UPDATE runtime_state SET bot_state = 'PAUSED', updated_at = ? WHERE id = 1").bind(new Date().toISOString()).run();
      return json({ ok: true, botState: 'PAUSED', mode: 'DEMO_ONLY' }, 200, headers);
    }

    if (path === '/api/v1/bot/stop' && request.method === 'POST') {
      await env.DB.prepare("UPDATE runtime_state SET bot_state = 'STOPPED', updated_at = ? WHERE id = 1").bind(new Date().toISOString()).run();
      return json({ ok: true, botState: 'STOPPED', mode: 'DEMO_ONLY' }, 200, headers);
    }

    if (path === '/api/v1/risk' && request.method === 'POST') {
      const body = await readJson(request);
      const { riskPerTradePercent, maxDailyLossPercent, maxDrawdownPercent } = body || {};
      const values = [riskPerTradePercent, maxDailyLossPercent, maxDrawdownPercent];
      if (values.some(v => typeof v !== 'number' || !Number.isFinite(v))) return json({ ok: false, message: 'All risk settings must be finite numbers.' }, 400, headers);
      if (riskPerTradePercent <= 0 || riskPerTradePercent > 1 || maxDailyLossPercent <= 0 || maxDailyLossPercent > 3 || maxDrawdownPercent <= 0 || maxDrawdownPercent > 8) {
        return json({ ok: false, code: 'RISK_LIMIT', message: 'Starter limits: risk/trade <=1%, daily loss <=3%, max drawdown <=8%.' }, 400, headers);
      }
      await env.DB.prepare(`UPDATE risk_settings SET risk_per_trade_percent = ?, max_daily_loss_percent = ?, max_drawdown_percent = ?, updated_at = ? WHERE id = 1`)
        .bind(riskPerTradePercent, maxDailyLossPercent, maxDrawdownPercent, new Date().toISOString()).run();
      return json({ ok: true, risk: { riskPerTradePercent, maxDailyLossPercent, maxDrawdownPercent }, mode: 'DEMO_ONLY' }, 200, headers);
    }

    return json({ ok: false, code: 'NOT_FOUND', message: 'Route not found.' }, 404, headers);
  }
};
