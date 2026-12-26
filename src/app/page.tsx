import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import ReviewsStrip from "@/components/reviews/reviews-strip";
import ReviewsSection from "@/components/reviews/reviews-section";
import { ArrowUpRight, Code2, Megaphone, ShoppingBag, Clapperboard, LayoutGrid, Store } from "lucide-react";
import Endless from "@/components/ui/endless";
import { HeroWordmark } from "@/components/hero-wordmark";
import { MagneticButton } from "@/components/ui/magnetic-button";
import CommunityOrbit, { type OrbitItem } from "@/components/ui/community-orbit";
import WorkFolder from "@/components/work-folder";
import FeatureSection from "@/components/ui/feature-section";
import { SiteShot } from "@/components/feature-visuals";
import { FAQ_GENERAL, FAQ_SCALE, FAQ_SHOPIFY, FAQ_WEBSITES, OVERVIEW_TIERS } from "@/lib/site-data";
import { SERVICE_WORK, STORE_BRAND_WORK } from "@/lib/work";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import { CtaMarquee } from "@/components/ui/cta-marquee";
import { TextReveal } from "@/components/ui/text-reveal";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Shopify Stores and Websites, Australia",
    description: "Store & Scale builds Shopify stores and custom websites for Australian businesses, then makes the content and ad creative that brings buyers back.",
    path: "/",
  }),
  title: { absolute: "Store & Scale | Shopify Stores and Websites, Australia" },
};

const CORRIDOR = ["bynd", "halo", "eay", "earthborne", "globalconnect", "estetica", "onyx", "halo-2", "earthborne-2", "eay-2", "estetica-2", "onyx-2"].map(
  (n) => `/work/m-${n}.webp`,
);

const ORBIT: OrbitItem[] = [
  { kind: "avatar", ring: "outer", angle: 150, src: "/work/m-halo.webp", alt: "HALO" },
  { kind: "pill", ring: "outer", angle: 132, icon: <ShoppingBag />, label: "Shopify stores" },
  { kind: "avatar", ring: "outer", angle: 113, src: "/work/m-bynd.webp", alt: "BYND MOTION" },
  { kind: "status", ring: "outer", angle: 96, label: "Live" },
  { kind: "avatar", ring: "outer", angle: 78, src: "/work/m-earthborne.webp", alt: "Earthborne By Design" },
  { kind: "pill", ring: "outer", angle: 59, icon: <Megaphone />, label: "Meta ads" },
  { kind: "avatar", ring: "outer", angle: 38, src: "/work/m-onyx.webp", alt: "Onyx Global" },
  { kind: "avatar", ring: "inner", angle: 140, src: "/work/m-globalconnect.webp", alt: "The Global Connect" },
  { kind: "pill", ring: "inner", angle: 121, icon: <Code2 />, label: "Custom builds" },
  { kind: "check", ring: "inner", angle: 103 },
  { kind: "avatar", ring: "inner", angle: 84, src: "/work/m-estetica.webp", alt: "Estética Socials" },
  { kind: "pill", ring: "inner", angle: 64, icon: <Clapperboard />, label: "Content" },
  { kind: "avatar", ring: "inner", angle: 44, src: "/work/m-eay.webp", alt: "EAY Electrical" },
];

