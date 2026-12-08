import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://jfzepeda.com";
  const today = new Date().toISOString();

  return [
    { url: base, lastModified: today, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/#work`, lastModified: today, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/#about`, lastModified: today, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/#contact`, lastModified: today, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/overtree/politica`, lastModified: "2026-12-08", changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/overtree/terminos`, lastModified: "2026-12-08", changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/atril/politica`, lastModified: "2026-12-08", changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/atril/terminos`, lastModified: "2026-12-08", changeFrequency: "yearly", priority: 0.3 },
  ];
}
