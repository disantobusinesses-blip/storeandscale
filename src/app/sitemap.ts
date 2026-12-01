import type { MetadataRoute } from "next";

const SITE = "https://storeandscale.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/shopify-stores`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/websites`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/scale`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/work`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/quote`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
