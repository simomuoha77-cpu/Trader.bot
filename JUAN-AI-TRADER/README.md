# JUAN AI TRADER

Android + backend + MT5 Expert Advisor source workspace.

## Current delivery status
This is the initial source workspace, not a compiled production APK and not a live trading service.
The Android SDK/Gradle Android build tools and a configured MT5 Windows VPS are not available in this build environment, so an APK cannot honestly be claimed as built here.

## Architecture
- `android-app/`: Android Kotlin + Jetpack Compose client.
- `backend/`: Node.js API starter with health/status endpoints.
- `mt5-engine/`: MQL5 Expert Advisor starter with strict demo-first safety.
- `docs/`: build and deployment notes.

## Build Android APK
Open `android-app` in Android Studio, allow Gradle sync, then select:
Build > Build Bundle(s) / APK(s) > Build APK(s).

The debug APK will normally be at:
`android-app/app/build/outputs/apk/debug/app-debug.apk`

For command-line builds on a machine with Android SDK and Gradle:
`cd android-app && ./gradlew assembleDebug`

## Important
The Android client is a control/dashboard client. MT5 execution requires the MQL5 EA running in a Windows MT5 terminal and a secured backend/worker connection. Do not enable live execution until broker integration, authentication, order reconciliation, and risk-limit tests have passed.
