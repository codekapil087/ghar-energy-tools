import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const isWindows = process.platform === "win32";
const gradleCommand = isWindows ? "gradlew.bat" : "./gradlew";
const gradlePath = join("android", gradleCommand);

function run(command, args, cwd = process.cwd()) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    shell: false
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run(npmCommand, ["run", "android:sync"]);

if (!existsSync(gradlePath)) {
  throw new Error(
    "Android project is missing. Run `npx cap add android` before building."
  );
}

if (isWindows) {
  run(
    process.env.ComSpec || "C:\\Windows\\System32\\cmd.exe",
    ["/d", "/s", "/c", "gradlew.bat assembleDebug"],
    join(process.cwd(), "android")
  );
} else {
  run(gradleCommand, ["assembleDebug"], join(process.cwd(), "android"));
}

console.log(
  "APK ready at android/app/build/outputs/apk/debug/app-debug.apk"
);
