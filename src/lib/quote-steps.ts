// Every question and option in the quote form, in one place. The form shows these and the
// lead emails repeat them, so an email always says exactly what the visitor saw.
import { CONTENT_PLANS, MANAGEMENT, MANAGEMENT_INCLUDES, PACKAGES, aud, isContentPlan, planContents, type ContentPlanId } from "@/lib/quote-pricing";
import { SHOPIFY_TIERS, WEBSITE_TIERS } from "@/lib/site-data";

export type Need = "website" | "shopify" | "scale";
/** `info` is what the small (i) button reveals: how this option differs from the others. */
export type Opt = { value: string; label: string; note?: string; info?: { summary: string; points?: string[] } };

export const NEEDS: Opt[] = [
  {
    value: "website",
    label: "A website",
    note: "Custom site for a trade or service business",
    info: {
      summary: "Best when customers call, book or send an enquiry. No online checkout.",
      points: ["Built to win enquiries and be found on Google", "From AUD $859 + GST, plus hosting from AUD $59 a month plus GST"],
    },
  },
  {
    value: "shopify",
    label: "A Shopify store",
    note: "Design, setup and products loaded",
    info: {
      summary: "Best when you sell products online and need a cart, checkout and shipping.",
      points: ["You manage products and prices in your own Shopify admin", "From AUD $859 + GST. No monthly plan with us", "Store updates after launch are AUD $99 an hour plus GST, only when you ask", "Shopify bills its own plan to you separately"],
    },
  },
  {
    value: "scale",
    label: "Help to scale",
    note: "Content or ad creatives for your brand",
    info: {
      summary: "For brands that already have a store or site and want more buyers.",
      points: ["Monthly content plans from AUD $429 a month plus GST, with no lock-in", "Ready-to-run Meta ad creatives, priced by quote"],
    },
  },
];

// Package options read prices from lib/quote-pricing (the same table the email
// uses) and their feature lists from lib/site-data (the same lists as /pricing).
const packageOptions = (need: "website" | "shopify", names: Record<string, string>): Opt[] => {
  const tiers = need === "shopify" ? SHOPIFY_TIERS : WEBSITE_TIERS;
  return Object.entries(names).map(([value, label]) => {
    const p = PACKAGES[need][value];
    const tier = tiers.find((t) => t.value === value);
    return {
      value,
      label,
      note: [p.detail, `From ${aud(p.from)} + GST`].filter(Boolean).join(". "),
      info: tier ? { summary: tier.description, points: tier.features } : undefined,
    };
  });
};

// The package step depends on the first choice
export const STEP2: Record<Need, { title: string; description: string; options: Opt[] }> = {
  website: {
    title: "Which package?",
    description: "Prices in Australian dollars. Tap the i to see what each one includes.",
    options: packageOptions("website", { "single-page": "Single page", starter: "Starter", growth: "Growth", premium: "Premium" }),
  },
  shopify: {
    title: "Which package?",
    description: "Prices in Australian dollars. Tap the i to see what each one includes.",
    options: packageOptions("shopify", { "single-product": "Single product store", starter: "Starter", growth: "Growth", premium: "Premium" }),
  },
  scale: {
    title: "What kind of help?",
    description: "Pick one, or both.",
    options: [
      {
        value: "content",
        label: "Content",
        note: "A monthly plan of carousels and animated reels",
        info: { summary: "Carousels and animated reels made to match your brand, delivered ready to post. You pick a monthly plan on the next step, from AUD $429 a month plus GST." },
      },
      {
        value: "ad-creatives",
        label: "Ad creatives",
        note: "Ready-to-run Meta ads for your brand",
        info: { summary: "Images and videos made to run as paid Meta ads. You run the ads yourself, and we publish guides that show you how." },
      },
      { value: "both", label: "Both", info: { summary: "A monthly content plan for your socials, plus creatives for your ads. The ad creatives are priced by quote." } },
    ],
  },
};

export const PAGES: Opt[] = [
  { value: "2-5", label: "2 to 5 pages" },
  { value: "6-10", label: "6 to 10 pages" },
  { value: "10+", label: "More than 10 pages" },
];

export const STORE_TYPE: Opt[] = [
  { value: "new", label: "A brand new store", info: { summary: "You have no Shopify store yet. We set it up from scratch, including payments and shipping." } },
  { value: "redesign", label: "A redesign of my current store", info: { summary: "You already sell on Shopify. We redesign the store and keep your products, orders and customers in place." } },
];

