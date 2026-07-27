import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Understand and Reduce Your Electricity Bill",
  description:
    "A practical India-first guide to reading household electricity use, finding high-impact loads and evaluating solar or backup options."
};

export default function EnergyGuidePage() {
  return (
    <section className="page-section guide-page">
      <div className="container prose-page">
        <div className="page-intro page-intro-wide">
          <span className="eyebrow">Household energy guide</span>
          <h1>Understand your bill before you try to reduce it.</h1>
          <p>
            A practical five-step audit for finding the loads, habits and
            equipment choices that shape your monthly electricity spend.
          </p>
          <div className="article-meta">
            <span>10 minute read</span>
            <span>Reviewed 27 July 2026</span>
          </div>
        </div>

        <article className="long-form guide-content">
          <p className="lead">
            The fastest way to improve a household electricity bill is not to
            chase every small appliance. First understand the number of units
            you use, when you use them and which loads run for the longest.
          </p>

          <h2>1. Start with twelve months of bills</h2>
          <p>
            Collect as many recent bills as you can and record billed units,
            billing days and total amount. A single summer bill can exaggerate
            cooling use, while a winter bill may hide it. Twelve months reveal
            seasonality and give a fairer baseline for solar or efficiency
            decisions.
          </p>
          <p>
            Calculate an effective tariff by dividing the charges you want to
            model by billed units. Keep fixed charges separate if you expect
            them to remain even after reducing consumption. A slab-based bill
            may not fall in a perfectly straight line, so treat a blended rate
            as a planning shortcut.
          </p>
          <Link href="/tools/electricity-bill" className="inline-tool">
            Estimate your monthly bill <ArrowRight size={16} />
          </Link>

          <h2>2. Find the loads that combine power and time</h2>
          <p>
            Energy is power multiplied by time. A high-power appliance used for
            a few minutes may consume less than a modest load that runs all day.
            For example, compare the label wattage and daily operating hours of
            air conditioners, water heaters, pumps, refrigerators, fans and
            entertainment equipment.
          </p>
          <p>
            Start with the five devices that are used most often or have the
            highest power rating. For cycling equipment, the label wattage is a
            ceiling rather than a constant draw. Use a plug-in energy meter or a
            manufacturer&apos;s seasonal consumption figure when available.
          </p>
          <Link href="/tools/appliance-cost" className="inline-tool">
            Compare an appliance cost <ArrowRight size={16} />
          </Link>

          <div className="check-panel">
            <h3>A useful first audit</h3>
            {[
              "Write down monthly billed units, not only the rupee total.",
              "Note appliance watts and realistic hours of use.",
              "Separate summer cooling from year-round base load.",
              "Check pumps, heaters and old refrigerators before small chargers.",
              "Repeat the audit after a major appliance or occupancy change."
            ].map((item) => (
              <p key={item}>
                <CheckCircle2 size={16} /> {item}
              </p>
            ))}
          </div>

          <h2>3. Improve operation before replacing equipment</h2>
          <p>
            Settings and maintenance can change consumption without a new
            purchase. Keep AC filters clean, reduce unnecessary heat gain,
            operate water heaters only as long as needed, repair leaking hot
            water, and avoid running pumps against avoidable restrictions.
            Behaviour changes should still preserve comfort, health and safety.
          </p>
          <p>
            When replacement is due, compare the annual energy implication—not
            only the purchase price. Use realistic hours, local tariff and the
            way the equipment will actually operate in your home.
          </p>

          <h2>4. Size backup power for essential loads</h2>
          <p>
            An inverter is not an electricity source. It converts and manages
            stored energy, while the battery determines much of the available
            runtime. List only the loads that must continue during an outage,
            allow for motor starting surge, and decide how deeply the battery
            may be discharged.
          </p>
          <p>
            Oversizing raises purchase cost; undersizing can cause trips,
            shortened battery life or disappointing runtime. Use both inverter
            VA and battery capacity estimates, then verify product limits,
            protection, ventilation and wiring with a qualified installer.
          </p>
          <div className="inline-links">
            <Link href="/tools/inverter-va">Size an inverter</Link>
            <Link href="/tools/battery-capacity">Size a battery</Link>
            <Link href="/tools/battery-backup">Estimate runtime</Link>
          </div>

          <h2>5. Evaluate solar against daytime demand and roof reality</h2>
          <p>
            Monthly units are a helpful starting point, but solar value also
            depends on when energy is used, roof shade, orientation, usable
            area, equipment quality, local rules and the commercial terms of
            the installation. Ask an installer for the production assumptions
            behind a quote and compare them with a simple independent estimate.
          </p>
          <p>
            Treat savings as a scenario, not a promise. A simple payback can be
            useful for comparing quotes on the same assumptions, but it does not
            capture financing, degradation, maintenance, component replacement
            or future tariff changes.
          </p>
          <div className="inline-links">
            <Link href="/tools/solar-system-size">Estimate solar size</Link>
            <Link href="/tools/rooftop-solar-area">Check roof capacity</Link>
            <Link href="/tools/solar-payback">Estimate payback</Link>
          </div>

          <h2>Make one change, then measure</h2>
          <p>
            The most reliable household energy plan is iterative. Choose one
            meaningful change, compare similar billing periods, and verify that
            comfort and safety remain acceptable. If the result does not match
            your estimate, revisit the operating hours and cycling assumptions
            before buying more equipment.
          </p>
        </article>

        <div className="next-banner">
          <div>
            <span className="eyebrow eyebrow-light">Put the guide to work</span>
            <h2>Use your latest bill in a free calculator.</h2>
          </div>
          <Link href="/calculators" className="button button-cream">
            Browse all tools <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
