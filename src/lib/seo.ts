import type { Metadata } from "next";

export const SITE = "https://storeandscale.com";
const BRAND = "Store & Scale";
const OG_IMAGE = `${SITE}/opengraph-image.png`;

/**
 * Page metadata with a self-referencing canonical, and Open Graph tags (url,
 * title, description) that match the page instead of inheriting the homepage's.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: BRAND,
      title: `${title} | ${BRAND}`,
      description,
      locale: "en_AU",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Store & Scale: Shopify stores and websites for Australian businesses" }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${BRAND}`, description, images: [OG_IMAGE] },
  };
}
