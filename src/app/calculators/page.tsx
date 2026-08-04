import type { Metadata } from "next";
import { CalculatorDirectory } from "@/components/CalculatorDirectory";
import { calculatorCategories, calculatorRegistry } from "@/lib/registry";
import { CheckCircle2, Search, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Home Energy Calculators",
  description: `Browse ${calculatorRegistry.length} free calculators for household appliances, electricity bills, solar, backup power, cooling, EV charging and water heating.`
};

export default function CalculatorsPage() {
  return (
    <section className="page-section directory-page">
      <div className="container">
        <div className="directory-hero-grid">
          <div className="page-intro page-intro-wide">
            <span className="eyebrow">{calculatorRegistry.length} practical tools</span>
            <h1>Home energy, made easier to calculate.</h1>
            <p>
              Choose a tool, enter your own rates and see the assumptions behind
              every result. No login, no saved data, no cost.
            </p>
          </div>
          <aside className="directory-hero-card glass-panel" aria-label="Calculator library features">
            <span><Search size={18} aria-hidden="true" /> {calculatorCategories.length - 1} focused categories</span>
            <span><ShieldCheck size={18} aria-hidden="true" /> Inputs stay on this device</span>
            <span><CheckCircle2 size={18} aria-hidden="true" /> Every listed tool works now</span>
          </aside>
        </div>
        <CalculatorDirectory calculators={calculatorRegistry} />
      </div>
    </section>
  );
}
