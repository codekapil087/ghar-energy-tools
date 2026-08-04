import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpenCheck, CheckCircle2, ShieldCheck, WifiOff } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { CalculatorExperience } from "@/components/CalculatorExperience";
import { ToolIcon } from "@/components/ToolIcon";
import {
  calculatorRegistry,
  getCalculator
} from "@/lib/registry";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return calculatorRegistry.map((calculator) => ({
    slug: calculator.slug
  }));
}

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator) return {};
  return {
    title: calculator.title,
    description: calculator.description,
    alternates: { canonical: `/tools/${calculator.slug}` }
  };
}

export default async function CalculatorPage({ params }: PageProps) {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator) notFound();

  const related = calculatorRegistry
    .filter(
      (item) =>
        item.slug !== calculator.slug && item.category === calculator.category
    )
    .slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calculator.title,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: calculator.description
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="tool-page-hero">
        <div className="container">
          <Link href="/calculators" className="back-link">
            <ArrowLeft size={16} /> All calculators
          </Link>
          <div className="tool-title-row">
            <span className="tool-title-icon">
              <ToolIcon name={calculator.icon} />
            </span>
            <div>
              <span className="eyebrow">{calculator.category}</span>
              <h1>{calculator.title}</h1>
              <p>{calculator.intro}</p>
              <div className="tool-hero-badges" aria-label="Calculator features">
                <span><CheckCircle2 size={15} aria-hidden="true" /> Formula shown</span>
                <span><ShieldCheck size={15} aria-hidden="true" /> Browser-only inputs</span>
                <span><WifiOff size={15} aria-hidden="true" /> Offline ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="calculator-section">
        <div className="container">
          <CalculatorExperience calculator={calculator} />
          <AdSlot />
        </div>
      </section>

      <section className="section method-section">
        <div className="container content-two-column">
          <article className="article-card">
            <span className="article-icon">
              <BookOpenCheck size={22} />
            </span>
            <span className="eyebrow">How this estimate works</span>
            <h2>A simple formula, visible assumptions</h2>
            <p>{calculator.formulaNote}</p>
            <p>
              The result updates in your browser as you change an input. It is a
              planning estimate, so compare it with real bills, product
              specifications and a qualified professional&apos;s assessment.
            </p>
            <Link href="/methodology" className="text-link text-link-dark">
              Read the full methodology <ArrowRight size={16} />
            </Link>
          </article>
          <article className="article-card article-card-tint">
            <span className="eyebrow">A better input gives a better result</span>
            <h2>Before you calculate</h2>
            <ul className="check-list">
              <li>Use a recent electricity bill or equipment nameplate.</li>
              <li>Enter prices and tariffs that apply to your household.</li>
              <li>Keep notes from installers or manufacturers nearby.</li>
              <li>Recalculate when your usage pattern changes.</li>
            </ul>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Keep exploring</span>
                <h2>Related {calculator.category.toLowerCase()} tools</h2>
              </div>
            </div>
            <div className="related-links">
              {related.map((item) => (
                <Link key={item.slug} href={`/tools/${item.slug}`}>
                  <ToolIcon name={item.icon} />
                  <span>{item.shortTitle}</span>
                  <ArrowRight size={17} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
