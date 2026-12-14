import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageCta from "@/components/page-cta";
import { SectionHeading } from "@/components/page-header";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import { FAQ_GENERAL, OVERVIEW_TIERS } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: Shopify Stores and Websites",
  description: "Starting prices in AUD for Shopify stores, custom websites and single page builds. Builds from $859 + GST, with hosting and store care from $59 a month.",
  path: "/pricing",
});

const MONTHLY = [
  { name: "Hosting", price: "$59", text: "Fast, secure hosting with backups for custom websites." },
  { name: "Hosting + Updates", price: "$99", text: "Hosting plus small content updates each month." },
  { name: "Store care", price: "$59", text: "Theme and app updates, small edits, fixes and support for Shopify stores." },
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

      <section aria-labelledby="monthly" className="bg-bone px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Monthly plans" title="Keep it running." id="monthly" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {MONTHLY.map((m) => (
              <li key={m.name} className="rounded-[24px] border border-[#e2d9cc] bg-white p-7">
                <h3 className="text-lg font-bold text-ink">{m.name}</h3>
                <p className="mt-3">
                  <span className="font-display text-5xl text-ink">{m.price}</span>
                  <span className="ml-1 text-sm text-[#5c5249]">a month + GST</span>
                </p>
                <p className="mt-3 leading-relaxed text-[#5c5249]">{m.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-[#5c5249]">Shopify stores also need a Shopify plan, which you pay to Shopify directly.</p>
        </div>
      </section>

      <section aria-labelledby="pricing-faq" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Pricing questions." id="pricing-faq" />
          <Accordion items={FAQ_GENERAL} defaultOpen={["quotes"]} />
        </div>
      </section>

      <PageCta />
    </>
  );
}
