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


## Build APK with GitHub Actions

The workflow at `.github/workflows/android-apk.yml` runs on pushes to `main`,
pull requests to `main`, and manual dispatches. It builds the Android debug APK
from `android-app` and uploads it as the artifact `JUAN-AI-TRADER-debug-apk`.

To download it:
1. Open the repository on GitHub.
2. Select **Actions**.
3. Open the latest **Build JUAN AI TRADER APK** run.
4. Under **Artifacts**, download `JUAN-AI-TRADER-debug-apk`.

This is a debug APK for development/testing, not a signed Play Store release.
The current app/backend/MT5 files remain starter components; see
`docs/IMPLEMENTATION-GAPS.md` before using it with any live account.