// Content plan options. With a new website or store the first month is 20% off,
// so those options show the first month price beside the ongoing one.
export const planOptions = (withBuild: boolean): Opt[] =>
  (Object.keys(CONTENT_PLANS) as ContentPlanId[]).map((id) => {
    const p = CONTENT_PLANS[id];
    const price = withBuild
      ? `First month ${aud(p.firstMonth)}, then ${aud(p.monthly)} a month, plus GST`
      : `${aud(p.monthly)} a month plus GST`;
    return {
      value: id,
      label: `${p.label}: ${planContents(p).replace(" a month", "")}`,
      note: [price, `$${p.perPost} per post`, p.save ? `Save ${p.save}% per post` : null].filter(Boolean).join(". "),
      info: {
        summary: `${planContents(p)}, made to match your brand and delivered ready to post. Month to month, with no lock-in.`,
        points: ["9-point Instagram audit at the start", "1 free blog post per week on your website", "\"How to scale Instagram\" cheat sheet"],
      },
    };
  });

export const NO_PLAN: Opt = {
  value: "none",
  label: "No thanks",
  note: "Just the build. You can add a content plan any time",
  info: { summary: "Content plans are optional. Your website or store quote is the same either way." },
};

export const UNSURE_PLAN: Opt = {
  value: "unsure",
  label: "Not sure yet",
  note: "We will recommend a plan in our reply",
  info: { summary: "Tell us about your brand in the notes and we will suggest the plan that fits, with its price, in our reply." },
};

export const MANAGEMENT_OPTIONS: Opt[] = [
  {
    value: "no",
    label: "No thanks",
    note: "We deliver the content and you post it",
    info: { summary: "Every content plan is delivered ready to post, with a cheat sheet on how to post it. You stay in charge of your own Instagram." },
  },
  {
    value: "yes",
    label: "Add Instagram management",
    note: `${aud(MANAGEMENT.monthly)} a month plus GST, on top of your content plan`,
    info: { summary: `We run your Instagram for you. ${MANAGEMENT_INCLUDES} The first month offer does not apply to this add-on.` },
  },
];

export const monthly = (thing: string): Opt[] => [
  { value: "up-to-4", label: `Up to 4 ${thing} a month` },
  { value: "up-to-8", label: `Up to 8 ${thing} a month` },
  { value: "12+", label: `12 or more ${thing} a month` },
];

/** The question shown at each step. The form and the lead emails both read these. */
export const QUESTIONS = {
  need: "What do you need?",
  pages: "How many pages?",
  storeType: "New store or redesign?",
  addPlan: "Add a content plan?",
  whichPlan: "Which content plan?",
  management: "Want us to run your Instagram?",
  creatives: "How many ad creatives?",
  summary: "Your summary",
  budgetYes: "This works for my budget",
};

export type PathStep = { question: string; picked: Opt; others: string[] };

/**
 * The route a visitor took through the form: each question they saw, the option they
 * picked in the words the site used, and what else was on offer.
 */
export function quotePath(d: Record<string, string>): PathStep[] {
  const steps: PathStep[] = [];
  const add = (question: string, options: Opt[], value: string) => {
    const picked = options.find((o) => o.value === value);
    if (picked) steps.push({ question, picked, others: options.filter((o) => o !== picked).map((o) => o.label) });
  };
  add(QUESTIONS.need, NEEDS, d.need);
  if (d.need !== "website" && d.need !== "shopify" && d.need !== "scale") return steps;
  add(STEP2[d.need].title, STEP2[d.need].options, d.package);
  if (d.need === "website") add(QUESTIONS.pages, PAGES, d.pages);
  if (d.need === "shopify") add(QUESTIONS.storeType, STORE_TYPE, d.store_type);
  if (d.need === "scale") add(QUESTIONS.whichPlan, [...planOptions(false), UNSURE_PLAN], d.content_plan);
  else add(QUESTIONS.addPlan, [NO_PLAN, ...planOptions(true)], d.content_plan);
  if (isContentPlan(d.content_plan)) add(QUESTIONS.management, MANAGEMENT_OPTIONS, d.management);
  if (d.need === "scale") add(QUESTIONS.creatives, monthly("creatives"), d.creative_amount);
  if (d.budget_ok === "yes") steps.push({ question: QUESTIONS.summary, picked: { value: "yes", label: QUESTIONS.budgetYes, note: "They saw the price totals below and confirmed them" }, others: [] });
  return steps;
}
