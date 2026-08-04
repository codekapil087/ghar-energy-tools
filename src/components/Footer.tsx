import Link from "next/link";
import { BrandMark } from "./BrandMark";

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
            Clear, practical home-energy calculators for India. Free to use,
            private by design.
          </p>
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
        <span>Made for informed household decisions.</span>
      </div>
    </footer>
  );
}
