import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageCta from "@/components/page-cta";
import { SectionHeading } from "@/components/page-header";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import { FAQ_GENERAL, OVERVIEW_TIERS } from "@/lib/site-data";
import { CONTENT_INCLUDED, CONTENT_PLANS, MANAGEMENT, MANAGEMENT_INCLUDES, aud, type ContentPlanId } from "@/lib/quote-pricing";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Shopify Stores and Websites",
  description: "Starting prices in AUD for Shopify stores, custom websites and single page builds, from $859 + GST. Website hosting from $59 a month. Content plans from $429.",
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
        <p className="mx-auto mt-10 max-w-xl text-center text-[#5c5249]">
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
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#5c5249]">
            Monthly carousels and animated reels for your socials, made to match your brand. Content plans are optional. Add one to any
            website or store, or take one on its own. All prices are in AUD per month, plus GST.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(CONTENT_PLANS) as ContentPlanId[]).map((id) => {
              const p = CONTENT_PLANS[id];
              return (
                <li key={id} className="flex flex-col rounded-[24px] border border-[#e2d9cc] bg-white p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-ink">{p.label}</h3>
                    {p.save > 0 && (
                      <span className="rounded-full bg-growth/10 px-3 py-1 text-xs font-semibold text-growth">Save {p.save}% per post</span>
                    )}
                  </div>
                  <p className="mt-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5c5249]">AUD </span>
                    <span className="font-display text-4xl text-ink sm:text-5xl">${p.monthly.toLocaleString("en-AU")}</span>
                    <span className="ml-1 text-sm text-[#5c5249] lg:ml-0 lg:mt-1 lg:block">a month plus GST</span>
                  </p>
                  <ul className="mt-4 space-y-1.5 pb-1 text-[15px] leading-snug text-[#3d342e] lg:pb-4">
                    <li>{p.carousels} carousels a month</li>
                    {p.reels > 0 && <li>{p.reels} animated reels a month</li>}
                    <li className="text-[#5c5249]">
                      {p.posts} posts{p.posts === 30 ? ", one for every day" : ""}. ${p.perPost} per post
                    </li>
                  </ul>
                  <p className="mt-4 rounded-[16px] bg-bone px-4 py-3 text-sm leading-snug text-[#3d342e] lg:mt-auto">
                    <span className="font-semibold text-ink">First month {aud(p.firstMonth)} plus GST</span> with a new website or store, then{" "}
                    {aud(p.monthly)} a month plus GST.
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[24px] border border-[#e2d9cc] bg-white p-6 sm:p-7">
              <h3 className="text-lg font-bold text-ink">Every content plan includes</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#3d342e] marker:text-clay">
                {CONTENT_INCLUDED.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] border border-[#e2d9cc] bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">Optional add-on</p>
              <h3 className="mt-2 text-lg font-bold text-ink">{MANAGEMENT.label}</h3>
              <p className="mt-3">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5c5249]">AUD </span>
                <span className="font-display text-4xl text-ink sm:text-5xl">${MANAGEMENT.monthly}</span>
                <span className="ml-1 text-sm text-[#5c5249]">a month plus GST</span>
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3d342e]">
                On top of any content plan, we run your Instagram for you. {MANAGEMENT_INCLUDES}
              </p>
              <p className="mt-3 text-sm text-[#5c5249]">Available with a content plan. The first month offer does not apply to this add-on.</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#5c5249]">
            New customer offer: buy a new website or store and get 20% off your first month of a content plan, then the normal price. The offer
            does not apply to Instagram management, hosting, or content-only enquiries.{" "}
            <Link href="/quote" className="font-semibold text-espresso underline underline-offset-4">
              Get a quote
            </Link>
            .
          </p>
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
                  <span className="font-display text-5xl text-ink">{m.price}</span>
                  <span className="ml-1 text-sm text-[#5c5249]">{m.unit}</span>
                </p>
                <p className="mt-3 leading-relaxed text-[#5c5249]">{m.text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#5c5249] marker:text-clay">
            <li>
              On the $59 Hosting plan, any change you ask for is billed at $99 an hour plus GST with a one hour minimum, so the smallest change costs
              $99.
            </li>
            <li>
              Shopify stores have no monthly plan with us. You pay Shopify for your Shopify plan directly, and store updates are billed at $99 an
              hour plus GST depending on the work.
            </li>
            <li>
              Google Business Profile set up, with a guide to running it yourself, is a one-off $199 plus GST. It is included free on Growth and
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
