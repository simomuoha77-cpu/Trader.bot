#property strict
#property version   "0.1.0"
#property description "JUAN AI TRADER - safety-first MT5 EA starter"

input bool   AllowLiveTrading = false;
input double RiskPercent = 0.5;
input double MaxDailyLossPercent = 2.0;
input ulong  MagicNumber = 6121901;

int OnInit()
{
   if(RiskPercent <= 0.0 || RiskPercent > 2.0)
   {
      Print("Invalid RiskPercent. EA stopped.");
      return INIT_PARAMETERS_INCORRECT;
   }
   if(MaxDailyLossPercent <= 0.0 || MaxDailyLossPercent > 5.0)
   {
      Print("Invalid MaxDailyLossPercent. EA stopped.");
      return INIT_PARAMETERS_INCORRECT;
   }
   if(!AllowLiveTrading && AccountInfoInteger(ACCOUNT_TRADE_MODE) == ACCOUNT_TRADE_MODE_REAL)
   {
      Print("JUAN AI TRADER: live trading disabled by configuration.");
      return INIT_FAILED;
   }
   EventSetTimer(5);
   Print("JUAN AI TRADER initialized in safe starter mode. No strategy orders are enabled.");
   return INIT_SUCCEEDED;
}

void OnDeinit(const int reason) { EventKillTimer(); }

void OnTimer()
{
   // Deliberately no order placement in this starter.
   // Production implementation must add authenticated command intake,
   // broker-side risk validation, idempotency, daily-loss tracking,
   // order reconciliation and verified strategy signals before execution.
}

void OnTick()
{
   // Market data hook for the validated strategy module.
}
