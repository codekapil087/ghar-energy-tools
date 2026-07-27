import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important limitations for Ghar Energy Tools estimates and content."
};

export default function DisclaimerPage() {
  return (
    <section className="page-section">
      <div className="container prose-page legal-page">
        <div className="page-intro">
          <span className="eyebrow">Disclaimer</span>
          <h1>Use the estimates to plan, then verify.</h1>
          <p>Last updated: 27 July 2026</p>
        </div>
        <article className="long-form">
          <h2>General information only</h2>
          <p>
            Ghar Energy Tools provides educational calculators and explanatory
            content. Results are estimates based entirely on the inputs and
            assumptions shown. They are not electrical, engineering, safety,
            structural, HVAC, financial, legal or tax advice.
          </p>
          <h2>No installation recommendation</h2>
          <p>
            Do not purchase, wire, size or install electrical equipment solely
            from a calculator result. Inverters, batteries, solar systems, air
            conditioners and EV chargers require product-specific checks and
            may require qualified installers or local approvals.
          </p>
          <h2>Changing prices and policies</h2>
          <p>
            Electricity tariffs, fuel costs, subsidies, taxes, product prices
            and eligibility rules can change. Unless a page explicitly provides
            a dated source, use the value from your own current bill, quote or
            official source.
          </p>
          <h2>No guaranteed savings</h2>
          <p>
            Actual energy use, generation, runtime, cost and savings can differ
            due to weather, equipment condition, occupant behaviour, power
            quality, installation, maintenance and other factors. No result is
            a guarantee of performance or return.
          </p>
        </article>
      </div>
    </section>
  );
}
