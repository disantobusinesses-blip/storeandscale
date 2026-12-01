import Link from "next/link";
import { TextReveal } from "@/components/ui/text-reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  cta = true,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  cta?: boolean;
}) {
  return (
    <section className="bg-bone px-5 pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">{eyebrow}</p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl uppercase leading-[0.9] text-ink sm:text-7xl lg:text-8xl">
          <TextReveal text={title} />
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#5c5249] sm:text-xl">{intro}</p>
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
