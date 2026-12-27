export type FolderProject = { id: string; title: string; url: string; image: string; thumb: string };
import type { PricingTier } from "@/components/ui/pricing-toggle";

const HALO: FolderProject = { id: "halo", title: "HALO", url: "https://haloluggage.com", image: "/work/d-halo.webp", thumb: "/work/m-halo.webp" };

export const SERVICE_WORK: FolderProject[] = [
  { id: "senator", title: "Senator Developments", url: "https://senatordevelopments.com.au", image: "/work/d-senator.webp", thumb: "/work/m-senator.webp" },
  { id: "logiplan", title: "LogiPlan", url: "https://www.logiplan.com.au", image: "/work/d-logiplan.webp", thumb: "/work/m-logiplan.webp" },
  { id: "earthborne", title: "Earthborne By Design", url: "https://www.earthbornebydesign.com.au", image: "/work/d-earthborne.webp", thumb: "/work/m-earthborne.webp" },
  { id: "eay", title: "EAY Electrical", url: "https://eayelectrical.com.au", image: "/work/d-eay.webp", thumb: "/work/m-eay.webp" },
  { id: "estetica", title: "Estética Socials", url: "https://esteticasydney.com", image: "/work/d-estetica.webp", thumb: "/work/m-estetica.webp" },
  { id: "reborn", title: "Reborn Physiques", url: "https://rebornphysiques.com", image: "/work/d-reborn.webp", thumb: "/work/m-reborn.webp" },
  { id: "azzura", title: "Azzura Consulting", url: "https://www.azzuraconsulting.com.au", image: "/work/d-azzura.webp", thumb: "/work/m-azzura.webp" },
  { id: "tamar", title: "Tamar Cabinets", url: "https://www.tamarcabinets.com.au", image: "/work/d-tamar.webp", thumb: "/work/m-tamar.webp" },
  { id: "jpp", title: "Just Pro Plumbing", url: "https://www.justproplumbing.com.au", image: "/work/d-jpp.webp", thumb: "/work/m-jpp.webp" },
];

export const BRAND_WORK: FolderProject[] = [
  { id: "bynd", title: "BYND MOTION", url: "https://byndmotion.com", image: "/work/d-bynd.webp", thumb: "/work/m-bynd.webp" },
  { id: "onyx", title: "Onyx Global", url: "https://onyxglobal.com.au", image: "/work/d-onyx.webp", thumb: "/work/m-onyx.webp" },
  { id: "globalconnect", title: "The Global Connect", url: "https://theglobalconnect.com.au", image: "/work/d-globalconnect.webp", thumb: "/work/m-globalconnect.webp" },
];

// Home and work pages: the Shopify store sits with the brand sites, so no folder holds a single site.
export const STORE_BRAND_WORK: FolderProject[] = [HALO, ...BRAND_WORK];

export type FaqItem = { id: string; title: string; content: string };

export const FAQ_GENERAL: FaqItem[] = [
  { id: "quotes", title: "How do quotes work?", content: "Answer a few quick questions in our quote form. We reply by email with a fixed price for your project." },
  { id: "gst", title: "Do your prices include GST?", content: "No. All prices on this site exclude GST, which is added to your invoice." },
  { id: "where", title: "Do you work with businesses Australia-wide?", content: "Yes. We work with brands all over Australia. Everything runs by email and video call." },
];

export const FAQ_SHOPIFY: FaqItem[] = [
  { id: "shopify-fee", title: "Do I pay Shopify as well?", content: "Yes. Shopify charges its own monthly plan directly to you. There is no monthly plan with us for stores. If you want us to update your store after launch, it is billed at AUD $99 an hour plus GST, with a one hour minimum." },
  { id: "edit", title: "Can I edit my store myself?", content: "Yes. Shopify stores are managed in your own Shopify admin, so you can add products and change prices any time." },
  { id: "products", title: "What if I have more products than my package?", content: "Tell us in your quote request and we will price the extra products in, or you can add them yourself in Shopify once the store is live." },
  { id: "store-updates", title: "What do store updates cost after launch?", content: "You can edit your store yourself at no cost. If you want us to do it, updates are billed at AUD $99 an hour plus GST depending on the work, with a one hour minimum. We tell you the time before we start." },
];

export const FAQ_WEBSITES: FaqItem[] = [
  { id: "monthly", title: "Is there a monthly cost for websites?", content: "Yes. Every custom website needs a monthly hosting plan. Hosting is AUD $59 a month plus GST and keeps your site online, secure and backed up, with no changes to the site included. Hosting + 1 change is AUD $99 a month plus GST and includes one minor change each month." },
  { id: "own", title: "Do I own my website?", content: "Yes. Once your build is paid in full, the finished design and content are yours." },
  { id: "changes", title: "Can I make changes after launch?", content: "Yes. The Hosting + 1 change plan, AUD $99 a month plus GST, includes one minor change a month. On the Hosting plan, AUD $59 a month plus GST, changes are billed at AUD $99 an hour plus GST with a one hour minimum, so the smallest change costs AUD $99 plus GST. Larger changes are billed by the hour." },
];

