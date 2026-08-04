import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const newCalculatorRoutes = [
  "/tools/ceiling-fan-cost/",
  "/tools/refrigerator-cost/",
  "/tools/water-pump-cost/",
  "/tools/lighting-cost/",
  "/tools/air-cooler-cost/",
  "/tools/induction-cooktop-cost/",
  "/tools/washing-machine-cost/",
  "/tools/standby-power-cost/"
];

describe("calculator offline shell", () => {
  it("precaches every new calculator route", () => {
    const serviceWorker = readFileSync("public/sw.js", "utf8");

    for (const route of newCalculatorRoutes) {
      expect(serviceWorker).toContain(`"${route}"`);
    }
  });

  it("precaches the FAQ directory", () => {
    const serviceWorker = readFileSync("public/sw.js", "utf8");
    expect(serviceWorker).toContain('"/faqs/"');
  });

  it("increments the cache when the visual shell changes", () => {
    const serviceWorker = readFileSync("public/sw.js", "utf8");
    expect(serviceWorker).toContain('CACHE_NAME = "ghar-energy-tools-v4"');
  });
});
