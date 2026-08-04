"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { getNextTheme, themeStorageKey } from "@/lib/ui";

export function ThemeToggle() {
  const [announcement, setAnnouncement] = useState("");

  function toggleTheme() {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = getNextTheme(current);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    window.localStorage.setItem(themeStorageKey, next);
    setAnnouncement(`${next === "dark" ? "Dark" : "Light"} mode enabled`);
  }

  return (
    <>
      <button
        className="theme-toggle"
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle dark and light mode"
        title="Toggle colour theme"
      >
        <Sun className="theme-icon-light" size={18} aria-hidden="true" />
        <Moon className="theme-icon-dark" size={18} aria-hidden="true" />
      </button>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}
