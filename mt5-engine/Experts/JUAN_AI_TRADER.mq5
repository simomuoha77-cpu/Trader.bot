#property strict
#property version   "0.2.0"
#property description "JUAN AI TRADER - demo-only market monitor; no order execution"

input int    RefreshSeconds = 5;
input double MaxDailyLossPercent = 2.0;
input double MaxDrawdownPercent = 5.0;

int OnInit()
{
   if(AccountInfoInteger(ACCOUNT_TRADE_MODE) != ACCOUNT_TRADE_MODE_DEMO)
   {
      Print("JUAN AI TRADER: DEMO ACCOUNT REQUIRED. EA will not initialize.");
      return INIT_FAILED;
   }
   if(RefreshSeconds < 1 || RefreshSeconds > 60 ||
      MaxDailyLossPercent <= 0 || MaxDailyLossPercent > 3 ||
      MaxDrawdownPercent <= 0 || MaxDrawdownPercent > 8)
   {
      Print("Invalid safety configuration.");
      return INIT_PARAMETERS_INCORRECT;
   }
   EventSetTimer(RefreshSeconds);
   Print("JUAN AI TRADER demo monitor initialized. Order execution is not implemented.");
   return INIT_SUCCEEDED;
}

void OnDeinit(const int reason) { EventKillTimer(); }

void OnTimer()
{
   if(AccountInfoInteger(ACCOUNT_TRADE_MODE) != ACCOUNT_TRADE_MODE_DEMO)
   {
      Print("Safety stop: account mode changed. Monitoring stopped.");
      EventKillTimer();
      ExpertRemove();
      return;
   }
   MqlTick tick;
   if(SymbolInfoTick(_Symbol, tick))
      PrintFormat("DEMO MONITOR %s bid=%.*f ask=%.*f spread_points=%d",
                  _Symbol, _Digits, tick.bid, _Digits, tick.ask,
                  (int)MathRound((tick.ask-tick.bid)/_Point));
}

void OnTick()
{
   // Reserved for validated read-only market analysis.
   // This EA intentionally contains no trade/order submission calls.
}
