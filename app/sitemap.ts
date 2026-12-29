import type { MetadataRoute } from "next";
import { articles } from "@/lib/content/diario";
import { absoluteUrl, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((page) => ({
      url: absoluteUrl(page.path),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/diario/${article.slug}`),
      lastModified: article.date,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
