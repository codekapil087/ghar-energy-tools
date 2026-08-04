"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { isNavigationItemActive } from "@/lib/ui";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  { href: "/calculators", label: "Calculators" },
  { href: "/faqs", label: "Energy FAQs" },
  { href: "/guides/reduce-electricity-bill", label: "Guides" },
  { href: "/methodology", label: "How it works" },
  { href: "/download", label: "Install app" }
] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <div className="container header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Ghar Energy Tools home"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark />
          <span>Ghar Energy Tools</span>
        </Link>

        <nav
          className={menuOpen ? "desktop-nav nav-open" : "desktop-nav"}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => {
            const active = isNavigationItemActive(pathname, item.href);
            return (
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Link href="/calculators" className="button button-small header-cta">
            Explore tools <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
