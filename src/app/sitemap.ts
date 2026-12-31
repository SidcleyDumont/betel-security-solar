import type { MetadataRoute } from "next";
import { paginas } from "@/content/paginas";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...Object.values(paginas).map((p) => ({ url: `${siteUrl}${p.href}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
