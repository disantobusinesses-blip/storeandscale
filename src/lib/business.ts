// Single source of truth for business details used in the footer, about page,
// structured data and llms.txt. Fill the two profile links in once confirmed;
// anything left null is simply not rendered or added to sameAs.

export const BUSINESS = {
  name: "Store & Scale",
  alternateName: "Store and Scale",
  legalName: "AI Capital Holdings Pty Ltd",
  abn: "38 693 023 371",
  email: "hello@storeandscale.com",
  url: "https://storeandscale.com",
  logo: "https://storeandscale.com/brand/ss-monogram.png",
  founder: "Stefano D",
  founderFirst: "Stefano",
  locality: "Essendon",
  region: "VIC",
  postcode: "3040",
  country: "AU",
  /** Shown exactly as the Google Business Profile has it. */
  localityLine: "Essendon VIC 3040",
  /** e.g. "https://www.instagram.com/<handle>/". TODO: add once confirmed. */
  instagramUrl: null as string | null,
  /** The Google Business Profile share link. TODO: add once confirmed. */
  googleProfileUrl: null as string | null,
} as const;

export const ORG_ID = "https://storeandscale.com/#organization";
export const FOUNDER_ID = "https://storeandscale.com/about#founder";

export const SAME_AS = [BUSINESS.instagramUrl, BUSINESS.googleProfileUrl].filter((u): u is string => Boolean(u));
