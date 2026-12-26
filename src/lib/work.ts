export type Project = {
  slug: string;
  name: string;
  type: "Shopify store" | "Custom website";
  /** Tabs and folders group by who the site is for. */
  group: "service" | "brand";
  line: string;
  url: string;
  /** Pixel heights of the long captures: full-d is 1200 wide, full-m is 640 wide. */
  tall: { d: number; m: number };
};

/**
 * Every site shown in the portfolio. Each slug has four images in /public/work:
 * d-<slug> (1200x750 card), m-<slug> (600x800 phone), and the long scrolling
 * captures full-d-<slug> and full-m-<slug> used by the expanded view.
 */
export const PROJECTS: Project[] = [
  { slug: "halo", name: "HALO", type: "Shopify store", group: "brand", line: "Electric ride-on carry-on luggage", url: "https://haloluggage.com", tall: { d: 4500, m: 9190 } },
  { slug: "senator", name: "Senator Developments", type: "Custom website", group: "service", line: "Luxury home renovations, Melbourne", url: "https://senatordevelopments.com.au", tall: { d: 7500, m: 8041 } },
  { slug: "bynd", name: "BYND MOTION", type: "Custom website", group: "brand", line: "CGI and content studio", url: "https://byndmotion.com", tall: { d: 3000, m: 4595 } },
  { slug: "globalconnect", name: "The Global Connect", type: "Custom website", group: "brand", line: "China sourcing for Australian businesses", url: "https://theglobalconnect.com.au", tall: { d: 4500, m: 9190 } },
  { slug: "logiplan", name: "LogiPlan", type: "Custom website", group: "service", line: "Commercial cleaning and facilities management, Melbourne", url: "https://www.logiplan.com.au", tall: { d: 4500, m: 9190 } },
  { slug: "eay", name: "EAY Electrical", type: "Custom website", group: "service", line: "Licensed electricians, Melbourne", url: "https://eayelectrical.com.au", tall: { d: 3750, m: 9190 } },
  { slug: "earthborne", name: "Earthborne By Design", type: "Custom website", group: "service", line: "Interior design studio, Gold Coast", url: "https://www.earthbornebydesign.com.au", tall: { d: 4500, m: 9190 } },
  { slug: "estetica", name: "Estética Socials", type: "Custom website", group: "service", line: "Social media studio, Sydney", url: "https://esteticasydney.com", tall: { d: 3750, m: 8699 } },
  { slug: "reborn", name: "Reborn Physiques", type: "Custom website", group: "service", line: "Online bodybuilding and lifestyle coaching", url: "https://rebornphysiques.com", tall: { d: 2071, m: 4414 } },
  { slug: "azzura", name: "Azzura Consulting", type: "Custom website", group: "service", line: "Business strategy consulting", url: "https://www.azzuraconsulting.com.au", tall: { d: 4500, m: 9190 } },
  { slug: "tamar", name: "Tamar Cabinets", type: "Custom website", group: "service", line: "Bespoke cabinetry and joinery, Melbourne", url: "https://www.tamarcabinets.com.au", tall: { d: 3750, m: 8041 } },
  { slug: "jpp", name: "Just Pro Plumbing", type: "Custom website", group: "service", line: "Licensed plumbers, Sydney", url: "https://www.justproplumbing.com.au", tall: { d: 4500, m: 9190 } },
  { slug: "onyx", name: "Onyx Global", type: "Custom website", group: "brand", line: "Travel card and digital wallet", url: "https://onyxglobal.com.au", tall: { d: 2250, m: 5744 } },
];

const pick = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

// A folder shows its first four projects, so the order here matters.
export const SERVICE_WORK: Project[] = ["senator", "logiplan", "earthborne", "eay"].map(pick);
export const BRAND_WORK: Project[] = ["bynd", "onyx", "globalconnect"].map(pick);
// Home and work pages: the Shopify store sits with the brand sites, so no folder holds a single site.
export const STORE_BRAND_WORK: Project[] = [pick("halo"), ...BRAND_WORK];
