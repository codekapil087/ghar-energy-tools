import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Download,
  IndianRupee,
  Leaf,
  LockKeyhole,
  MousePointer2,
  PlugZap,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SunMedium,
  WifiOff,
  Zap
} from "lucide-react";
import { CalculatorCard } from "@/components/CalculatorCard";
import { InstallAppButton } from "@/components/InstallAppButton";
import { faqRegistry } from "@/lib/faqs";
import { calculatorRegistry, featuredCalculators } from "@/lib/registry";

const apkDownloadUrl =
  process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL ||
  "https://github.com/codekapil087/ghar-energy-tools/releases/latest/download/ghar-energy-tools.apk";

const homeFaqs = faqRegistry.slice(0, 4);

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ghar Energy Tools",
    url:
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "http://localhost:3000",
    description: "Free home-energy calculators for Indian households."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <section className="hero solar-mesh">
        <div className="parallax-orb parallax-orb-one" aria-hidden="true" />
        <div className="parallax-orb parallax-orb-two" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">
              <Sparkles size={15} aria-hidden="true" />
              Clear numbers for everyday energy choices
            </span>
            <h1>
              Understand your home. <em>Use energy better.</em>
            </h1>
            <p>
              Practical calculators for bills, appliances, solar, backup power,
              cooling and EV charging—built for Indian households and powered by
              the values you enter.
            </p>
            <div className="hero-actions">
              <Link className="button button-large" href="/calculators">
                Explore {calculatorRegistry.length} calculators
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/faqs">
                Browse {faqRegistry.length} energy answers
              </Link>
            </div>
            <div className="trust-inline" aria-label="Service principles">
              <span><CheckCircle2 size={16} aria-hidden="true" /> No sign-up</span>
              <span><CheckCircle2 size={16} aria-hidden="true" /> Browser-only inputs</span>
              <span><CheckCircle2 size={16} aria-hidden="true" /> Offline ready</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="A stylised home energy dashboard">
            <div className="hero-energy-glow" aria-hidden="true" />
            <div className="energy-card glass-panel">
              <div className="energy-card-top">
                <span>Your energy workspace</span>
                <Zap size={18} aria-hidden="true" />
              </div>
              <div className="energy-value">
                <strong>{calculatorRegistry.length}</strong>
                <span>working calculators</span>
              </div>
              <div className="energy-bars" aria-hidden="true">
                {[42, 64, 48, 82, 58, 72, 90].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="energy-card-bottom">
                <span>Use your own rates</span>
                <span className="live-dot">Private</span>
              </div>
            </div>
            <div className="isometric-home" aria-hidden="true">
              <span className="iso-roof"><i /></span>
              <span className="iso-wall iso-wall-front"><i /></span>
              <span className="iso-wall iso-wall-side" />
              <span className="iso-solar"><i /><i /><i /></span>
            </div>
            <div className="float-chip float-chip-one">
              <SunMedium size={17} aria-hidden="true" /> Solar planning
            </div>
            <div className="float-chip float-chip-two">
              <LockKeyhole size={17} aria-hidden="true" /> Private by design
            </div>
          </div>
        </div>

        <div className="container hero-metrics" aria-label="Ghar Energy Tools at a glance">
          <div><strong>{calculatorRegistry.length}</strong><span>working tools</span></div>
          <div><strong>{faqRegistry.length}</strong><span>practical FAQs</span></div>
          <div><strong>0</strong><span>accounts required</span></div>
          <div><strong>Offline</strong><span>PWA access</span></div>
        </div>
      </section>

      <Link className="floating-action" href="/calculators" aria-label="Browse all calculators">
        <Calculator size={19} aria-hidden="true" />
        <span>Browse tools</span>
      </Link>

      <section className="section featured-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Popular calculators</span>
              <h2>A useful starting point for every room.</h2>
              <p>Choose a tool, replace the example values, and see every assumption.</p>
            </div>
            <Link href="/calculators" className="view-all">
              View the complete library <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="tool-grid featured-grid bento-tool-grid">
            {featuredCalculators.slice(0, 6).map((calculator, index) => (
              <CalculatorCard
                key={calculator.slug}
                calculator={calculator}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section promise-section">
        <div className="container">
          <div className="section-heading promise-heading">
            <div>
              <span className="eyebrow">Designed for confident decisions</span>
              <h2>Useful answers without the black box.</h2>
            </div>
            <p>Each layer of the experience is designed to keep the important numbers understandable.</p>
          </div>
          <div className="principle-bento">
            <article className="principle-card principle-card-large clay-card">
              <span className="principle-icon"><Calculator size={25} aria-hidden="true" /></span>
              <span className="eyebrow">Transparent by default</span>
              <h3>Formulas, units and limitations stay beside the result.</h3>
              <p>Change one input at a time and see exactly what drives the estimate.</p>
              <Link href="/methodology" className="text-link text-link-dark">
                Read our methodology <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
            <article className="principle-card glass-panel">
              <span className="principle-icon"><IndianRupee size={23} aria-hidden="true" /></span>
              <h3>Your rates, not ours</h3>
              <p>Enter current values from your bill, appliance label or verified quote.</p>
            </article>
            <article className="principle-card glass-panel">
              <span className="principle-icon"><ShieldCheck size={23} aria-hidden="true" /></span>
              <h3>Private calculations</h3>
              <p>Your calculator inputs remain in your browser and are not uploaded.</p>
            </article>
            <article className="principle-card principle-card-wide duotone-card">
              <div>
                <span className="eyebrow">Built to travel</span>
                <h3>Keep your tools nearby, even when the connection is unreliable.</h3>
              </div>
              <div className="duotone-orbit" aria-hidden="true">
                <WifiOff size={28} />
                <span><PlugZap size={20} /></span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section how-section">
        <div className="container split-section">
          <div className="split-copy">
            <span className="eyebrow">Three calm steps</span>
            <h2>From a label or bill to a clearer estimate.</h2>
            <p>No account, questionnaire or hidden data collection stands between you and the result.</p>
          </div>
          <ol className="process-list">
            <li><span>01</span><div><MousePointer2 size={20} aria-hidden="true" /><h3>Pick a tool</h3><p>Search by appliance, decision or energy topic.</p></div></li>
            <li><span>02</span><div><PlugZap size={20} aria-hidden="true" /><h3>Enter your values</h3><p>Use the details that apply to your household.</p></div></li>
            <li><span>03</span><div><Leaf size={20} aria-hidden="true" /><h3>Review the assumptions</h3><p>Compare the estimate with real bills and professional advice.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section app-section">
        <div className="container app-panel solar-mesh-dark">
          <div className="app-copy">
            <span className="eyebrow">Free app · No app store needed</span>
            <h2>Your calculator shelf, available from the home screen.</h2>
            <p>
              Install the lightweight PWA for offline access and automatic updates.
              Android users can also download the signed APK from the official release.
            </p>
            <div className="app-actions">
              <InstallAppButton />
              <a className="button button-large button-outline" href={apkDownloadUrl} rel="noopener noreferrer">
                <Download size={18} aria-hidden="true" /> Download Android APK
              </a>
            </div>
            <p className="app-note"><LockKeyhole size={16} aria-hidden="true" /> No login. Inputs stay on your device.</p>
          </div>
          <div className="app-phone" aria-hidden="true">
            <div className="app-phone-screen">
              <span className="app-phone-icon"><Smartphone /></span>
              <strong>{calculatorRegistry.length} calculators</strong>
              <span>Ready at home or on the go</span>
              <div className="app-phone-bars"><i /><i /><i /></div>
              <span className="battery-chip"><BatteryCharging size={16} /> Offline ready</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section home-faq-section">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">A growing energy handbook</span>
            <h2>{faqRegistry.length} clear answers for the questions behind the numbers.</h2>
            <p>Explore practical guidance on bills, appliances, batteries, cooling, solar and safety.</p>
            <Link className="button button-large" href="/faqs">
              Explore every FAQ <BookOpenCheck size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="faq-list home-faq-list">
            {homeFaqs.map((faq, index) => (
              <details key={faq.slug} open={index === 0}>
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
            <h2>Make the next household energy decision easier to explain.</h2>
          </div>
          <Link className="button button-cream" href="/calculators">
            Find your calculator <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
