package com.juanaitrader

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Bg = Color(0xFF080D0B)
private val Panel = Color(0xFF121D18)
private val Green = Color(0xFF36D17C)
private val Muted = Color(0xFFA6B5AC)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { JuanTraderApp() }
    }
}

@Composable
private fun MetricCard(title: String, value: String, note: String) {
    Card(colors = CardDefaults.cardColors(containerColor = Panel), modifier = Modifier.fillMaxWidth()) {
        Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(title, color = Muted, fontSize = 12.sp)
            Text(value, color = Color.White, fontSize = 21.sp, fontWeight = FontWeight.Bold)
            Text(note, color = Muted, fontSize = 11.sp)
        }
    }
}

@Composable
fun JuanTraderApp() {
    var botState by remember { mutableStateOf("STOPPED") }
    var risk by remember { mutableFloatStateOf(0.5f) }
    var dailyLoss by remember { mutableFloatStateOf(2f) }
    var selected by remember { mutableStateOf("Overview") }

    MaterialTheme(colorScheme = darkColorScheme(
        primary = Green, background = Bg, surface = Panel,
        onBackground = Color.White, onSurface = Color.White
    )) {
        Column(
            Modifier.fillMaxSize().background(Bg).verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(13.dp)
        ) {
            Text("JUAN AI TRADER", fontSize = 25.sp, color = Green, fontWeight = FontWeight.ExtraBold)
            Text("AI MARKET INTELLIGENCE  •  MT5 DEMO", color = Muted, fontSize = 11.sp)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf("Overview", "Analysis", "News", "Risk").forEach { item ->
                    FilterChip(selected = selected == item, onClick = { selected = item }, label = { Text(item) })
                }
            }
            Card(colors = CardDefaults.cardColors(containerColor = Panel)) {
                Column(Modifier.padding(15.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("SYSTEM STATUS", color = Green, fontWeight = FontWeight.Bold)
                        Text("DEMO ONLY", color = Green, fontWeight = FontWeight.Bold)
                    }
                    Text("MT5: NOT CONNECTED", fontWeight = FontWeight.Bold)
                    Text("Backend worker not configured. No live market feed is available.", color = Muted, fontSize = 12.sp)
                    Text("Bot state: $botState", color = Color.White)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Button(onClick = { botState = "START REQUESTED" }, enabled = botState == "STOPPED") { Text("Start") }
                        OutlinedButton(onClick = { botState = "PAUSED" }, enabled = botState != "STOPPED" && botState != "PAUSED") { Text("Pause") }
                        OutlinedButton(onClick = { botState = "STOPPED" }) { Text("Stop") }
                    }
                    Text("Preview controls only. They do not connect to MT5 or execute trades.", color = Muted, fontSize = 11.sp)
                }
            }
            when (selected) {
                "Analysis" -> {
                    SectionTitle("AI ANALYSIS")
                    MetricCard("MARKET BIAS", "WAIT / NO TRADE", "No validated market feed is connected.")
                    MetricCard("SIGNAL ENGINE", "NOT CONFIGURED", "Baseline analysis module is under development.")
                }
                "News" -> {
                    SectionTitle("NEWS INTELLIGENCE")
                    MetricCard("NEWS FEED", "NOT CONNECTED", "No news provider credentials or feed configured.")
                    MetricCard("ECONOMIC CALENDAR", "NOT CONNECTED", "Calendar integration is pending.")
                }
                "Risk" -> {
                    SectionTitle("RISKGUARD SETTINGS")
                    Card(colors = CardDefaults.cardColors(containerColor = Panel)) {
                        Column(Modifier.padding(15.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text("Simulated risk per trade: ${"%.1f".format(risk)}%")
                            Slider(value = risk, onValueChange = { risk = it }, valueRange = 0.1f..1f)
                            Text("Daily simulated loss stop: ${"%.1f".format(dailyLoss)}%")
                            Slider(value = dailyLoss, onValueChange = { dailyLoss = it }, valueRange = 0.5f..3f)
                            Text("Local preview only. Server-side RiskGuard is authoritative.", color = Muted, fontSize = 11.sp)
                        }
                    }
                }
                else -> {
                    SectionTitle("ACCOUNT OVERVIEW")
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Box(Modifier.weight(1f)) { MetricCard("BALANCE", "—", "Not connected") }
                        Box(Modifier.weight(1f)) { MetricCard("EQUITY", "—", "Not connected") }
                    }
                    SectionTitle("WATCHLIST")
                    listOf("EURUSD", "GBPUSD", "USDJPY", "XAUUSD").forEach { symbol ->
                        Card(colors = CardDefaults.cardColors(containerColor = Panel)) {
                            Row(Modifier.fillMaxWidth().padding(13.dp), horizontalArrangement = Arrangement.SpaceBetween) {
                                Text(symbol, fontWeight = FontWeight.Bold)
                                Text("Waiting for feed", color = Muted, fontSize = 12.sp)
                            }
                        }
                    }
                    SectionTitle("SYSTEM MODULES")
                    listOf("Market data", "Technical analysis", "AI intelligence", "News and calendar", "Paper trading", "Performance reports").forEach {
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            Text(it, color = Color.White)
                            Text("IN DEVELOPMENT", color = Muted, fontSize = 10.sp)
                        }
                    }
                }
            }
            Text("Risk warning: simulated results do not guarantee future performance. Live trading is not supported.", color = Muted, fontSize = 11.sp)
        }
    }
}

@Composable
private fun SectionTitle(value: String) {
    Text(value, color = Green, fontWeight = FontWeight.Bold, fontSize = 13.sp)
}
