import Link from "next/link";
import { TextReveal } from "@/components/ui/text-reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  cta = true,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  cta?: boolean;
  /** Shorter header for pages where the content right below must show without scrolling. */
  compact?: boolean;
}) {
  return (
    <section className={`bg-bone px-5 ${compact ? "pb-8 pt-28 sm:pb-10 sm:pt-32" : "pb-16 pt-36 sm:pb-20 sm:pt-44"}`}>
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">{eyebrow}</p>
        <h1 className={`font-display max-w-4xl uppercase leading-[0.9] text-ink ${compact ? "mt-3 text-4xl sm:text-6xl" : "mt-4 text-5xl sm:text-7xl lg:text-8xl"}`}>
          <TextReveal text={title} />
        </h1>
        <p className={`max-w-2xl leading-relaxed text-muted-foreground ${compact ? "mt-4 text-base sm:text-lg" : "mt-6 text-lg sm:text-xl"}`}>{intro}</p>
        {cta && (
          <div className="mt-9 flex flex-wrap gap-3">
            <MagneticButton asChild variant="espresso">
              <Link href="/quote">Get my quote</Link>
            </MagneticButton>
            <MagneticButton asChild variant="outline-ink">
              <Link href="/work">See our work</Link>
            </MagneticButton>
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, id, center }: { eyebrow: string; title: string; id?: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : undefined}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">{eyebrow}</p>
      <h2 id={id} className="font-display mt-4 text-4xl uppercase leading-[0.92] text-ink sm:text-6xl">
        <TextReveal text={title} />
      </h2>
    </div>
  );
}
