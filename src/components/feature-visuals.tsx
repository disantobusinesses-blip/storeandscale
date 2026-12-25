import Image from "next/image";
import type { ReactNode } from "react";

// Visuals for the FeatureSection panel. Only shown at wide sizes.

/** A real site we built, as a desktop or phone capture from /public/work. */
export function SiteShot({ slug, name, phone }: { slug: string; name: string; phone?: boolean }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 p-8">
      {phone ? (
        <div className="h-[300px] w-[225px] overflow-hidden rounded-[26px] border-[6px] border-ink bg-ink shadow-[0_30px_60px_-30px_rgba(17,17,17,0.7)]">
          <Image src={`/work/m-${slug}.webp`} alt={`${name} website on a phone`} width={600} height={800} sizes="225px" className="h-full w-full object-cover object-top" />
        </div>
      ) : (
        <div className="w-full overflow-hidden rounded-2xl border border-[#d9cdbb] bg-white shadow-[0_30px_60px_-30px_rgba(71,49,38,0.6)]">
          <Image src={`/work/d-${slug}.webp`} alt={`${name} website homepage`} width={1200} height={750} sizes="520px" className="h-auto w-full" />
        </div>
      )}
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-espresso/70">{name}, built by Store &amp; Scale</p>
    </div>
  );
}

/** A big step number with one line under it. */
export function StepVisual({ n, line }: { n: string; line: string }) {
  return (
    <div className="flex size-full flex-col items-center justify-center bg-espresso p-8 text-center">
      <p className="font-display text-[9rem] leading-none text-clay">{n}</p>
      <p className="mt-4 max-w-xs text-lg text-sand">{line}</p>
    </div>
  );
}

/** A short list of what is covered. */
export function PointsVisual({ title, points, footer }: { title: string; points: string[]; footer?: ReactNode }) {
  return (
    <div className="flex size-full flex-col justify-center p-10">
      <p className="font-display text-4xl uppercase text-ink">{title}</p>
      <ul className="mt-6 space-y-3 text-[17px] text-ink/85">
        {points.map((pt) => (
          <li key={pt} className="border-t border-[#d9cdbb] pt-3">
            {pt}
          </li>
        ))}
      </ul>
      {footer}
    </div>
  );
}
