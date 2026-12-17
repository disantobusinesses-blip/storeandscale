import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { ArrowUpRight, CreditCard, LayoutTemplate, Mail, PackageCheck, Puzzle, Smartphone } from "lucide-react";
import PageHeader, { SectionHeading } from "@/components/page-header";
import PageCta from "@/components/page-cta";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import { FAQ_SHOPIFY, SHOPIFY_TIERS } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Shopify Store Design and Setup",
  description: "Custom Shopify store design and setup for Australian brands, with products loaded and apps set up. Packages from AUD $859 + GST. No monthly plan, updates by the hour.",
  path: "/shopify-stores",
});

const INCLUDED = [
  { icon: LayoutTemplate, title: "Designed around your brand", text: "Your colours, fonts and photos, laid out to sell, not a stock theme left as it came." },
  { icon: PackageCheck, title: "Products loaded for you", text: "Titles, descriptions, prices, variants and images, entered and checked." },
  { icon: Puzzle, title: "Apps that lift sales", text: "Reviews, upsells, buy now pay later and more, set up and styled to match." },
  { icon: Mail, title: "Emails that bring buyers back", text: "Welcome and abandoned cart emails on Growth, full flows on Premium." },
  { icon: CreditCard, title: "Checkout ready", text: "Payments, shipping rates and taxes set up so you can take orders on day one." },
  { icon: Smartphone, title: "Built for phones first", text: "Most shoppers buy on mobile, so every page is designed for small screens first." },
];

export default function ShopifyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shopify stores"
        title="Stores built to sell."
        intro="We design and set up your Shopify store, load your products, and connect the apps and emails that turn visitors into buyers."
      />

      <section aria-labelledby="included" className="bg-bone px-5 pb-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="What you get" title="Everything to start selling." id="included" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[24px] border border-[#e2d9cc] bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sand text-espresso">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#5c5249]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="featured" className="bg-ink px-5 py-24 text-bone sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <a
            href="https://haloluggage.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative block aspect-[16/10] overflow-hidden rounded-[24px]"
          >
            <Image src="/work/d-halo.webp" alt="HALO Shopify store homepage" width={1200} height={750} priority sizes="(min-width: 1024px) 640px, 100vw" className="absolute inset-0 h-full w-full object-cover object-top" />
          </a>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Featured store</p>
            <h2 id="featured" className="font-display mt-4 text-5xl uppercase leading-[0.92] sm:text-6xl">
              HALO
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-sand">
              A Shopify store for an electric ride-on carry-on suitcase, with a bold product-first homepage, clear specs and a simple path to pre-order.
            </p>
            <a
              href="https://haloluggage.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-bone underline decoration-clay underline-offset-4"
            >
              Visit haloluggage.com <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 bg-white px-5 py-24 sm:py-32">
        <PricingToggle
          tiers={SHOPIFY_TIERS}
          defaultValue="growth"
          eyebrow="Shopify packages"
          title="Pick your store."
          description="Each package includes the number of products shown. Prices exclude GST. Shopify's own plan is paid directly to Shopify."
        />
      </section>

      <section aria-labelledby="shopify-faq" className="bg-bone px-5 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Shopify questions." id="shopify-faq" />
          <Accordion items={FAQ_SHOPIFY} defaultOpen={["shopify-fee"]} />
        </div>
      </section>

      <PageCta />
    </>
  );
}
