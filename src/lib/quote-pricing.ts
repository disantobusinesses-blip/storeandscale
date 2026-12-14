// One source of truth for quote form prices. Used by the form (what the
// visitor sees before sending) and by /api/quote (what lands in the inbox),
// so the email always shows the real price for the package picked, never a
// number sent from the browser.

export type QuoteNeed = "website" | "shopify" | "scale";

type Package = { label: string; from: number; detail?: string };

export const PACKAGES: Record<"website" | "shopify", Record<string, Package>> = {
  website: {
    "single-page": { label: "Single page website", from: 859 },
    starter: { label: "Starter website", from: 1999 },
    growth: { label: "Growth website", from: 2999 },
    premium: { label: "Premium website", from: 6999 },
  },
  shopify: {
    "single-product": { label: "Single product Shopify store", from: 859, detail: "1 product" },
    starter: { label: "Starter Shopify store", from: 1999, detail: "Up to 10 products" },
    growth: { label: "Growth Shopify store", from: 3499, detail: "Up to 20 products. 1 free blog a month" },
    premium: { label: "Premium Shopify store", from: 5999, detail: "Up to 50 products. 1 free blog a month" },
  },
};

export const MONTHLY: Record<"website" | "shopify", { label: string; from: number }> = {
  website: { label: "Hosting plan", from: 59 },
  shopify: { label: "Store care plan", from: 59 },
};

export const aud = (n: number) => `AUD $${n.toLocaleString("en-AU")}`;

export type QuoteEstimate =
  | { kind: "fixed"; label: string; from: number; monthlyLabel: string; monthlyFrom: number }
  | { kind: "quoted"; label: string };

/** The starting price for what the visitor picked, or null until a package is chosen. */
export function estimateFor(need: string | null | undefined, pkg: string | null | undefined): QuoteEstimate | null {
  if (!need || !pkg) return null;
  if (need === "website" || need === "shopify") {
    const p = PACKAGES[need][pkg];
    if (!p) return null;
    return { kind: "fixed", label: p.label, from: p.from, monthlyLabel: MONTHLY[need].label, monthlyFrom: MONTHLY[need].from };
  }
  if (need === "scale") {
    const label = pkg === "content" ? "Content" : pkg === "ad-creatives" ? "Ad creatives" : pkg === "both" ? "Content and ad creatives" : null;
    return label ? { kind: "quoted", label } : null;
  }
  return null;
}

/** One line for emails and logs, e.g. "Growth Shopify store, from AUD $3,499 + GST (+ Store care plan from AUD $59/month)". */
export function estimateLine(e: QuoteEstimate | null): string {
  if (!e) return "-";
  if (e.kind === "quoted") return `${e.label}, priced by quote`;
  return `${e.label}, from ${aud(e.from)} + GST (+ ${e.monthlyLabel} from ${aud(e.monthlyFrom)}/month + GST)`;
}
