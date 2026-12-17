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
    growth: { label: "Growth Shopify store", from: 3499, detail: "Up to 20 products" },
    premium: { label: "Premium Shopify store", from: 5999, detail: "Up to 50 products" },
  },
};

// Websites need a monthly hosting plan. Shopify stores have no monthly plan
// with us (Shopify hosts the store): updates are billed by the hour on request.
export const MONTHLY: { website: { label: string; from: number }; shopify: null } = {
  website: { label: "Hosting plan", from: 59 },
  shopify: null,
};

/** Website hosting plans, AUD per month plus GST. */
export const HOSTING = { basic: 59, withChange: 99 };
/** Changes outside a plan, and all Shopify store updates: AUD per hour plus GST, one hour minimum. */
export const HOURLY_RATE = 99;
/** Google Business Profile set up with a run-it-yourself guide. Free on Growth and Premium websites. */
export const GBP_SETUP = 199;
export const SHOPIFY_UPDATES_LINE = `No monthly store plan with us. Store updates are billed at AUD $${HOURLY_RATE} an hour plus GST, only when you ask for them`;

// Optional monthly content plans. All figures are AUD per month, plus GST, and
// are written out here exactly as priced (no rounding done in code).
// `save` is the per post saving against the Starter per post price.
// `firstMonth` is the first month for customers buying a new website or store (20% off).
export type ContentPlanId = "starter" | "growth" | "scale" | "daily";
export type ContentPlan = { label: string; carousels: number; reels: number; posts: number; monthly: number; perPost: string; save: number; firstMonth: number };

export const CONTENT_PLANS: Record<ContentPlanId, ContentPlan> = {
  starter: { label: "Starter", carousels: 6, reels: 0, posts: 6, monthly: 429, perPost: "71.50", save: 0, firstMonth: 343 },
  growth: { label: "Growth", carousels: 8, reels: 4, posts: 12, monthly: 819, perPost: "68.25", save: 5, firstMonth: 655 },
  scale: { label: "Scale", carousels: 12, reels: 8, posts: 20, monthly: 1299, perPost: "64.95", save: 9, firstMonth: 1039 },
  daily: { label: "Daily", carousels: 18, reels: 12, posts: 30, monthly: 1799, perPost: "59.97", save: 16, firstMonth: 1439 },
};

export const MANAGEMENT = { label: "Instagram management", monthly: 599 };

export const CONTENT_INCLUDED = [
  "A 9-point Instagram audit at the start",
  "1 free blog post per week, published on your website",
  "A \"How to scale Instagram\" cheat sheet: how to post, write captions and use trial reels",
  "Posts and reels delivered ready to post. You post them",
  "Month to month. No lock-in",
];

export const MANAGEMENT_INCLUDES = "Posting, stories, replying to comments, trial reels, instant reply DM setup and daily growth activity.";

export const isContentPlan = (v: unknown): v is ContentPlanId => typeof v === "string" && Object.hasOwn(CONTENT_PLANS, v);

/** "8 carousels and 4 animated reels a month (12 posts)" */
export function planContents(p: ContentPlan): string {
  if (!p.reels) return `${p.carousels} carousels a month`;
  return `${p.carousels} carousels and ${p.reels} animated reels a month (${p.posts} posts)`;
}

export type QuoteTotals = {
  /** Starting build price, or null when there is no website or store in the request. */
  upfront: number | null;
  upfrontLabel: string | null;
  hosting: number;
  hostingLabel: string | null;
  plan: ContentPlan | null;
  /** True when the 20% first month offer applies (a new website or store is part of the request). */
  discounted: boolean;
  planFirstMonth: number;
  management: number;
  firstMonth: number;
  ongoing: number;
};

/** Every figure the summary step and the enquiry email show, worked out from the price tables above. */
export function quoteTotals(need: string | null | undefined, pkg: string | null | undefined, planId: unknown, management: unknown): QuoteTotals | null {
  const build = need === "website" || need === "shopify" ? PACKAGES[need][pkg ?? ""] : undefined;
  const isBuild = (need === "website" || need === "shopify") && !!build;
  const plan = isContentPlan(planId) ? CONTENT_PLANS[planId] : null;
  if (!isBuild && !plan) return null;
  const monthlyPlan = isBuild ? MONTHLY[need as "website" | "shopify"] : null;
  const hosting = monthlyPlan ? monthlyPlan.from : 0;
  const mgmt = plan && management === "yes" ? MANAGEMENT.monthly : 0;
  const planFirstMonth = plan ? (isBuild ? plan.firstMonth : plan.monthly) : 0;
  return {
    upfront: isBuild ? build!.from : null,
    upfrontLabel: isBuild ? build!.label : null,
    hosting,
    hostingLabel: monthlyPlan ? monthlyPlan.label : null,
    plan,
    discounted: isBuild && !!plan,
    planFirstMonth,
    management: mgmt,
    firstMonth: hosting + planFirstMonth + mgmt,
    ongoing: hosting + (plan ? plan.monthly : 0) + mgmt,
  };
}

export const aud = (n: number) => `AUD $${n.toLocaleString("en-AU")}`;

export type QuoteEstimate =
  | { kind: "fixed"; label: string; from: number; monthlyLabel: string | null; monthlyFrom: number }
  | { kind: "quoted"; label: string };

/** The starting price for what the visitor picked, or null until a package is chosen. */
export function estimateFor(need: string | null | undefined, pkg: string | null | undefined): QuoteEstimate | null {
  if (!need || !pkg) return null;
  if (need === "website" || need === "shopify") {
    const p = PACKAGES[need][pkg];
    if (!p) return null;
    const m = MONTHLY[need];
    return { kind: "fixed", label: p.label, from: p.from, monthlyLabel: m ? m.label : null, monthlyFrom: m ? m.from : 0 };
  }
  if (need === "scale") {
    const label = pkg === "content" ? "Content" : pkg === "ad-creatives" ? "Ad creatives" : pkg === "both" ? "Content and ad creatives" : null;
    return label ? { kind: "quoted", label } : null;
  }
  return null;
}

/** One line for emails and logs, e.g. "Growth website, from AUD $2,999 + GST (+ Hosting plan from AUD $59/month + GST)". */
export function estimateLine(e: QuoteEstimate | null): string {
  if (!e) return "-";
  if (e.kind === "quoted") return e.label === "Content" ? "Content plan (see below)" : e.label === "Ad creatives" ? "Ad creatives, priced by quote" : "Content plan (see below) and ad creatives priced by quote";
  if (!e.monthlyLabel) return `${e.label}, from ${aud(e.from)} + GST (no monthly plan, updates at ${aud(HOURLY_RATE)}/hour + GST)`;
  return `${e.label}, from ${aud(e.from)} + GST (+ ${e.monthlyLabel} from ${aud(e.monthlyFrom)}/month + GST)`;
}
