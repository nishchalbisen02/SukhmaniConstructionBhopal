import type { MetadataRoute } from "next";
import { SITE_URL, localePath } from "@/lib/site";
import { AREA_PAGES, COST_PAGES, SERVICE_PAGES } from "@/content/seo-pages";

const PAGES: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/packages", priority: 0.95, freq: "monthly" },
  { path: "/designs", priority: 0.9, freq: "weekly" },
  { path: "/cost-calculator", priority: 0.9, freq: "monthly" },
  { path: "/privacy", priority: 0.2, freq: "yearly" },
  ...SERVICE_PAGES.map((p) => ({ path: `/services/${p.slug}`, priority: 0.85, freq: "monthly" as const })),
  ...AREA_PAGES.map((p) => ({ path: `/areas/${p.slug}`, priority: 0.8, freq: "monthly" as const })),
  ...COST_PAGES.map((p) => ({ path: `/cost/${p.slug}`, priority: 0.8, freq: "monthly" as const })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.flatMap((p) =>
    (["en", "hi"] as const).map((lang) => ({
      url: `${SITE_URL}${localePath(lang, p.path)}`,
      lastModified,
      changeFrequency: p.freq,
      priority: lang === "en" ? p.priority : Math.max(0.1, p.priority - 0.1),
      alternates: {
        languages: {
          "en-IN": `${SITE_URL}${localePath("en", p.path)}`,
          "hi-IN": `${SITE_URL}${localePath("hi", p.path)}`,
        },
      },
    })),
  );
}
