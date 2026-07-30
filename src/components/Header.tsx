import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Ghar Energy Tools home">
          <BrandMark />
          <span>Ghar Energy Tools</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/calculators">Calculators</Link>
          <Link href="/guides/reduce-electricity-bill">Guides</Link>
          <Link href="/methodology">How it works</Link>
          <Link href="/download">Install app</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link href="/calculators" className="button button-small">
          Explore tools
        </Link>
      </div>
    </header>
  );
}
