import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  buildFaqStructuredData,
  faqCategories,
  faqRegistry,
  filterFaqs
} from "@/lib/faqs";
import { calculatorRegistry } from "@/lib/registry";

describe("home energy FAQ registry", () => {
  it("contains exactly 200 FAQs with the required category allocation", () => {
    expect(faqRegistry).toHaveLength(200);

    for (const category of faqCategories) {
      expect(
        faqRegistry.filter((faq) => faq.category === category.slug)
      ).toHaveLength(category.count);
    }
  });

  it("provides unique, complete and ordered FAQ content", () => {
    const slugs = new Set(faqRegistry.map((faq) => faq.slug));
    const questions = new Set(
      faqRegistry.map((faq) => faq.question.trim().toLowerCase())
    );
    const sortOrders = new Set(faqRegistry.map((faq) => faq.sortOrder));

    expect(slugs.size).toBe(faqRegistry.length);
    expect(questions.size).toBe(faqRegistry.length);
    expect(sortOrders.size).toBe(faqRegistry.length);

    for (const faq of faqRegistry) {
      expect(faq.question.trim().length).toBeGreaterThan(10);
      expect(faq.answer.trim().length).toBeGreaterThan(50);
      expect(faq.keywords.length).toBeGreaterThanOrEqual(3);
      expect(faq.keywords.every((keyword) => keyword.trim().length > 1)).toBe(
        true
      );
      expect(faqCategories.some((item) => item.slug === faq.category)).toBe(
        true
      );
    }
  });

  it("keeps every answer within the 60 to 140 word policy", () => {
    for (const faq of faqRegistry) {
      const words = faq.answer.trim().split(/\s+/).length;
      expect(words, faq.slug).toBeGreaterThanOrEqual(60);
      expect(words, faq.slug).toBeLessThanOrEqual(140);
    }
  });

  it("links only to calculators that exist", () => {
    const calculatorSlugs = new Set(
      calculatorRegistry.map((calculator) => calculator.slug)
    );

    for (const faq of faqRegistry) {
      for (const slug of faq.relatedCalculatorSlugs ?? []) {
        expect(calculatorSlugs.has(slug), `${faq.slug}: ${slug}`).toBe(true);
      }
    }
  });

  it("searches questions, answers, keywords and category labels", () => {
    expect(filterFaqs(faqRegistry, "effective electricity tariff", "all"))
      .toEqual(expect.arrayContaining([
        expect.objectContaining({
          question: "How can I calculate the effective electricity tariff from my bill?"
        })
      ]));
    expect(filterFaqs(faqRegistry, "fixed charges separate", "all").length)
      .toBeGreaterThan(0);
    expect(filterFaqs(faqRegistry, "phantom power", "all").length)
      .toBeGreaterThan(0);
    expect(filterFaqs(faqRegistry, "Rooftop solar systems", "all").length)
      .toBeGreaterThanOrEqual(15);
  });

  it("combines query and category filters and supports an empty state", () => {
    expect(filterFaqs(faqRegistry, "", "solar")).toHaveLength(15);
    const payback = filterFaqs(faqRegistry, "payback", "solar");
    expect(payback.length).toBeGreaterThan(0);
    expect(payback.every((faq) => faq.category === "solar")).toBe(true);
    expect(
      filterFaqs(faqRegistry, "no-such-household-energy-question-xyz", "all")
    ).toHaveLength(0);
  });

  it("builds structured data from the same visible questions and answers", () => {
    const schema = buildFaqStructuredData(faqRegistry);
    expect(schema.mainEntity).toHaveLength(faqRegistry.length);
    expect(schema.mainEntity[0]).toEqual({
      "@type": "Question",
      name: faqRegistry[0].question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faqRegistry[0].answer
      }
    });
  });

  it("derives the displayed count from the registry", () => {
    const page = readFileSync("src/app/faqs/page.tsx", "utf8");
    expect(page).toContain("{faqRegistry.length} practical answers");
  });
});
