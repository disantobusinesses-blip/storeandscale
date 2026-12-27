import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import QuoteForm from "@/components/quote-form";
import { MONTHLY, PACKAGES, aud } from "@/lib/quote-pricing";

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
        <p className="mt-5 text-lg text-muted-foreground">One question at a time. It takes under a minute.</p>
        <div className="mt-10">
          <QuoteForm />
        </div>

        <section aria-labelledby="next-steps" className="mt-20">
          <h2 id="next-steps" className="font-display text-3xl uppercase leading-none text-ink sm:text-4xl">What happens next</h2>
          <ol className="mt-6 space-y-4 text-[17px] leading-relaxed text-body">
            <li>
              <strong className="text-ink">1. You see your starting price first.</strong> The form shows the starting price for the package you
              pick, in AUD, before you send your request.
            </li>
            <li>
              <strong className="text-ink">2. We reply within one business day.</strong> You get a fixed quote by email from hello@storeandscale.com,
              with what is included and any monthly costs that go with it.
            </li>
            <li>
              <strong className="text-ink">3. You decide.</strong> There is no call to book and no pressure. Reply to the email with any questions,
              or say go when you are ready. If your project changes later, we update the quote before any work starts.
            </li>
          </ol>
        </section>

        <section aria-labelledby="start-prices" className="mt-16">
          <h2 id="start-prices" className="font-display text-3xl uppercase leading-none text-ink sm:text-4xl">Starting prices</h2>
          <p className="mt-4 text-[17px] text-muted-foreground">All prices are in Australian dollars and exclude GST.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {(["shopify", "website"] as const).map((need) => (
              <div key={need} className="rounded-[24px] border border-[#e2d9cc] bg-white p-6">
                <h3 className="text-lg font-bold text-ink">{need === "shopify" ? "Shopify stores" : "Custom websites"}</h3>
                <ul className="mt-3 space-y-2 text-[15px] text-body">
                  {Object.values(PACKAGES[need]).map((p) => (
                    <li key={p.label} className="flex justify-between gap-4">
                      <span>{p.label.replace(/ (Shopify store|website)$/, "")}</span>
                      <span className="shrink-0 text-right font-semibold text-ink">
                        {aud(p.from)} <span className="text-sm font-medium text-muted-foreground">plus GST</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-muted-foreground">
                  {need === "website"
                    ? `${MONTHLY.website.label} from ${aud(MONTHLY.website.from)} a month plus GST.`
                    : "No monthly plan. Updates are AUD $99 an hour plus GST, only when you need them."}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-muted-foreground">
            Optional content plans start at AUD $429 a month plus GST. Ad creatives are priced by quote. Questions first? Our{" "}
            <Link href="/contact" className="font-semibold text-espresso underline decoration-clay underline-offset-4">contact page</Link> has every way to reach us. See everything each package includes on the{" "}
            <Link href="/pricing" className="font-semibold text-espresso underline decoration-clay underline-offset-4">pricing page</Link>.
          </p>
        </section>
      </div>
    </section>
  );
}
