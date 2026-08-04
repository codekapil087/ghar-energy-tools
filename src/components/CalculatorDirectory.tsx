"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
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

  const hasFilters = category !== "All" || query.trim().length > 0;

  return (
    <>
      <div className="directory-controls" aria-label="Calculator search and filters">
        <label className="directory-search-label">
          <span>Search the tool library</span>
          <span className="search-box">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder="Try solar, fan, bill or battery"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </span>
        </label>
        <div className="filter-group">
          <span className="filter-label">Filter by category</span>
          <div className="filter-row" aria-label="Filter calculators by category">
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
      </div>
      <div className="directory-status-row">
        <p className="directory-count" aria-live="polite" aria-atomic="true">
          Showing <strong>{filtered.length}</strong> of {calculators.length} working tools
        </p>
        {hasFilters && (
          <button
            type="button"
            className="clear-filters"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            <RotateCcw size={15} aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>
      <div className="tool-grid">
        {filtered.map((calculator, index) => (
          <CalculatorCard
            key={calculator.slug}
            calculator={calculator}
            priority={index === 0 && !hasFilters}
          />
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
