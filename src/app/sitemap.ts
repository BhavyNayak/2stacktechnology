import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { services } from "@/data/services";
import { articles } from "@/data/insights";

const SITE_UPDATED = new Date("2026-12-22");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", lastModified = SITE_UPDATED) => ({
    url: absoluteUrl(path), lastModified, changeFrequency, priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/work", 0.7),
    page("/about", 0.6),
    page("/insights", 0.7, "weekly"),
    ...articles.map((a) => page(`/insights/${a.slug}`, 0.6, "yearly", new Date(a.date))),
    page("/contact", 0.8),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
