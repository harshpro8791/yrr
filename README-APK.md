# MASTERY Academy — APK Build Guide

## GitHub se APK kaise banega (2 minute mein)

1. **Is project ko GitHub pe push karo** (repo create karke `git push`)
2. GitHub repo mein **Actions** tab kholo
3. **"Build Android APK"** workflow dikhega → **Run workflow** dabao
4. 5–10 minute mein APK ready → **Artifacts** section se `mastery-academy-apk.zip` download karo
5. ZIP extract karke `app-debug.apk` apne phone mein install karo ✅

## Locally APK banane ke liye

```bash
npm install
npm run build          # web build (server mode)
# APK ke liye static build:
rm -rf src/app/api     # API routes web-only hain (app offline chalta hai)
BUILD_FOR_APK=true npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

## Important notes

- **App offline chalta hai** — APK mein saara progress device pe save hota hai (localStorage). Server API routes APK mein nahi hote, lekin app bina unke fully kaam karta hai.
- **Debug APK** = testing ke liye. Play Store pe dalne ke liye signed release APK chahiye (keystore + signing config) — GitHub Secrets mein keystore add karke release workflow bana sakte ho.
- **App ID**: `com.mastery.academy` (capacitor.config.ts mein change kar sakte ho)
- **App name**: "MASTERY Academy"
- **Icon**: default Capacitor icon hai. Apna logo lagane ke liye `android/app/src/main/res/mipmap-*/` mein logo ki PNGs replace karo, ya `@capacitor/assets` use karo.

## Workflow file

`.github/workflows/build-apk.yml` — har push pe (main branch) aur manually run pe APK banata hai.
