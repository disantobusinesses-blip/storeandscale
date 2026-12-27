import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata, SITE } from "@/lib/seo";
import { BUSINESS, FOUNDER_ID, ORG_ID } from "@/lib/business";
import PageHeader, { SectionHeading } from "@/components/page-header";
import PageCta from "@/components/page-cta";

export const metadata: Metadata = pageMetadata({
  title: "About Store & Scale",
  description:
    "Store & Scale is an Australian owned business run by its founder Stefano, building Shopify stores, custom websites, content and ad creative from Melbourne.",
  path: "/about",
});

const BUILD = [
  {
    title: "Shopify stores",
    body: "Styled or fully custom Shopify stores with products loaded, payments and shipping set up, and the apps and emails that lift sales.",
    href: "/shopify-stores",
  },
  {
    title: "Custom websites",
    body: "Fast, custom-built websites for trades and service businesses, designed to win enquiries and be found on Google.",
    href: "/websites",
  },
  {
    title: "Content and ad creative",
    body: "Social content, short-form videos and ready-to-run Meta ad creatives that bring buyers back once the store is live.",
    href: "/scale",
  },
];

const FACTS = [
  { label: "Founder", value: BUSINESS.founder },
  { label: "Based in", value: BUSINESS.localityLine },
  { label: "Working with", value: "Businesses Australia-wide" },
  { label: "Legal entity", value: BUSINESS.legalName },
  { label: "ABN", value: BUSINESS.abn },
  { label: "Email", value: BUSINESS.email },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE}/about`,
  name: "About Store & Scale",
  mainEntity: { "@id": ORG_ID },
  about: { "@id": FOUNDER_ID },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader
        eyebrow="About"
        title="Built in Melbourne. Selling Australia-wide."
        intro="Store & Scale designs and builds Shopify stores and custom websites for Australian businesses, then makes the content and ad creative that brings buyers back."
      />

      <section aria-labelledby="who" className="bg-bone px-5 pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading id="who" eyebrow="Who runs it" title="One founder, start to finish." />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-body">
              <p>
                Store &amp; Scale is run by its founder, {BUSINESS.founderFirst}. You deal with him directly, from your first quote through to
                launch day and the months after.
              </p>
              <p>
                We have launched more than 20 brands online, and the content we have created has passed 5 million views. That mix
                matters: a store only earns its keep once the right people see it, so we build with the marketing in mind from day one.
              </p>
              <p>
                Starting prices are shown before you enquire, and builds start from AUD $859 plus GST. Answer a few quick questions and
                we reply by email with a fixed price for your project. Every way to reach us is on the{" "}
                <Link href="/contact" className="font-semibold text-espresso underline decoration-clay underline-offset-4">contact page</Link>.
              </p>
            </div>
          </div>
            <div className="space-y-6">
            <Image
              src="/brand/founder-studio-photo.webp"
              alt="Stefano, founder of Store & Scale, in a white photo studio behind a camera on a tripod"
              width={1200}
              height={1500}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 480px, 100vw"
              className="h-auto w-full rounded-[28px]"
            />
            <dl className="h-fit rounded-[28px] border border-[#e2d9cc] bg-white p-7 sm:p-9">
              {FACTS.map((f) => (
                <div key={f.label} className="flex flex-col gap-1 border-b border-[#efe7dc] py-4 first:pt-0 last:border-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">{f.label}</dt>
                  <dd className="text-base font-medium text-ink sm:text-right">
                    {f.label === "Email" ? (
                      <a href={`mailto:${f.value}`} className="underline decoration-clay underline-offset-4">
                        {f.value}
                      </a>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
              </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="what" className="bg-bone px-5 pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading id="what" eyebrow="What we build" title="Three things, done properly." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BUILD.map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="group rounded-[28px] border border-[#e2d9cc] bg-white p-7 transition-shadow hover:shadow-[0_30px_60px_-40px_rgba(71,49,38,0.55)]"
              >
                <h3 className="font-display text-3xl uppercase leading-none text-ink">{b.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{b.body}</p>
                <p className="mt-6 font-semibold text-espresso underline decoration-clay underline-offset-4 group-hover:text-clay">
                  See {b.title.toLowerCase()}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageCta />
    </>
  );
}
