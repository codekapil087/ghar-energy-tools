import type { Metadata } from "next";
import { CalculatorDirectory } from "@/components/CalculatorDirectory";
import { calculatorRegistry } from "@/lib/registry";

export const metadata: Metadata = {
  title: "Free Home Energy Calculators",
  description: `Browse ${calculatorRegistry.length} free calculators for household appliances, electricity bills, solar, backup power, cooling, EV charging and water heating.`
};

export default function CalculatorsPage() {
  return (
    <section className="page-section directory-page">
      <div className="container">
        <div className="page-intro page-intro-wide">
          <span className="eyebrow">{calculatorRegistry.length} practical tools</span>
          <h1>Home energy, made easier to calculate.</h1>
          <p>
            Choose a tool, enter your own rates and see the assumptions behind
            every result. No login, no saved data, no cost.
          </p>
        </div>
        <CalculatorDirectory calculators={calculatorRegistry} />
      </div>
    </section>
  );
}
