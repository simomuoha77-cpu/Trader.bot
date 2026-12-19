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
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Bg = Color(0xFF0B1220)
private val Panel = Color(0xFF152238)
private val Mint = Color(0xFF35D0A0)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { JuanTraderApp() }
    }
}

@Composable
fun JuanTraderApp() {
    var accountMode by remember { mutableStateOf("DEMO") }
    var botState by remember { mutableStateOf("STOPPED") }
    var risk by remember { mutableFloatStateOf(0.5f) }
    var dailyLoss by remember { mutableFloatStateOf(2f) }

    MaterialTheme(colorScheme = darkColorScheme(
        primary = Mint, background = Bg, surface = Panel,
        onBackground = Color.White, onSurface = Color.White
    )) {
        Column(
            Modifier.fillMaxSize().background(Bg).verticalScroll(rememberScrollState()).padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Text("JUAN AI TRADER", fontSize = 25.sp, color = Mint)
            Text("Automated MT5 trading control centre", color = Color.LightGray)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(selected = accountMode == "DEMO", onClick = { accountMode = "DEMO" }, label = { Text("DEMO") })
                FilterChip(selected = accountMode == "LIVE", onClick = { accountMode = "LIVE" }, label = { Text("LIVE") })
            }
            Card(colors = CardDefaults.cardColors(containerColor = Panel)) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("ACCOUNT OVERVIEW", color = Mint)
                    Text("Not connected", fontSize = 20.sp)
                    Text("Balance  —     Equity  —     Today's P/L  —")
                    Text("Connect a secured MT5 worker to display broker-confirmed values.", color = Color.LightGray)
                }
            }
            Card(colors = CardDefaults.cardColors(containerColor = Panel)) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("BOT CONTROL", color = Mint)
                    Text("Status: $botState")
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Button(onClick = { botState = "START REQUESTED" }, enabled = botState == "STOPPED") { Text("Start") }
                        OutlinedButton(onClick = { botState = "PAUSED" }, enabled = botState == "START REQUESTED" || botState == "RUNNING") { Text("Pause") }
                        OutlinedButton(onClick = { botState = "STOPPED" }) { Text("Stop") }
                    }
                    Text("Controls are local preview controls until backend authentication and worker connection are configured.", color = Color.LightGray)
                }
            }
            Card(colors = CardDefaults.cardColors(containerColor = Panel)) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("RISK SETTINGS", color = Mint)
                    Text("Risk per trade: ${"%.1f".format(risk)}%")
                    Slider(value = risk, onValueChange = { risk = it }, valueRange = 0.1f..2f)
                    Text("Daily loss stop: ${"%.1f".format(dailyLoss)}%")
                    Slider(value = dailyLoss, onValueChange = { dailyLoss = it }, valueRange = 0.5f..5f)
                    Text("These are local preview settings; no trading order is sent.", color = Color.LightGray)
                }
            }
            Card(colors = CardDefaults.cardColors(containerColor = Panel)) {
                Column(Modifier.padding(16.dp)) {
                    Text("OPEN POSITIONS", color = Mint)
                    Text("No broker positions available — MT5 worker not connected.")
                }
            }
            Text("Trading involves risk. No profit is guaranteed.", color = Color.LightGray, fontSize = 12.sp)
        }
    }
}
