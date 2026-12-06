import type { Metadata } from "next";

export const SITE = "https://storeandscale.com";
const BRAND = "Store & Scale";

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
    },
  };
}
