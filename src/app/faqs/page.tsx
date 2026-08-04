import type { Metadata } from "next";
import { BookOpenCheck, SearchCheck, ShieldCheck } from "lucide-react";
import { FaqDirectory } from "@/components/FaqDirectory";
import {
  buildFaqStructuredData,
  calculatorTitleBySlug,
  faqCategories,
  faqRegistry
} from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Home Energy Saving FAQs",
  description:
    "Explore 200 practical FAQs about electricity bills, appliances, cooling, backup power, rooftop solar and household energy saving.",
  alternates: { canonical: "/faqs" }
};

export default function FaqsPage() {
  const schema = JSON.stringify(buildFaqStructuredData(faqRegistry)).replace(
    /</g,
    "\\u003c"
  );
  const calculatorTitles = Object.fromEntries(calculatorTitleBySlug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />
      <section className="faq-hero">
        <div className="container faq-hero-grid">
          <div>
            <span className="eyebrow">{faqRegistry.length} practical answers</span>
            <h1>Home energy questions, answered clearly.</h1>
            <p>
              Search straightforward guidance on bills, appliances, cooling,
              batteries, solar and safer household energy decisions. No hidden
              tariffs and no guaranteed savings claims.
            </p>
          </div>
          <div className="faq-hero-notes" aria-label="FAQ principles">
            <div>
              <BookOpenCheck size={21} aria-hidden="true" />
              <span>Plain-language explanations</span>
            </div>
            <div>
              <SearchCheck size={21} aria-hidden="true" />
              <span>Searchable by question and topic</span>
            </div>
            <div>
              <ShieldCheck size={21} aria-hidden="true" />
              <span>Safety and limitation notes included</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-page-section">
        <div className="container">
          <div className="section-heading faq-section-heading">
            <div>
              <span className="eyebrow">Browse the knowledge base</span>
              <h2>Find the question that matches your home.</h2>
            </div>
            <p>
              Use your own bills, appliance labels and current official guidance
              for decisions involving changing rates, rules or equipment.
            </p>
          </div>
          <FaqDirectory
            faqs={faqRegistry}
            categories={faqCategories}
            calculatorTitles={calculatorTitles}
          />
        </div>
      </section>
    </>
  );
}
