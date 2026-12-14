import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/page-header";
import PageCta from "@/components/page-cta";
import ReviewsSection from "@/components/reviews/reviews-section";
import WorkGrid from "@/components/work-grid";
import { AnimatedFolder } from "@/components/ui/animated-folder";
import { BRAND_WORK, SERVICE_WORK, SHOPIFY_WORK } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Shopify Stores and Custom Websites",
  description: "See live Shopify stores and custom websites built by Store & Scale for Australian brands, from ecommerce stores to trades and service businesses.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Real brands. Live sites."
        intro="Every project here is live. Open a folder to fan out the sites, then tap one to see it up close."
        cta={false}
      />
      <section aria-labelledby="work-by-type" className="bg-bone px-5 pb-24">
        <h2 id="work-by-type" className="sr-only">
          Work by type
        </h2>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <AnimatedFolder title="Shopify stores" projects={SHOPIFY_WORK} />
          <AnimatedFolder title="Service businesses" projects={SERVICE_WORK} />
          <AnimatedFolder title="Brands and platforms" projects={BRAND_WORK} />
        </div>
      </section>
      <section aria-labelledby="all-work" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 id="all-work" className="font-display mb-8 text-center text-4xl uppercase text-ink sm:text-5xl">
            Every project
          </h2>
          <WorkGrid />
        </div>
      </section>
      <ReviewsSection id="work-reviews" />
      <PageCta />
    </>
  );
}
