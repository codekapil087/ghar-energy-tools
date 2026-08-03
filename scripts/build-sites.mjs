import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const isWindows = process.platform === "win32";
const executable = isWindows
  ? process.env.ComSpec || "C:\\Windows\\System32\\cmd.exe"
  : join("node_modules", ".bin", "vinext");
const args = isWindows
  ? ["/d", "/s", "/c", "node_modules\\.bin\\vinext.cmd build"]
  : ["build"];
const nextEnvPath = join(process.cwd(), "next-env.d.ts");
const originalNextEnv = await readFile(nextEnvPath, "utf8");

const result = spawnSync(executable, args, {
  cwd: process.cwd(),
  env: {
    ...process.env,
    NODE_ENV: "production",
    VINEXT_BUILD: "1"
  },
  stdio: "inherit",
  shell: false
});

await writeFile(nextEnvPath, originalNextEnv, "utf8");

if (result.error) {
  throw result.error;
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

const serverEntries = [
  join("dist", "server", "index.js"),
  join("dist", "server", "index.mjs")
];
const serverEntry = serverEntries.find((path) => existsSync(path));
if (!serverEntry) {
  throw new Error(
    `Sites build is missing a server entry (${serverEntries.join(" or ")}).`
  );
}

// vinext and Next.js generate incompatible route helper types in the same
// directory. They are build artifacts, so remove them after the vinext build;
// Next recreates its own versions during the normal validation build.
await rm(join(".next", "types"), { recursive: true, force: true });

console.log(`Sites build ready at ${serverEntry}`);
