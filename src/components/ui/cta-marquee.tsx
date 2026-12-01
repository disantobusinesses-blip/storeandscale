// "Worth Keeping CTA" (cta69) by ziegfiroyt, sourced via 21st.dev.
// Restyled for Store & Scale: Espresso backdrop, Bone marquee, magnetic button.
"use client";

import Link from "next/link";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { cn } from "@/lib/utils";

const REPEATS = 8;

export function CtaMarquee({
  badge,
  heading,
  note,
  footnote,
  marqueePhrase,
  button,
  className,
}: {
  badge?: string;
  heading: string;
  note?: string;
  footnote?: string;
  marqueePhrase: string;
  button: { label: string; href: string };
  className?: string;
}) {
  const marqueeLine = `${marqueePhrase} · `.repeat(REPEATS);

  return (
    <section className={cn("relative w-full overflow-hidden bg-espresso py-28 md:py-40", className)}>
      <style>{`
        @keyframes cta69-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .cta69-track { animation: none !important; } }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex select-none items-center overflow-hidden">
        <div className="cta69-track flex w-max shrink-0 whitespace-nowrap text-bone/[0.07] [animation:cta69-marquee_40s_linear_infinite]">
          {[0, 1].map((copy) => (
            <span key={copy} className="font-display text-[22vw] uppercase leading-none md:text-[16vw]">
              {marqueeLine}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        {badge && (
          <span className="rounded-full border border-bone/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sand">
            {badge}
          </span>
        )}
        <h2 className="font-display mt-8 text-balance text-5xl uppercase leading-[0.95] text-bone md:text-7xl">{heading}</h2>
        {note && <p className="mt-6 max-w-xl text-balance text-lg text-sand/90 md:text-xl">{note}</p>}
        <div className="mt-12">
          <MagneticButton asChild variant="bone">
            <Link href={button.href}>{button.label}</Link>
          </MagneticButton>
        </div>
        {footnote && <p className="mt-8 text-sm text-sand/70">{footnote}</p>}
      </div>
    </section>
  );
}

export default CtaMarquee;
