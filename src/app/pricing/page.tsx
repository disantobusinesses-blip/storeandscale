import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageCta from "@/components/page-cta";
import { SectionHeading } from "@/components/page-header";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import { FAQ_GENERAL, OVERVIEW_TIERS } from "@/lib/site-data";
import { ContentPlanCards, ContentPlanExtras } from "@/components/content-plans";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Shopify Stores and Websites",
  description: "Shopify stores and websites from AUD $859 plus GST. Hosting from AUD $59 a month plus GST. Content plans from AUD $429 a month plus GST.",
  path: "/pricing",
});

const MONTHLY = [
  { name: "Hosting", price: "$59", unit: "a month plus GST", text: "For custom websites. We manage your hosting so the site stays online, secure and backed up. No changes to the site are included." },
  { name: "Hosting + 1 change", price: "$99", unit: "a month plus GST", text: "For custom websites. Hosting, plus one minor change to your site each month." },
  { name: "Changes and store updates", price: "$99", unit: "an hour plus GST", text: "Website changes outside your plan, and all Shopify store updates. One hour minimum, then billed by the hour for larger jobs." },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-white px-5 pb-24 pt-36 sm:pb-32 sm:pt-44">
        <PricingToggle tiers={OVERVIEW_TIERS} defaultValue="shopify" headingLevel="h1" />
        <p className="mx-auto mt-10 max-w-xl text-center text-muted-foreground">
          Want the full breakdown? See{" "}
          <Link href="/shopify-stores#packages" className="font-semibold text-espresso underline underline-offset-4">
            Shopify packages
          </Link>{" "}
          or{" "}
          <Link href="/websites#packages" className="font-semibold text-espresso underline underline-offset-4">
            website packages
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="content-plans" className="bg-bone px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Optional add-on" title="Content plans." id="content-plans" />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Monthly carousels and animated reels for your socials, made to match your brand. Content plans are optional. Add one to any
            website or store, or take one on its own. All prices are in AUD per month, plus GST.
          </p>
          <ContentPlanCards />
          <ContentPlanExtras />
        </div>
      </section>

      <section aria-labelledby="monthly" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Hosting and changes" title="Keep it running." id="monthly" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {MONTHLY.map((m) => (
              <li key={m.name} className="rounded-[24px] border border-[#e2d9cc] bg-bone p-7">
                <h3 className="text-lg font-bold text-ink">{m.name}</h3>
                <p className="mt-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">AUD </span>
                  <span className="font-display text-5xl text-ink">{m.price}</span>
                  <span className="ml-1 text-sm text-muted-foreground">{m.unit}</span>
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{m.text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-clay">
            <li>
              On the Hosting plan, AUD $59 a month plus GST, any change you ask for is billed at AUD $99 an hour plus GST with a one hour minimum, so
              the smallest change costs AUD $99 plus GST.
            </li>
            <li>
              Shopify stores have no monthly plan with us. You pay Shopify for your Shopify plan directly, and store updates are billed at AUD $99 an
              hour plus GST depending on the work.
            </li>
            <li>
              Google Business Profile set up, with a guide to running it yourself, is a one-off AUD $199 plus GST. It is included free on Growth and
              Premium websites. We do not post to or manage Google Business Profiles.
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="pricing-faq" className="bg-bone px-5 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Pricing questions." id="pricing-faq" />
          <Accordion items={FAQ_GENERAL} defaultOpen={["quotes"]} />
        </div>
      </section>

      <PageCta />
    </>
  );
}
