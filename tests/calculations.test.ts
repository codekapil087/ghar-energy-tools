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

  it("calculates ceiling fan energy and cost", () => {
    const result = calculate("ceiling-fan-cost", {
      watts: 75,
      count: 3,
      hours: 8,
      days: 30,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("54 kWh");
    expect(result.primary).toContain("432");
  });

  it("calculates refrigerator energy using a duty cycle", () => {
    const result = calculate("refrigerator-cost", {
      watts: 150,
      dutyCycle: 35,
      days: 30,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("37.8 kWh");
    expect(result.summary).toContain("35%");
  });

  it("calculates water pump running cost", () => {
    const result = calculate("water-pump-cost", {
      watts: 750,
      count: 1,
      hours: 1,
      days: 30,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("22.5 kWh");
    expect(result.primary).toContain("180");
  });

  it("calculates lighting electricity cost", () => {
    const result = calculate("lighting-cost", {
      watts: 9,
      count: 10,
      hours: 5,
      days: 30,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("13.5 kWh");
    expect(result.primary).toContain("108");
  });

  it("calculates air cooler running cost", () => {
    const result = calculate("air-cooler-cost", {
      watts: 200,
      count: 1,
      hours: 8,
      days: 30,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("48 kWh");
    expect(result.primary).toContain("384");
  });

  it("calculates induction cooktop cost at partial average power", () => {
    const result = calculate("induction-cooktop-cost", {
      watts: 1800,
      powerPercent: 60,
      hours: 1.5,
      days: 30,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("1,080 W");
    expect(result.metrics[1].value).toContain("48.6 kWh");
  });

  it("calculates washing machine energy per cycle", () => {
    const result = calculate("washing-machine-cost", {
      watts: 500,
      cycleHours: 1,
      cycles: 20,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("0.5 kWh");
    expect(result.primary).toContain("80");
  });

  it("calculates always-on standby power cost", () => {
    const result = calculate("standby-power-cost", {
      watts: 25,
      days: 30,
      tariff: 8
    });
    expect(result.metrics[0].value).toContain("18 kWh");
    expect(result.primary).toContain("144");
  });

  it("accepts zero and decimal inputs without producing a non-finite result", () => {
    const result = calculate("washing-machine-cost", {
      watts: 650.5,
      cycleHours: 0.75,
      cycles: 0,
      tariff: 8.25
    });
    expect(result.primary).toContain("0");
    expect(result.metrics[0].value).not.toContain("NaN");
  });

  it("normalises negative, empty-like and unusually large inputs", () => {
    const negative = calculate("standby-power-cost", {
      watts: -20,
      days: Number.NaN,
      tariff: Number.POSITIVE_INFINITY
    });
    const huge = calculate("ceiling-fan-cost", {
      watts: 1e20,
      count: 1e20,
      hours: 1e20,
      days: 1e20,
      tariff: 1e20
    });
    expect(negative.primary).toContain("0");
    expect(huge.primary).not.toContain("NaN");
    expect(huge.primary).not.toContain("∞");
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
