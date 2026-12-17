import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { BookOpen, Clapperboard, Megaphone } from "lucide-react";
import PageHeader, { SectionHeading } from "@/components/page-header";
import PageCta from "@/components/page-cta";
import { Accordion } from "@/components/ui/accordion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import NumberTicker from "@/components/ui/number-ticker";
import { FAQ_SCALE } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Content and Meta Ad Creatives for Brands",
  description: "Social content, short-form videos and ready-to-run Meta ad creatives for Australian ecommerce brands, plus simple guides so you can run your own ads.",
  path: "/scale",
});

const SERVICES = [
  {
    icon: Clapperboard,
    title: "Content",
    text: "Posts and short videos for Instagram, TikTok and Facebook, made to match your brand and keep your feed active.",
    points: ["Monthly content packs", "Short-form video", "Captions written for you"],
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
        eyebrow="Scale"
        title="Get seen. Get sales."
        intro="Once your store or site is live, we create the content and ad creative that brings buyers in and keeps them coming back."
      />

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
              $<NumberTicker target={20.61} decimals={2} delay={0.15} />
            </p>
            <p className="mt-3 max-w-xs text-sand">per lead from our own Meta ads</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="services" className="bg-bone px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="What we do" title="Three ways we help you grow." id="services" />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, text, points }) => (
              <li key={title} className="flex flex-col rounded-[28px] border border-[#e2d9cc] bg-white p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-bone">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-6 text-4xl uppercase text-ink">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#5c5249]">{text}</p>
                <ul className="mt-6 space-y-2.5 text-[15px] text-ink/80">
                  {points.map((pt) => (
                    <li key={pt} className="border-t border-[#ece4d8] pt-2.5">
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-[28px] bg-sand p-8 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-10">
            <div>
              <h3 className="text-2xl font-bold text-ink">Content plans from $429 a month</h3>
              <p className="mt-2 max-w-xl text-[#4a4038]">Four monthly content plans from AUD $429 to AUD $1,799 plus GST, month to month with no lock-in. Ad creatives are quoted on how many you need.</p>
            </div>
            <MagneticButton asChild variant="espresso" className="mt-6 sm:mt-0">
              <Link href="/quote">Quote my growth plan</Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      <section aria-labelledby="scale-faq" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Growth questions." id="scale-faq" />
          <Accordion items={FAQ_SCALE} defaultOpen={["ads"]} />
        </div>
      </section>

      <PageCta />
    </>
  );
}
