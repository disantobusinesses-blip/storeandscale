import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { BookOpen, Clapperboard, Megaphone } from "lucide-react";
import PageHeader, { SectionHeading } from "@/components/page-header";
import FeatureSection from "@/components/ui/feature-section";
import { PointsVisual } from "@/components/feature-visuals";
import PageCta from "@/components/page-cta";
import { Accordion } from "@/components/ui/accordion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import NumberTicker from "@/components/ui/number-ticker";
import { FAQ_SCALE } from "@/lib/site-data";
import { ContentPlanCards, ContentPlanExtras } from "@/components/content-plans";

export const metadata: Metadata = pageMetadata({
  title: "Content Plans and Meta Ad Creatives for Brands",
  description: "Monthly content plans for Australian brands: carousels and animated reels from AUD $429 a month plus GST, no lock-in. Plus ready-to-run Meta ad creatives.",
  path: "/scale",
});

const SERVICES = [
  {
    icon: Clapperboard,
    title: "Content",
    text: "Carousels and animated reels for Instagram, TikTok and Facebook, made to match your brand and keep your feed active.",
    points: ["Four monthly plans, from 6 to 30 posts", "Animated reels on Growth and above", "Delivered ready to post"],
  },
  {
    icon: Megaphone,
    title: "Ad creatives",
    text: "Ready-to-run Meta ads built around your products, with fresh variations so you always have something new to test.",
    points: ["Static and video ads", "Hooks and copy written for you", "New variations every month"],
  },
  {
    icon: BookOpen,
    title: "Guides",
    text: "Prefer to run ads yourself? Our guide will walk you through setting up and running Meta ads step by step.",
    points: ["Step-by-step Meta ads setup", "Written for small brands", "Coming soon"],
  },
];

export default function ScalePage() {
  return (
    <>
      <PageHeader
        compact
        cta={false}
        eyebrow="Content plans"
        title="Get seen. Get sales."
        intro="Carousels and animated reels made for your brand every month, delivered ready to post. Four plans, month to month, no lock-in."
      />

      <section aria-labelledby="plans" className="bg-bone px-5 pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <h2 id="plans" className="sr-only">
            Content plans and prices
          </h2>
          <ContentPlanCards cta />
          <ContentPlanExtras />
        </div>
      </section>

      <section aria-label="Proof" className="bg-ink px-5 py-20 text-bone">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2">
          <div>
            <p className="font-display text-6xl text-[#7fc48a] sm:text-7xl">
              <NumberTicker target={5} />M+
            </p>
            <p className="mt-3 max-w-xs text-sand">views on content we have created</p>
          </div>
          <div>
            <p className="font-display text-6xl text-[#7fc48a] sm:text-7xl">
              <span className="font-sans text-sm font-semibold tracking-[0.12em] text-sand">AUD </span>$<NumberTicker target={20.61} decimals={2} delay={0.15} />
            </p>
            <p className="mt-3 max-w-xs text-sand">per lead from our own Meta ads</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="services" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="What we do" title="Three ways we help you grow." id="services" />
          <FeatureSection
            className="mt-10 [&_[role=tab][aria-selected=true]]:bg-bone"
            label="Ways we help you grow"
            visualClassName="h-[24rem]"
            features={SERVICES.map(({ icon: Icon, title, text, points }) => ({
              id: title,
              title,
              description: (
                <>
                  {text}
                  <span className="mt-3 block space-y-1.5 text-ink/80 @3xl:hidden">
                    {points.map((pt) => (
                      <span key={pt} className="block border-t border-[#ece4d8] pt-1.5">
                        {pt}
                      </span>
                    ))}
                  </span>
                </>
              ),
              icon: <Icon aria-hidden="true" />,
              visual: <PointsVisual title={title} points={points} />,
            }))}
          />
          <div className="mt-12 rounded-[28px] bg-sand p-8 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-10">
            <div>
              <h3 className="text-2xl font-bold text-ink">Need ad creatives too?</h3>
              <p className="mt-2 max-w-xl text-[#4a4038]">Ad creatives are quoted on how many you need each month. Tell us and we send a fixed price.</p>
            </div>
            <MagneticButton asChild variant="espresso" className="mt-6 sm:mt-0">
              <Link href="/quote">Get a quote</Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      <section aria-labelledby="scale-faq" className="bg-bone px-5 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Growth questions." id="scale-faq" />
          <Accordion items={FAQ_SCALE} defaultOpen={["ads"]} />
        </div>
      </section>

      <PageCta />
    </>
  );
}
