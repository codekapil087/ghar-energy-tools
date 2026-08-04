import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { calculatorRegistry } from "@/lib/registry";
import { faqRegistry } from "@/lib/faqs";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <BrandMark />
            <span>Ghar Energy Tools</span>
          </Link>
          <p>
            {calculatorRegistry.length} practical calculators and {faqRegistry.length}
            {" "}plain-language answers for better household energy decisions.
          </p>
          <div className="footer-trust">
            <span>No account</span>
            <span>Works offline</span>
            <span>Private by design</span>
          </div>
        </div>
        <div>
          <h2>Tools</h2>
          <Link href="/calculators">All calculators</Link>
          <Link href="/tools/electricity-bill">Electricity bill</Link>
          <Link href="/tools/solar-system-size">Solar sizing</Link>
          <Link href="/tools/inverter-va">Inverter sizing</Link>
        </div>
        <div>
          <h2>Learn</h2>
          <Link href="/faqs">Energy FAQs</Link>
          <Link href="/guides/reduce-electricity-bill">Energy-saving guide</Link>
          <Link href="/download">Install the app</Link>
          <Link href="/methodology">Methodology</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h2>Legal</h2>
          <Link href="/privacy">Privacy</Link>
          <Link href="/disclaimer">Disclaimer</Link>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} Ghar Energy Tools</span>
        <span>Made for informed household decisions in India.</span>
      </div>
    </footer>
  );
}
