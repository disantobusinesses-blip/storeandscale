import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import QuoteForm from "@/components/quote-form";

export const metadata: Metadata = pageMetadata({
  title: "Get a Free Quote for a Store or Website",
  description: "Get a fixed quote for a Shopify store, custom website, or content and ad creatives. Answer a few quick questions and we reply within one business day.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <section className="min-h-svh bg-bone px-5 pb-40 pt-32 sm:pt-40">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Get a quote</p>
        <h1 className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">
          Tell us what you need.
        </h1>
        <p className="mt-5 text-lg text-[#5c5249]">One question at a time. It takes under a minute.</p>
        <div className="mt-10">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
