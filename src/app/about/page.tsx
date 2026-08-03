import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Ghar Energy Tools exists and the principles behind its free India-first household energy calculators."
};

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container prose-page">
        <div className="page-intro">
          <span className="eyebrow">About Ghar Energy Tools</span>
          <h1>Better questions before bigger purchases.</h1>
          <p>
            We help Indian households turn bills, appliance labels and vendor
            quotes into understandable energy decisions.
          </p>
        </div>
        <article className="long-form">
          <h2>Why this site exists</h2>
          <p>
            A solar proposal, inverter recommendation or efficient-appliance
            claim can contain enough numbers to feel convincing without being
            easy to check. Ghar Energy Tools gives households a neutral place
            to reproduce the basic arithmetic using their own inputs.
          </p>
          <p>
            The site is maintained as a focused collection of useful
            calculators and practical explainers. We do not mass-produce thin
            location pages, publish invented savings stories or pretend that
            one estimate fits every home.
          </p>
          <h2>Our operating principles</h2>
          <ul>
            <li>Keep core tools free and usable without an account.</li>
            <li>Run calculations locally so household inputs stay private.</li>
            <li>Show formulas, assumptions, units and meaningful limitations.</li>
            <li>Prefer user-entered changing values over guessed live data.</li>
            <li>Separate advertising from forms, results and navigation.</li>
          </ul>
          <h2>How the site may earn revenue</h2>
          <p>
            Ghar Energy Tools may display clearly labelled advertising after
            the site and ad account are approved. Advertising does not alter
            formulas or determine which result is shown. We may later test
            relevant affiliate links or installer enquiries, and those
            relationships will be disclosed where they appear.
          </p>
          <h2>Editorial responsibility</h2>
          <p>
            The project owner is responsible for the calculators and original
            explanatory content. When a result informs an electrical,
            structural, HVAC or financial decision, visitors should verify it
            with a qualified professional.
          </p>
        </article>
        <div className="next-banner">
          <div>
            <span className="eyebrow eyebrow-light">Explore the library</span>
            <h2>Twenty-three tools, one transparent approach.</h2>
          </div>
          <Link href="/calculators" className="button button-cream">
            View calculators <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
