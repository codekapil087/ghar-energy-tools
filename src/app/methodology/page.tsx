import type { Metadata } from "next";
import Link from "next/link";
import { AppWindow, ArrowRight, Calculator, CircleAlert, DatabaseZap } from "lucide-react";

export const metadata: Metadata = {
  title: "Calculation Methodology",
  description:
    "How Ghar Energy Tools calculates household energy estimates, handles changing inputs and communicates limitations."
};

export default function MethodologyPage() {
  return (
    <section className="page-section">
      <div className="container prose-page">
        <div className="page-intro">
          <span className="eyebrow">Methodology</span>
          <h1>Useful estimates, with the working shown.</h1>
          <p>
            We keep every calculator small, inspectable and honest about what
            it can—and cannot—tell you.
          </p>
        </div>

        <div className="principle-grid">
          <article>
            <Calculator size={23} />
            <h2>Pure formulas</h2>
            <p>Each result comes from a deterministic TypeScript function.</p>
          </article>
          <article>
            <AppWindow size={23} />
            <h2>Browser-only inputs</h2>
            <p>Your calculator values never need to leave your device.</p>
          </article>
          <article>
            <DatabaseZap size={23} />
            <h2>No hidden data feed</h2>
            <p>Changing tariffs and prices are entered by you.</p>
          </article>
        </div>

        <article className="long-form">
          <h2>Our calculation standard</h2>
          <p>
            Every public tool separates its inputs, formula and result. Units
            are displayed next to each field, reasonable ranges prevent obvious
            mistakes, and the result includes assumptions that matter to the
            decision. Formula functions are covered by automated tests and run
            independently of the page design.
          </p>
          <p>
            Currency is formatted in Indian rupees, electricity is measured in
            kilowatt-hours, and metric or commonly used Indian household units
            are preferred. We do not silently convert a monthly value into a
            daily value without showing the relationship in the result.
          </p>

          <h2>Why we ask for your tariff</h2>
          <p>
            Electricity pricing varies by state, distribution company,
            connection type, consumption slab, taxes and surcharges. Equipment
            quotes and solar benefits also change. A single hard-coded value
            would quickly become misleading, so our calculators use the rate
            you enter from a recent bill or verified source.
          </p>

          <div className="callout">
            <CircleAlert size={21} />
            <div>
              <h3>Planning estimate, not professional advice</h3>
              <p>
                Electrical safety, structural suitability, battery protection,
                AC heat loads and solar installation design require qualified
                professionals and, where applicable, local approvals.
              </p>
            </div>
          </div>

          <h2>Limits we state openly</h2>
          <p>
            Household equipment rarely operates at one fixed power level.
            Refrigerators cycle, inverter ACs modulate, batteries age, and solar
            output changes with cloud, shade and temperature. Our tools model
            these effects only when an input explicitly represents them.
          </p>
          <p>
            Simple payback calculations exclude financing, opportunity cost,
            maintenance, component replacement, degradation and future tariff
            changes unless the calculator says otherwise. They are best used to
            compare scenarios on the same assumptions.
          </p>

          <h2>Corrections and review</h2>
          <p>
            We review formulas when a tool changes and retest the affected
            examples before release. Policy-linked information is not embedded
            unless it has an official source and review date. The current
            subsidy estimator intentionally asks the visitor to supply the
            verified rate and cap.
          </p>
        </article>

        <div className="next-banner">
          <div>
            <span className="eyebrow eyebrow-light">Try it yourself</span>
            <h2>Choose a calculator and test your own assumptions.</h2>
          </div>
          <Link href="/calculators" className="button button-cream">
            Browse calculators <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
