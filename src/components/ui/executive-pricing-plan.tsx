// Executive Pricing Plan by wrapcoders, sourced via 21st.dev.
// Restyled for Store & Scale. Testimonial slot kept for when client reviews arrive.
import * as React from "react";
import Link from "next/link";
import { Check, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExecutiveTestimonial {
  quote: string;
  author: string;
}

export interface ExecutiveTier {
  id: string;
  name: string;
  quote?: string;
  icon?: React.ComponentType<{ className?: string }>;
  price: string;
  period?: string;
  ctaLabel: string;
  ctaHref: string;
  popular?: boolean;
  features: string[];
  testimonial?: ExecutiveTestimonial;
}

export function ExecutivePricingPlan({
  eyebrow,
  title,
  description,
  tiers,
  footerNote,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  tiers: ExecutiveTier[];
  footerNote?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl", className)}>
      <div className="mb-12 max-w-2xl">
        {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-clay">{eyebrow}</p>}
        <h2 className="font-display text-4xl uppercase leading-[0.95] text-ink sm:text-5xl lg:text-6xl">{title}</h2>
        {description && <p className="mt-5 text-lg leading-relaxed text-[#5c5249]">{description}</p>}
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {tiers.map((tier) => {
          const Icon = tier.icon;
          return (
            <article
              key={tier.id}
              className={cn(
                "relative flex flex-col justify-between rounded-[28px] border p-2.5 transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(71,49,38,0.45)]",
                tier.popular ? "border-espresso bg-espresso" : "border-[#e2d9cc] bg-sand/50",
              )}
            >
              <div className="flex flex-1 flex-col">
                <div className="relative rounded-[20px] border border-[#ece4d8] bg-white p-6 shadow-sm">
                  {tier.popular && (
                    <span className="absolute right-5 top-5 rounded-full bg-clay px-3 py-1 text-xs font-semibold text-bone">
                      Most popular
                    </span>
                  )}
                  {Icon && (
                    <div className="mb-4 flex h-8 w-8 items-center text-clay">
                      <Icon className="h-6 w-6 stroke-[1.75]" />
                    </div>
                  )}
                  <h3 className="text-xl font-bold tracking-tight text-ink">{tier.name}</h3>
                  {tier.quote && <p className="mt-1.5 text-sm leading-relaxed text-[#5c5249]">{tier.quote}</p>}
                  <div className="mt-5 flex items-baseline gap-2">
                    {tier.period && <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5249]">{tier.period}</span>}
                    <span className="font-display text-5xl text-ink">{tier.price}</span>
                    <span className="text-sm font-medium text-[#5c5249]">+ GST</span>
                  </div>
                  <Link
                    href={tier.ctaHref}
                    className={cn(
                      "mt-5 inline-flex w-full items-center justify-center rounded-full py-3 text-sm font-semibold transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay",
                      tier.popular ? "bg-espresso text-bone hover:bg-[#3a281f]" : "border border-[#d9cfc1] bg-white text-ink hover:bg-bone",
                    )}
                  >
                    {tier.ctaLabel}
                  </Link>
                </div>

                <ul className="flex-1 space-y-3.5 px-5 pb-5 pt-6" role="list">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className={cn("flex items-start gap-3 text-[15px]", tier.popular ? "text-bone/90" : "text-ink/80")}
                    >
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", tier.popular ? "text-sand" : "text-clay")} aria-hidden="true" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {tier.testimonial && (
                <div className="mx-2 mb-2 flex items-center justify-between gap-3 rounded-[16px] border border-[#ece4d8] bg-white p-4">
                  <div>
                    <p className="text-xs text-[#5c5249]">&ldquo;{tier.testimonial.quote}&rdquo;</p>
                    <span className="mt-0.5 block text-xs font-semibold text-ink">{tier.testimonial.author}</span>
                  </div>
                  <Quote className="h-4 w-4 shrink-0 text-clay/50" aria-hidden="true" />
                </div>
              )}
            </article>
          );
        })}
      </div>

      {footerNote && <div className="mt-10 text-center text-sm text-[#5c5249]">{footerNote}</div>}
    </div>
  );
}

export default ExecutivePricingPlan;