export const FAQ_SCALE: FaqItem[] = [
  { id: "ads", title: "Do you run ads for us?", content: "We create ad creatives for your brand, and we publish guides that show you how to run Meta ads yourself." },
  { id: "content-what", title: "What kind of content do you make?", content: "Posts and short videos for Instagram, TikTok and Facebook, made to match your brand." },
  { id: "results", title: "Do you guarantee results?", content: "No one can promise ad or content results. We make work built to perform, and we tell you what to test next." },
];

export const SHOPIFY_TIERS: PricingTier[] = [
  {
    value: "single-product",
    label: "Single",
    title: "Single product store",
    price: "$859",
    description: "A focused Shopify store for one hero product.",
    note: "plus GST. No monthly plan. Store updates are AUD $99 an hour plus GST, only when you need them.",
    features: ["1 product loaded with up to 4 images", "Premium theme styled to your brand", "Checkout and shipping set up", "Mobile-first layout"],
  },
  {
    value: "starter",
    label: "Starter",
    title: "Starter store",
    price: "$1,999",
    description: "A styled Shopify store, ready to sell.",
    note: "plus GST. No monthly plan. Store updates are AUD $99 an hour plus GST, only when you need them.",
    features: ["Up to 10 products, up to 4 images each", "Premium theme styled to your brand", "1 app set up (reviews)", "Checkout, shipping and payments set up"],
  },
  {
    value: "growth",
    label: "Growth",
    title: "Growth store",
    price: "$3,499",
    description: "Custom-designed sections and the tools that lift sales.",
    note: "plus GST. No monthly plan. Store updates are AUD $99 an hour plus GST, only when you need them.",
    features: [
      "Up to 20 products, up to 4 images each",
      "Custom-designed homepage and sections",
      "Up to 3 apps set up",
      "Welcome and abandoned cart emails",
    ],
  },
  {
    value: "premium",
    label: "Premium",
    title: "Premium store",
    price: "$5,999",
    description: "A fully custom store for brands ready to scale.",
    note: "plus GST. No monthly plan. Store updates are AUD $99 an hour plus GST, only when you need them.",
    features: [
      "Up to 50 products, up to 6 images each",
      "Fully custom Shopify theme",
      "Unlimited apps set up",
      "Full email flows: welcome, cart, post-purchase, win-back",
    ],
  },
];

export const WEBSITE_TIERS: PricingTier[] = [
  {
    value: "single-page",
    label: "Single",
    title: "Single page site",
    price: "$859",
    description: "A one-page site for a trade or service business.",
    note: "plus GST. Hosting plan from AUD $59 a month plus GST.",
    features: ["One page, mobile-first", "Enquiry form with spam protection", "Google Analytics set up", "Built for speed"],
  },
  {
    value: "starter",
    label: "Starter",
    title: "Starter website",
    price: "$1,999",
    description: "A fast, custom multi-page site.",
    note: "plus GST. Hosting plan from AUD $59 a month plus GST.",
    features: ["Custom design, no templates", "Enquiry forms with spam protection", "Google Analytics set up", "Quarterly SEO audit"],
  },
  {
    value: "growth",
    label: "Growth",
    title: "Growth website",
    price: "$2,999",
    description: "Everything in Starter, plus the tools to get found on Google.",
    note: "plus GST. Hosting plan from AUD $59 a month plus GST.",
    features: ["Everything in Starter", "Google Search Console set up", "Google Business Profile set up, with a guide to running it yourself (normally AUD $199 plus GST)", "Quarterly SEO audit"],
  },
  {
    value: "premium",
    label: "Premium",
    title: "Premium website",
    price: "$6,999",
    description: "A bespoke site with cinematic scroll animation.",
    note: "plus GST. Hosting plan from AUD $59 a month plus GST.",
    features: ["Everything in Growth", "Bespoke design", "Cinematic scroll animations", "Priority build slot"],
  },
];

export const OVERVIEW_TIERS: PricingTier[] = [
  {
    value: "shopify",
    label: "Shopify stores",
    title: "Shopify stores",
    price: "$1,999",
    description: "From a styled theme with up to 10 products to a fully custom store with up to 50.",
    note: "plus GST. No monthly plan. Store updates are AUD $99 an hour plus GST, only when you need them.",
    features: [
      "Starter: up to 10 products, from AUD $1,999 plus GST",
      "Growth: up to 20 products, from AUD $3,499 plus GST",
      "Premium: up to 50 products, from AUD $5,999 plus GST",
      "Apps for reviews, upsells and more",
      "Welcome and abandoned cart emails on Growth and Premium",
    ],
  },
  {
    value: "websites",
    label: "Websites",
    title: "Custom websites",
    price: "$1,999",
    description: "Fast, custom-built sites for trades and service businesses.",
    note: "plus GST. Hosting plan from AUD $59 a month plus GST.",
    features: ["Starter from AUD $1,999 plus GST", "Growth from AUD $2,999 plus GST", "Premium from AUD $6,999 plus GST", "Custom design, no templates", "Built for speed and Google", "Enquiry forms with spam protection"],
  },
  {
    value: "single",
    label: "Single page",
    title: "Single page or single product",
    price: "$859",
    description: "A one-page site for a trade business, or a Shopify store for one product.",
    note: "plus GST. Websites need hosting from AUD $59 a month plus GST. Stores have no monthly plan.",
    features: ["One page or one product", "Mobile-first design", "Enquiry form or checkout set up", "Google Analytics set up"],
  },
];
