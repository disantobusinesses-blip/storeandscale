import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/page-header";
import PageCta from "@/components/page-cta";
import { Accordion } from "@/components/ui/accordion";
import { FAQ_GENERAL, FAQ_SCALE, FAQ_SHOPIFY, FAQ_WEBSITES } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Store & Scale Shopify stores, custom websites, pricing, monthly plans, ownership, content and Meta ad creatives.",
  path: "/faq",
});

const GROUPS = [
  { title: "Getting started", items: FAQ_GENERAL },
  { title: "Shopify stores", items: FAQ_SHOPIFY },
  { title: "Websites", items: FAQ_WEBSITES },
  { title: "Content and ads", items: FAQ_SCALE },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((g) => g.items).map((q) => ({
    "@type": "Question",
    name: q.title,
    acceptedAnswer: { "@type": "Answer", text: q.content },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="FAQ" title="Good questions." intro="Everything people ask before they start. Still unsure? Email hello@storeandscale.com." cta={false} />
      <section className="bg-bone px-5 pb-24 sm:pb-32">
        <div className="mx-auto max-w-4xl space-y-14">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h2 className="font-display mb-5 text-3xl uppercase text-ink">{g.title}</h2>
              <Accordion items={g.items} />
            </div>
          ))}
        </div>
      </section>
      <PageCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
