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

## Installable web app

The production site is a Progressive Web App. Supported browsers can install it
from `/download/`, and the service worker caches the calculator shell for
offline use. Validate the manifest, icons and offline fallback with:

```bash
npm run validate
```

Build the vinext server artifact used by the connected Sites host with:

```bash
npm run site:build
```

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

### Signed direct-download APK

Run the one-time signing setup from an authenticated GitHub CLI session:

```powershell
npm run android:release:setup
```

This creates `.release/ghar-energy-tools-upload.jks`, stores its credentials in
`.release/signing.properties`, and uploads four encrypted GitHub Actions
secrets. The `.release` directory is excluded from Git. Back up that entire
directory securely; future Android updates must use the same key.

After pushing, run the `Build signed Android release` workflow. Its verified
artifact can be published as `ghar-energy-tools.apk` in a GitHub Release so the
website's stable `/releases/latest/download/ghar-energy-tools.apk` URL keeps
working.
