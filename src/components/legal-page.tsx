import type { ReactNode } from "react";

export function LegalPage({ title, updated, intro, children }: { title: string; updated: string; intro: ReactNode; children: ReactNode }) {
  return (
    <article className="bg-bone px-5 pb-32 pt-36 sm:pt-44">
      <div className="mx-auto max-w-3xl text-[17px] leading-relaxed text-[#3d342d]">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Last updated {updated}</p>
        <h1 className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">{title}</h1>
        <div className="mt-8 space-y-4">{intro}</div>
        <div className="mt-6">{children}</div>
      </div>
    </article>
  );
}

export function Clause({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-[#e2d9cc] pt-8 mt-10 first:mt-0 first:border-0 first:pt-0" aria-labelledby={`c${n}`}>
      <h2 id={`c${n}`} className="text-2xl font-bold text-ink">
        {n}. {title}
      </h2>
      <div className="mt-4 space-y-4 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">{children}</div>
    </section>
  );
}

export const ENTITY = "AI Capital Holdings Pty Ltd (ABN 38 693 023 371), trading as Store & Scale";
export const EMAIL = (
  <a href="mailto:hello@storeandscale.com" className="font-semibold text-espresso underline underline-offset-4">
    hello@storeandscale.com
  </a>
);
