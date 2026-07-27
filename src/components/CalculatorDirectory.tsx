"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { CalculatorDefinition } from "@/lib/types";
import { calculatorCategories } from "@/lib/registry";
import { CalculatorCard } from "./CalculatorCard";

export function CalculatorDirectory({
  calculators
}: {
  calculators: CalculatorDefinition[];
}) {
  const [category, setCategory] = useState<(typeof calculatorCategories)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return calculators.filter((calculator) => {
      const categoryMatches =
        category === "All" || calculator.category === category;
      const searchMatches =
        !term ||
        calculator.title.toLowerCase().includes(term) ||
        calculator.description.toLowerCase().includes(term) ||
        calculator.category.toLowerCase().includes(term);
      return categoryMatches && searchMatches;
    });
  }, [calculators, category, query]);

  return (
    <>
      <div className="directory-controls">
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search calculators</span>
          <input
            type="search"
            placeholder="Search calculators"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="filter-row" aria-label="Filter by category">
          {calculatorCategories.map((item) => (
            <button
              key={item}
              type="button"
              className={item === category ? "filter-active" : ""}
              onClick={() => setCategory(item)}
              aria-pressed={item === category}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p className="directory-count" aria-live="polite">
        Showing {filtered.length} of {calculators.length} tools
      </p>
      <div className="tool-grid">
        {filtered.map((calculator) => (
          <CalculatorCard key={calculator.slug} calculator={calculator} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state">
          <h2>No matching calculators</h2>
          <p>Try a broader search or choose another category.</p>
        </div>
      )}
    </>
  );
}
