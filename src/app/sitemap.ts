import type { MetadataRoute } from "next";
import { calculatorRegistry } from "@/lib/registry";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000";
  const staticRoutes = [
    "",
    "/calculators",
    "/faqs",
    "/methodology",
    "/about",
    "/privacy",
    "/disclaimer",
    "/contact",
    "/guides/reduce-electricity-bill"
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date("2026-08-04"),
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7
    })),
    ...calculatorRegistry.map((calculator) => ({
      url: `${base}/tools/${calculator.slug}`,
      lastModified: new Date("2026-08-04"),
      changeFrequency: "monthly" as const,
      priority: 0.8
    }))
  ];
}
