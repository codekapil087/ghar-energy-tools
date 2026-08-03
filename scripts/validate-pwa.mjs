import { access, readFile, stat } from "node:fs/promises";
import sharp from "sharp";

const requiredFiles = [
  "out/manifest.webmanifest",
  "out/sw.js",
  "out/offline/index.html",
  "out/download/index.html",
  "out/icons/icon-192.png",
  "out/icons/icon-512.png",
  "out/icons/icon-maskable-512.png",
  "out/icons/apple-touch-icon.png"
];

await Promise.all(requiredFiles.map((path) => access(path)));

const manifest = JSON.parse(await readFile("out/manifest.webmanifest", "utf8"));
const expectedIcons = new Set(["192x192", "512x512"]);
const manifestIcons = new Set(manifest.icons?.map((icon) => icon.sizes));

for (const size of expectedIcons) {
  if (!manifestIcons.has(size)) {
    throw new Error(`PWA manifest is missing a ${size} icon.`);
  }
}

if (manifest.display !== "standalone" || manifest.start_url !== "/") {
  throw new Error("PWA manifest must launch from / in standalone mode.");
}

const iconChecks = [
  ["out/icons/icon-192.png", 192],
  ["out/icons/icon-512.png", 512],
  ["out/icons/icon-maskable-512.png", 512],
  ["out/icons/apple-touch-icon.png", 180]
];

for (const [path, expectedSize] of iconChecks) {
  const metadata = await sharp(path).metadata();
  if (metadata.width !== expectedSize || metadata.height !== expectedSize) {
    throw new Error(`${path} must be ${expectedSize}x${expectedSize}.`);
  }
}

const serviceWorker = await readFile("out/sw.js", "utf8");
if (!serviceWorker.includes('"/offline/"')) {
  throw new Error("Service worker is missing the offline fallback.");
}

const downloadPage = await readFile("out/download/index.html", "utf8");
if (!downloadPage.includes("ghar-energy-tools.apk")) {
  throw new Error("Download page is missing the official APK link.");
}

if (
  !downloadPage.includes(
    "8B0015B5BC9F15F9E5C46551476C4C3D6FDC29DA2B969FA56028A0D6B4FF754D"
  )
) {
  throw new Error("Download page is missing the verified APK SHA-256.");
}

const apkWorkflow = await stat(".github/workflows/android-release.yml");
if (!apkWorkflow.isFile()) {
  throw new Error("Signed APK workflow is missing.");
}

console.log("PWA manifest, icons, offline shell and APK download link verified.");
