import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, SITE } from "@/lib/seo";
import { BUSINESS, ORG_ID } from "@/lib/business";
import PageHeader from "@/components/page-header";

export const metadata: Metadata = pageMetadata({
  title: "Contact Store & Scale",
  description:
    "Email Store & Scale at hello@storeandscale.com or request a fixed quote online. Based in Essendon VIC 3040, working with businesses Australia-wide.",
  path: "/contact",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE}/contact`,
  name: "Contact Store & Scale",
  mainEntity: { "@id": ORG_ID },
};

const ROWS = [
  { label: "Email", value: <a href={`mailto:${BUSINESS.email}`} className="underline decoration-clay underline-offset-4">{BUSINESS.email}</a> },
  { label: "Quotes", value: <Link href="/quote" className="underline decoration-clay underline-offset-4">Request a fixed quote online</Link> },
  { label: "Reply time", value: "Within one business day" },
  { label: "Based in", value: BUSINESS.localityLine },
  { label: "Working with", value: "Businesses Australia-wide, by email and video call" },
  { label: "ABN", value: `${BUSINESS.abn} (${BUSINESS.legalName})` },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader
        eyebrow="Contact"
        title="Talk to us by email."
        intro="The fastest way to a price is the quote form: it shows your starting price in AUD before you send your request. For anything else, email us and we reply within one business day."
      />
      <section aria-labelledby="contact-details" className="bg-bone px-5 pb-24 sm:pb-32">
        <div className="mx-auto max-w-3xl">
          <h2 id="contact-details" className="font-display text-3xl uppercase text-ink sm:text-4xl">Contact details</h2>
          <dl className="mt-8 rounded-[28px] border border-[#e2d9cc] bg-white p-7 sm:p-9">
            {ROWS.map((r) => (
              <div key={r.label} className="flex flex-col gap-1 border-b border-[#efe7dc] py-4 first:pt-0 last:border-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">{r.label}</dt>
                <dd className="text-base font-medium text-ink sm:text-right">{r.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-lg leading-relaxed text-[#5c5249]">
            We do not have a phone line or a booking link. Everything runs by email and video call, so you have every detail in
            writing. Want to know who you will be working with? Read <Link href="/about" className="font-semibold text-espresso underline decoration-clay underline-offset-4">about Store &amp; Scale</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
