import { readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  getNextTheme,
  isNavigationItemActive,
  resolveThemePreference,
  themeInitialisationScript,
  themeStorageKey
} from "@/lib/ui";

describe("interface preferences", () => {
  it("resolves stored and system theme preferences", () => {
    expect(resolveThemePreference("dark", false)).toBe("dark");
    expect(resolveThemePreference("light", true)).toBe("light");
    expect(resolveThemePreference(null, true)).toBe("dark");
    expect(resolveThemePreference("unsupported", false)).toBe("light");
  });

  it("toggles between the two resolved themes", () => {
    expect(getNextTheme("light")).toBe("dark");
    expect(getNextTheme("dark")).toBe("light");
  });

  it("initialises the theme before paint and uses local storage", () => {
    expect(themeInitialisationScript).toContain(themeStorageKey);
    expect(themeInitialisationScript).toContain("prefers-color-scheme: dark");
    expect(themeInitialisationScript).toContain(
      "document.documentElement.dataset.theme"
    );
  });
});

describe("responsive navigation", () => {
  it("identifies exact and nested active routes", () => {
    expect(isNavigationItemActive("/", "/")).toBe(true);
    expect(isNavigationItemActive("/calculators", "/calculators")).toBe(true);
    expect(isNavigationItemActive("/calculators/example", "/calculators")).toBe(
      true
    );
    expect(isNavigationItemActive("/faqs", "/calculators")).toBe(false);
  });

  it("exposes accessible menu and theme controls", () => {
    const header = readFileSync("src/components/Header.tsx", "utf8");
    const toggle = readFileSync("src/components/ThemeToggle.tsx", "utf8");
    expect(header).toContain("aria-expanded={menuOpen}");
    expect(header).toContain('aria-controls="primary-navigation"');
    expect(header).toContain('aria-current={active ? "page" : undefined}');
    expect(header).toContain('event.key === "Escape"');
    expect(toggle).toContain('aria-label="Toggle dark and light mode"');
  });

  it("disables non-essential motion for reduced-motion users", () => {
    const styles = readFileSync("src/app/globals.css", "utf8");
    expect(styles).toContain("@media (prefers-reduced-motion: reduce)");
    expect(styles).toContain(".parallax-orb { animation: none; }");
  });
});

describe("registry-driven presentation", () => {
  it("derives homepage tool and FAQ counts from registries", () => {
    const homepage = readFileSync("src/app/page.tsx", "utf8");
    expect(homepage).toContain("calculatorRegistry.length");
    expect(homepage).toContain("faqRegistry.length");
    expect(homepage).toContain("featuredCalculators.slice");
  });

  it("uses a real route loading boundary for skeletons", () => {
    const loading = readFileSync("src/app/loading.tsx", "utf8");
    expect(loading).toContain("<Skeleton");
    expect(loading).not.toContain("setTimeout");
  });

  it("ships a site-specific social preview", () => {
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    expect(layout).toContain("`${siteUrl}/og.png`");
    expect(statSync("public/og.png").size).toBeGreaterThan(100_000);
  });
});
