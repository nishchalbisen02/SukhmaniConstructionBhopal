import type { MetadataRoute } from "next";
import { SITE_URL, localePath } from "@/lib/site";

const PAGES: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/packages", priority: 0.95, freq: "monthly" },
  { path: "/designs", priority: 0.9, freq: "weekly" },
  { path: "/cost-calculator", priority: 0.9, freq: "monthly" },
  { path: "/privacy", priority: 0.2, freq: "yearly" },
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
