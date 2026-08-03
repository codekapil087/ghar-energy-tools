import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Download,
  IndianRupee,
  LockKeyhole,
  Smartphone,
  Sparkles,
  Zap
} from "lucide-react";
import { CalculatorCard } from "@/components/CalculatorCard";
import { InstallAppButton } from "@/components/InstallAppButton";
import { calculatorRegistry, featuredCalculators } from "@/lib/registry";

const apkDownloadUrl =
  process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL ||
  "https://github.com/codekapil087/ghar-energy-tools/releases/latest/download/ghar-energy-tools.apk";

const faqs = [
  {
    question: "Are these calculators free?",
    answer:
      "Yes. Every calculator is free to use, with no account or payment required."
  },
  {
    question: "Do you collect my electricity or appliance data?",
    answer:
      "No. Calculations run locally in your browser. We do not upload or store the values you enter."
  },
  {
    question: "Why do the tools ask me to enter tariffs and policy values?",
    answer:
      "Electricity rates, equipment prices and benefits vary and can change. User-entered values keep the estimate transparent instead of hiding a guessed rate."
  },
  {
    question: "Can I use the result to buy or install equipment?",
    answer:
      "Use it for planning and comparison. Electrical, solar, battery and HVAC work should be confirmed by a qualified professional."
  }
];

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ghar Energy Tools",
    url:
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "http://localhost:3000",
    description:
      "Free home-energy calculators for Indian households."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">
              <Sparkles size={15} aria-hidden="true" />
              Smarter energy decisions, made simple
            </span>
            <h1>
              Make every <em>unit</em> count.
            </h1>
            <p>
              Free, practical calculators for electricity, solar, backup
              power, cooling and EV charging—built for Indian homes.
            </p>
            <div className="hero-actions">
              <Link className="button button-large" href="/calculators">
                Explore all calculators
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/methodology">
                See how calculations work
              </Link>
            </div>
            <div className="trust-inline">
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> No sign-up
              </span>
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> Your data stays private
              </span>
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> Always free
              </span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Illustration of home energy flow">
            <div className="sun-orb">
              <span />
            </div>
            <div className="energy-card">
              <div className="energy-card-top">
                <span>Your energy snapshot</span>
                <Zap size={18} aria-hidden="true" />
              </div>
              <div className="energy-value">
                <strong>₹8.00</strong>
                <span>example tariff / kWh</span>
              </div>
              <div className="energy-bars" aria-hidden="true">
                {[42, 64, 48, 82, 58, 72, 90].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="energy-card-bottom">
                <span>Use your own rates</span>
                <span className="live-dot">Browser-only</span>
              </div>
            </div>
            <div className="home-shape">
              <div className="home-roof" />
              <div className="home-body">
                <span className="home-window" />
                <span className="home-door" />
              </div>
            </div>
            <div className="float-chip float-chip-one">
              <IndianRupee size={17} />
              Bill estimates
            </div>
            <div className="float-chip float-chip-two">
              <LockKeyhole size={17} />
              Private by design
            </div>
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Popular calculators</span>
              <h2>Start with what matters at home</h2>
              <p>
                Enter your own usage and prices. Get a clear estimate in
                seconds.
              </p>
            </div>
            <Link href="/calculators" className="view-all">
              View all {calculatorRegistry.length} tools <ArrowRight size={17} />
            </Link>
          </div>
          <div className="tool-grid featured-grid">
            {featuredCalculators.slice(0, 6).map((calculator) => (
              <CalculatorCard
                key={calculator.slug}
                calculator={calculator}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section promise-section">
        <div className="container promise-grid">
          <div className="promise-copy">
            <span className="eyebrow">Numbers you can follow</span>
            <h2>No black box. No hidden guesses.</h2>
            <p>
              Home-energy choices are easier when the assumptions are visible.
              Every result shows its formula, inputs and important limitations.
            </p>
            <Link className="text-link text-link-dark" href="/methodology">
              Read our methodology <ChevronRight size={17} />
            </Link>
          </div>
          <div className="promise-list">
            <article>
              <span><Calculator size={22} /></span>
              <div>
                <h3>Transparent formulas</h3>
                <p>See exactly what drives your result.</p>
              </div>
            </article>
            <article>
              <span><IndianRupee size={22} /></span>
              <div>
                <h3>Your real rates</h3>
                <p>Use tariffs and prices from your own bills and quotes.</p>
              </div>
            </article>
            <article>
              <span><LockKeyhole size={22} /></span>
              <div>
                <h3>Private by default</h3>
                <p>Inputs stay in your browser and are never stored by us.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section app-section">
        <div className="container app-panel">
          <div className="app-copy">
            <span className="eyebrow">Free app · No app store needed</span>
            <h2>Use every calculator from your home screen.</h2>
            <p>
              Install the lightweight web app for automatic updates and offline
              access. Android users can also download our cryptographically
              signed APK from the official release.
            </p>
            <div className="app-actions">
              <InstallAppButton />
              <a
                className="button button-large button-outline"
                href={apkDownloadUrl}
                rel="noopener noreferrer"
              >
                <Download size={18} aria-hidden="true" />
                Download Android APK
              </a>
            </div>
            <p className="app-note">
              <LockKeyhole size={16} aria-hidden="true" />
              No login. Calculator inputs stay on your device.
            </p>
          </div>
          <div className="app-phone" aria-hidden="true">
            <div className="app-phone-screen">
              <span className="app-phone-icon">
                <Smartphone />
              </span>
              <strong>{calculatorRegistry.length} calculators</strong>
              <span>Ready at home or on the go</span>
              <div className="app-phone-bars">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section guide-section">
        <div className="container guide-card">
          <div className="guide-number">01</div>
          <div>
            <span className="eyebrow eyebrow-light">Practical guide</span>
            <h2>Before you buy solar, understand your bill.</h2>
            <p>
              A good solar decision starts with twelve months of consumption,
              your daytime load and an honest look at your roof.
            </p>
            <Link href="/guides/reduce-electricity-bill" className="button button-cream">
              Read the household energy guide
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="guide-illustration" aria-hidden="true">
            <div className="guide-sun" />
            <div className="guide-house">
              <span />
            </div>
            <div className="guide-rays" />
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">Good to know</span>
            <h2>Simple answers before you start</h2>
            <p>
              Our estimates are designed for informed planning, not a substitute
              for a site survey or professional advice.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">Ready when you are</span>
            <h2>One home. {calculatorRegistry.length} useful ways to understand its energy.</h2>
          </div>
          <Link className="button button-cream" href="/calculators">
            Find your calculator <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
