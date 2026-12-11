import type { MetadataRoute } from "next";
import { LOCATIONS, SITE, TREATMENTS } from "@/data/spaData";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("", 1, "weekly"),
    page("/treatments", 0.9, "weekly"),
    ...TREATMENTS.map((t) => page(`/treatments/${t.slug}`, 0.8)),
    page("/locations", 0.9),
    ...LOCATIONS.map((l) => page(`/locations/${l.slug}`, 0.85)),
    page("/packages", 0.8),
    page("/gallery", 0.6),
    page("/about", 0.6),
    page("/contact", 0.8),
    page("/faq", 0.6),
  ];
}
