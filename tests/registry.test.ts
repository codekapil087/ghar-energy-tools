import { describe, expect, it } from "vitest";
import { calculatorRegistry } from "@/lib/registry";

describe("calculator registry", () => {
  it("contains 15 unique tools", () => {
    expect(calculatorRegistry).toHaveLength(15);
    expect(new Set(calculatorRegistry.map((item) => item.slug)).size).toBe(15);
  });

  it("provides usable fields and content for every tool", () => {
    for (const calculator of calculatorRegistry) {
      expect(calculator.title.length).toBeGreaterThan(5);
      expect(calculator.description.length).toBeGreaterThan(20);
      expect(calculator.fields.length).toBeGreaterThanOrEqual(3);
      for (const field of calculator.fields) {
        expect(field.min).toBeLessThan(field.max);
        expect(field.defaultValue).toBeGreaterThanOrEqual(field.min);
        expect(field.defaultValue).toBeLessThanOrEqual(field.max);
      }
    }
  });
});
