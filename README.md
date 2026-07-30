# Ghar Energy Tools

India-first household energy calculators built as a static-first TypeScript site. All calculator inputs and results stay in the visitor's browser.

## Local development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run validate
```

## AdSense

Advertising is disabled unless both `NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT` are configured. Apply only after the site has a public domain, original content, trust pages, and sufficient real traffic.

## Android app

The Android app is a Capacitor shell around the static export. Calculator
pages are bundled into the APK, so calculations continue to work without a
network connection. Online-only features such as advertising still require
connectivity.

Requirements:

- Node.js 22+
- Java 21
- Android SDK 36

Build an installable debug APK:

```bash
npm ci
npm run android:apk
```

The APK is written to
`android/app/build/outputs/apk/debug/app-debug.apk`.

GitHub Actions also builds the APK and stores it as the
`ghar-energy-tools-debug-apk` workflow artifact. A Play Store release requires
a private signing key; signing keys are intentionally excluded from Git.
