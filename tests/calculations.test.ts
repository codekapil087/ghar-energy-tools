import { describe, expect, it } from "vitest";
import { calculate, calculators } from "@/lib/calculations";
import { calculatorRegistry } from "@/lib/registry";

describe("calculator formulas", () => {
  it("registers a formula for every public calculator", () => {
    expect(Object.keys(calculators).sort()).toEqual(
      calculatorRegistry.map((item) => item.slug).sort()
    );
  });

  it("calculates a simple electricity bill", () => {
    const result = calculate("electricity-bill", {
      units: 250,
      tariff: 8,
      fixed: 150
    });
    expect(result.primary).toContain("2,150");
    expect(result.metrics[0].value).toContain("2,000");
  });

  it("calculates appliance energy and cost", () => {
    const result = calculate("appliance-cost", {
      watts: 100,
      hours: 10,
      days: 30,
      tariff: 8
    });
    expect(result.summary).toContain("30 kWh");
    expect(result.primary).toContain("240");
  });

  it("calculates battery backup from usable energy", () => {
    const result = calculate("battery-backup", {
      voltage: 12,
      capacityAh: 150,
      loadWatts: 300,
      dod: 50,
      efficiency: 80
    });
    expect(result.primary).toContain("2.4 hours");
  });

  it("calculates geyser energy from water heat", () => {
    const result = calculate("geyser-cost", {
      litres: 25,
      temperatureRise: 35,
      efficiency: 90,
      uses: 1,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("1.13 kWh");
  });

  it("throws for an unknown calculator", () => {
    expect(() => calculate("missing", {})).toThrow("Unknown calculator");
  });
});
