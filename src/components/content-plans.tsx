// The four monthly content plans and what comes with them. Shared by the pricing
// page and the content plans page so the two can never show different prices.
import Link from "next/link";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { CONTENT_INCLUDED, CONTENT_PLANS, MANAGEMENT, MANAGEMENT_INCLUDES, aud, type ContentPlanId } from "@/lib/quote-pricing";

/** The plan cards. `cta` adds a quote button to each card. */
export function ContentPlanCards({ cta = false }: { cta?: boolean }) {
  return (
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
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">AUD </span>
              <span className="font-display text-4xl text-ink sm:text-5xl">${p.monthly.toLocaleString("en-AU")}</span>
              <span className="ml-1 text-sm text-muted-foreground lg:ml-0 lg:mt-1 lg:block">a month plus GST</span>
            </p>
            <ul className="mt-4 space-y-1.5 pb-1 text-[15px] leading-snug text-body lg:pb-4">
              <li>{p.carousels} carousels a month</li>
              {p.reels > 0 && <li>{p.reels} animated reels a month</li>}
              <li className="text-muted-foreground">
                {p.posts} posts{p.posts === 30 ? ", one for every day" : ""}. AUD ${p.perPost} per post plus GST
              </li>
            </ul>
            <p className="mt-4 rounded-[16px] bg-bone px-4 py-3 text-sm leading-snug text-body lg:mt-auto">
              <span className="font-semibold text-ink">First month {aud(p.firstMonth)} plus GST</span> with a new website or store, then{" "}
              {aud(p.monthly)} a month plus GST.
            </p>
            {cta && (
              <MagneticButton asChild variant="espresso" className="mt-4 w-full justify-center">
                <Link href="/quote" aria-label={`Get ${p.label}, request a quote for this content plan`}>
                  Get {p.label}
                </Link>
              </MagneticButton>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** What every plan includes, the Instagram management add-on and the new customer offer. */
export function ContentPlanExtras() {
  return (
    <>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-[24px] border border-[#e2d9cc] bg-white p-6 sm:p-7">
          <h3 className="text-lg font-bold text-ink">Every content plan includes</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-body marker:text-clay">
            {CONTENT_INCLUDED.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] border border-[#e2d9cc] bg-white p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">Optional add-on</p>
          <h3 className="mt-2 text-lg font-bold text-ink">{MANAGEMENT.label}</h3>
          <p className="mt-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">AUD </span>
            <span className="font-display text-4xl text-ink sm:text-5xl">${MANAGEMENT.monthly}</span>
            <span className="ml-1 text-sm text-muted-foreground">a month plus GST</span>
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-body">
            On top of any content plan, we run your Instagram for you. {MANAGEMENT_INCLUDES}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Available with a content plan. The first month offer does not apply to this add-on.</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        New customer offer: buy a new website or store and get 20% off your first month of a content plan, then the normal price. The offer
        does not apply to Instagram management, hosting, or content-only enquiries.{" "}
        <Link href="/quote" className="font-semibold text-espresso underline underline-offset-4">
          Get a quote
        </Link>
        .
      </p>
    </>
  );
}
