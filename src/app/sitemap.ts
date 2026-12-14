import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";

const SITE = "https://storeandscale.com";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/shopify-stores`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/websites`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/scale`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/work`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/quote`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/contact`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.updated_at || p.published_at, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
