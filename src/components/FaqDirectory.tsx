"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronsDown,
  ChevronsUp,
  Search,
  ShieldAlert,
  RotateCcw
} from "lucide-react";
import type { FaqCategorySlug, FaqDefinition } from "@/lib/faqs";

type CategoryOption = {
  slug: FaqCategorySlug;
  label: string;
  count: number;
};

export function FaqDirectory({
  faqs,
  categories,
  calculatorTitles
}: {
  faqs: FaqDefinition[];
  categories: readonly CategoryOption[];
  calculatorTitles: Record<string, string>;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategorySlug | "all">("all");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase();
    const categoryLabels = new Map(
      categories.map((item) => [item.slug, item.label])
    );
    return faqs.filter((faq) => {
      const matchesCategory = category === "all" || faq.category === category;
      const matchesQuery =
        !normalisedQuery ||
        [
          faq.question,
          faq.answer,
          categoryLabels.get(faq.category) ?? "",
          ...faq.keywords
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalisedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [categories, category, faqs, query]);
  const allVisibleExpanded =
    filtered.length > 0 && filtered.every((faq) => expanded.has(faq.slug));
  const hasFilters = category !== "all" || query.trim().length > 0;

  function toggleFaq(slug: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  function toggleAllVisible() {
    setExpanded((current) => {
      const next = new Set(current);
      for (const faq of filtered) {
        if (allVisibleExpanded) next.delete(faq.slug);
        else next.add(faq.slug);
      }
      return next;
    });
  }

  return (
    <div className="faq-directory">
      <div className="faq-controls">
        <label className="faq-search">
          <span className="faq-search-label">Search energy FAQs</span>
          <span className="faq-search-input">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Search questions, answers or topics"
            />
          </span>
        </label>
        <div className="faq-category-list" aria-label="Filter FAQs by category">
          <button
            type="button"
            className={category === "all" ? "active" : ""}
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
          >
            All <span>{faqs.length}</span>
          </button>
          {categories.map((item) => (
            <button
              type="button"
              className={category === item.slug ? "active" : ""}
              aria-pressed={category === item.slug}
              onClick={() => setCategory(item.slug)}
              key={item.slug}
            >
              {item.label} <span>{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="faq-results-bar">
        <p aria-live="polite" aria-atomic="true">
          Showing {filtered.length} of {faqs.length} FAQs
        </p>
        <button
          type="button"
          className="faq-expand-button"
          onClick={toggleAllVisible}
          disabled={filtered.length === 0}
        >
          {allVisibleExpanded ? (
            <ChevronsUp size={17} aria-hidden="true" />
          ) : (
            <ChevronsDown size={17} aria-hidden="true" />
          )}
          {allVisibleExpanded ? "Collapse visible" : "Expand visible"}
        </button>
        {hasFilters && (
          <button
            type="button"
            className="faq-expand-button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
          >
            <RotateCcw size={16} aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="faq-empty" role="status">
          <h2>No matching questions</h2>
          <p>Try a shorter search or choose another category.</p>
        </div>
      ) : (
        <div className="faq-list">
          {filtered.map((faq) => {
            const isExpanded = expanded.has(faq.slug);
            const categoryLabel =
              categories.find((item) => item.slug === faq.category)?.label ??
              faq.category;
            return (
              <article className="faq-item" id={faq.slug} key={faq.slug}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isExpanded}
                  aria-controls={`faq-answer-${faq.slug}`}
                  onClick={() => toggleFaq(faq.slug)}
                >
                  <span>
                    <small>{categoryLabel}</small>
                    <strong>{faq.question}</strong>
                  </span>
                  <ChevronDown size={21} aria-hidden="true" />
                </button>
                <div
                  className="faq-answer"
                  id={`faq-answer-${faq.slug}`}
                  hidden={!isExpanded}
                >
                  <p>{faq.answer}</p>
                  {faq.safetyNotice && (
                    <div className="faq-safety-note">
                      <ShieldAlert size={18} aria-hidden="true" />
                      <span>{faq.safetyNotice}</span>
                    </div>
                  )}
                  {faq.relatedCalculatorSlugs?.length ? (
                    <div className="faq-related-tools">
                      <span>Related calculator</span>
                      {faq.relatedCalculatorSlugs.map((slug) => (
                        <Link href={`/tools/${slug}`} key={slug}>
                          {calculatorTitles[slug] ?? slug}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
