import type { MetadataRoute } from "next";
import { categories, categoryHref } from "@/data/categories";
import { productHref, products } from "@/data/products";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/products/", priority: 0.9 },
    { path: "/about/", priority: 0.7 },
    { path: "/projects/", priority: 0.6 },
    { path: "/contact/", priority: 0.8 },
    { path: "/privacy-policy/", priority: 0.2 },
    { path: "/terms/", priority: 0.2 },
  ];
  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p.path), changeFrequency: "monthly" as const, priority: p.priority })),
    ...categories.map((c) => ({
      url: absoluteUrl(categoryHref(c.slug)),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [absoluteUrl(c.image)],
    })),
    ...products.map((p) => ({
      url: absoluteUrl(productHref(p)),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [absoluteUrl(p.image)],
    })),
  ];
}
