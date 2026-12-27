import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/page-header";
import PageCta from "@/components/page-cta";
import ReviewsSection from "@/components/reviews/reviews-section";
import WorkGrid from "@/components/work-grid";
import WorkFolder from "@/components/work-folder";
import { SERVICE_WORK, STORE_BRAND_WORK } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Shopify Stores and Custom Websites",
  description: "See a selection of live Shopify stores and custom websites built by Store & Scale for Australian brands, from online stores to trades and service businesses.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Real brands. Live sites."
        intro="A few of the brands we build for and look after. Open a folder to fan out the sites, then tap one to visit it."
        cta={false}
      />
      <section aria-labelledby="work-by-type" className="bg-bone px-5 pb-24">
        <h2 id="work-by-type" className="sr-only">
          Work by type
        </h2>
        <div className="mx-auto grid max-w-4xl gap-x-6 gap-y-4 md:grid-cols-2">
          <WorkFolder title="Stores and brands" projects={STORE_BRAND_WORK} firstView mainImage />
          <WorkFolder title="Service businesses" projects={SERVICE_WORK} art="clay" delay={140} firstView />
        </div>
      </section>
      <section aria-labelledby="all-work" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 id="all-work" className="font-display mb-8 text-center text-4xl uppercase text-ink sm:text-5xl">
            Some of our clients
          </h2>
          <WorkGrid />
        </div>
      </section>
      <section aria-labelledby="work-approach" className="bg-bone px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 id="work-approach" className="font-display text-3xl uppercase leading-none text-ink sm:text-5xl">How these were built</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-[#3d342e]">
            <p>
              This page is a selection, not the full list. We have launched 20+ brands, and these are some of the stores and websites we built
              and still look after. Each one is live today. The Shopify stores run on Shopify&apos;s own
              theme system, so each owner manages products, prices and discounts in their own admin. The custom websites are built for
              speed, and the trade and service sites are laid out to turn visitors into enquiries. For a closer look at one of them, read the{" "}
              <Link href="/blog/electrician-website-design-melbourne-eay-electrical-case-study" className="font-semibold text-espresso underline decoration-clay underline-offset-4">
                EAY Electrical case study
              </Link>
              .
            </p>
            <p>
              The mix covers product brands selling online and trade and service businesses winning work from Google. If you are weighing
              up which one suits you, read{" "}
              <Link href="/blog/shopify-vs-custom-website" className="font-semibold text-espresso underline decoration-clay underline-offset-4">
                Shopify vs a custom website
              </Link>{" "}
              or see the starting prices on our{" "}
              <Link href="/pricing" className="font-semibold text-espresso underline decoration-clay underline-offset-4">pricing page</Link>.
            </p>
          </div>
        </div>
      </section>
      <ReviewsSection id="work-reviews" />
      <PageCta />
    </>
  );
}
