import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const source = new URL("../assets/logo.svg", import.meta.url);
const outputDirectory = new URL("../public/icons/", import.meta.url);

await mkdir(outputDirectory, { recursive: true });

const logo = await readFile(source);
const outputPath = (name) =>
  fileURLToPath(new URL(name, outputDirectory));

await Promise.all([
  sharp(logo).resize(192, 192).png().toFile(outputPath("icon-192.png")),
  sharp(logo).resize(512, 512).png().toFile(outputPath("icon-512.png")),
  sharp(logo)
    .resize(410, 410)
    .extend({
      top: 51,
      bottom: 51,
      left: 51,
      right: 51,
      background: "#0f5132"
    })
    .png()
    .toFile(outputPath("icon-maskable-512.png")),
  sharp(logo)
    .resize(180, 180)
    .png()
    .toFile(outputPath("apple-touch-icon.png"))
]);
