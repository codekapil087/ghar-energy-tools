export type ResolvedTheme = "light" | "dark";

export const themeStorageKey = "ghar-energy-theme";

export function resolveThemePreference(
  storedPreference: string | null,
  prefersDark: boolean
): ResolvedTheme {
  if (storedPreference === "light" || storedPreference === "dark") {
    return storedPreference;
  }

  return prefersDark ? "dark" : "light";
}

export function getNextTheme(currentTheme: ResolvedTheme): ResolvedTheme {
  return currentTheme === "dark" ? "light" : "dark";
}

export function isNavigationItemActive(pathname: string, href: string) {
  if (href === "/") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export const themeInitialisationScript = `(() => {
  try {
    const stored = window.localStorage.getItem("${themeStorageKey}");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (_) {
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "light";
  }
})();`;