const FAQ = [...FAQ_SHOPIFY.slice(0, 2), FAQ_WEBSITES[0], FAQ_GENERAL[0], FAQ_SCALE[0]];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">{children}</p>;
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <ReviewsStrip />
      <Endless images={CORRIDOR}>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay sm:text-sm">Shopify stores. Custom websites. Growth.</p>
        <h1 className="sr-only">Build the store. Scale the brand.</h1>
        <HeroWordmark />
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5c5249] sm:text-lg">
          We design and build Shopify stores and custom websites for Australian businesses, then create the content and ad creative that brings buyers back.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <MagneticButton asChild variant="espresso">
            <Link href="/quote">Get my quote</Link>
          </MagneticButton>
          <MagneticButton asChild variant="outline-ink">
            <Link href="#work">See our work</Link>
          </MagneticButton>
        </div>
      </Endless>

      {/* RESULTS ORBIT */}
      <CommunityOrbit
        className="bg-bone"
        items={ORBIT}
        stats={[
          { value: "20+", label: "brands launched online" },
          { value: "5M+", label: "views on content we have created" },
          { value: "$20.61", label: "per lead from our own Meta ads" },
        ]}
        headline={
          <>
            Sites and stores that <span className="text-clay">sell</span>.
          </>
        }
        tags={[
          { icon: <LayoutGrid />, label: "See our work", href: "/work" },
          { icon: <Store />, label: "View pricing", href: "/pricing" },
          { icon: <ArrowUpRight />, label: "Get my quote", href: "/quote" },
        ]}
      />

      {/* SERVICES */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-bone pb-24 pt-8 sm:pb-32">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>What we do</Eyebrow>
          <h2 id="services-heading" className="font-display mt-4 max-w-3xl text-5xl uppercase leading-[0.92] text-ink sm:text-6xl lg:text-7xl">
            <TextReveal text="One team for your site and your growth." />
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <article className="flex flex-col rounded-[32px] bg-espresso p-8 text-bone sm:p-10">
              <h3 className="font-display text-6xl uppercase leading-none sm:text-7xl">Store</h3>
              <p className="mt-6 text-lg leading-relaxed text-sand">Shopify stores and custom websites, designed around your brand and built to load fast on every phone.</p>
              <ul className="mt-8 space-y-3 text-[16px]">
                <li className="border-t border-bone/15 pt-3">Shopify store design and setup</li>
                <li className="border-t border-bone/15 pt-3">Custom websites for trades and service businesses</li>
                <li className="border-t border-bone/15 pt-3">Products loaded, apps and email set up</li>
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                <MagneticButton asChild variant="bone">
                  <Link href="/shopify-stores">Shopify stores</Link>
                </MagneticButton>
                <MagneticButton asChild variant="outline-bone">
                  <Link href="/websites">Websites</Link>
                </MagneticButton>
              </div>
            </article>
            <article className="flex flex-col rounded-[32px] bg-sand p-8 text-ink sm:p-10">
              <h3 className="font-display text-6xl uppercase leading-none sm:text-7xl">
                <span className="text-clay">&amp;</span> Scale
              </h3>
              <p className="mt-6 text-lg leading-relaxed text-[#4a4038]">Once you are live, we help you get seen and get sales.</p>
              <ul className="mt-8 space-y-3 text-[16px]">
                <li className="border-t border-ink/10 pt-3">Posts and short videos for your socials</li>
                <li className="border-t border-ink/10 pt-3">Meta ad creatives made for your brand</li>
                <li className="border-t border-ink/10 pt-3">Guides to run your own ads</li>
              </ul>
              <div className="mt-auto pt-10">
                <MagneticButton asChild variant="espresso">
                  <Link href="/scale">How we help you scale</Link>
                </MagneticButton>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 text-center">
            <Eyebrow>Our work</Eyebrow>
            <h2 id="work-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl lg:text-7xl">
              <TextReveal text="Real brands. Live sites." />
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-[#5c5249]">A few of the brands we build for and look after. Open a folder, then tap a site to scroll through it.</p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-x-6 gap-y-4 md:grid-cols-2">
            <WorkFolder title="Stores and brands" projects={STORE_BRAND_WORK} />
            <WorkFolder title="Service businesses" projects={SERVICE_WORK} art="clay" delay={140} />
          </div>
          <div className="mt-12 text-center">
            <MagneticButton asChild variant="outline-ink">
              <Link href="/work">See more of our work</Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section aria-labelledby="process-heading" className="bg-bone py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="process-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">
            <TextReveal text="Four steps to live." />
          </h2>
          <FeatureSection
            className="mt-10"
            label="How it works, step by step"
                        features={[
              { n: "01", t: "Quote", d: "Answer a few quick questions and we send a fixed quote.", visual: <SiteShot name="The Store & Scale quote form" src="/process/quote.webp" caption="Our quote form, under a minute" /> },
              { n: "02", t: "Design", d: "We design your homepage first so you see the direction before we build.", visual: <SiteShot slug="earthborne" name="Earthborne By Design" /> },
              { n: "03", t: "Build", d: "We build every page, load your products or services, and test on every screen size.", visual: <SiteShot slug="logiplan" name="LogiPlan" phone /> },
              { n: "04", t: "Scale", d: "You go live, and we help you grow with content and ad creative.", visual: <SiteShot name="Store & Scale content plans" src="/process/scale.webp" caption="Our monthly content plans" /> },
            ].map(({ n, t, d, visual }) => ({
              id: n,
              title: t,
              description: d,
              icon: <span className="text-[13px] font-bold">{n}</span>,
              visual,
            }))}
          />
        </div>
      </section>

      {/* PRICING */}
      <ReviewsSection />

      <section id="pricing" aria-label="Pricing" className="scroll-mt-24 bg-white px-5 py-24 sm:py-32">
        <PricingToggle defaultValue="shopify" tiers={OVERVIEW_TIERS} />
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-bone py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">
              <TextReveal text="Good questions." />
            </h2>
            <p className="mt-5 text-lg text-[#5c5249]">
              Anything else? Email{" "}
              <a href="mailto:hello@storeandscale.com" className="font-semibold text-espresso underline underline-offset-4">
                hello@storeandscale.com
              </a>
            </p>
          </div>
          <div>
            <Accordion items={FAQ} defaultOpen={["shopify-fee"]} />
            <Link href="/faq" className="mt-6 inline-block font-semibold text-espresso underline underline-offset-4">
              See all questions
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaMarquee
        badge="Ready when you are"
        heading="Ready to build yours?"
        note="Tell us what you need in under a minute. We reply with a fixed quote."
        marqueePhrase="Store & Scale"
        button={{ label: "Get my quote", href: "/quote" }}
      />
    </>
  );
}
