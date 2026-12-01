import Link from "next/link";
import { Store, ShoppingBag, MonitorSmartphone } from "lucide-react";
import Endless from "@/components/ui/endless";
import { MagneticButton } from "@/components/ui/magnetic-button";
import NumberTicker from "@/components/ui/number-ticker";
import { ExecutivePricingPlan } from "@/components/ui/executive-pricing-plan";
import { Accordion } from "@/components/ui/accordion";
import { CtaMarquee } from "@/components/ui/cta-marquee";
import WorkGrid from "@/components/work-grid";

const CORRIDOR = [
  "bynd", "halo", "eay", "earthborne", "globalconnect", "estetica",
  "onyx", "halo-2", "earthborne-2", "eay-2", "estetica-2", "onyx-2",
].map((n) => `/work/m-${n}.webp`);

const FAQ = [
  {
    id: "shopify-fee",
    title: "Do I pay Shopify as well?",
    content: "Yes. Shopify charges its own monthly plan directly to you. Our store care plan covers updates, fixes and support on top of that.",
  },
  {
    id: "edit",
    title: "Can I edit my store myself?",
    content: "Yes. Shopify stores are managed in your own Shopify admin, so you can add products and change prices any time.",
  },
  {
    id: "monthly",
    title: "Is there a monthly cost for websites?",
    content: "Yes. Every custom website includes a monthly hosting plan so your site stays fast, secure and backed up.",
  },
  {
    id: "quotes",
    title: "How do quotes work?",
    content: "Answer a few quick questions in our quote form. We reply by email with a fixed price for your project.",
  },
  {
    id: "ads",
    title: "Do you run ads for us?",
    content: "We create ad creatives for your brand, and we publish guides that show you how to run Meta ads yourself.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO: Endless corridor of client sites */}
      <Endless images={CORRIDOR}>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sand sm:text-sm">
          Shopify stores. Custom websites. Growth.
        </p>
        <h1 className="font-display mt-5 max-w-4xl text-[13vw] uppercase leading-[0.88] text-bone sm:text-7xl lg:text-[104px]">
          Build the store.
          <br />
          <span className="text-clay">Scale</span> the brand.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-sand sm:text-lg">
          We design and build Shopify stores and custom websites for Australian businesses, then create the content and ad
          creative that brings buyers back.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <MagneticButton asChild variant="bone">
            <Link href="/quote">Get my quote</Link>
          </MagneticButton>
          <MagneticButton asChild variant="outline-bone">
            <Link href="#work">See our work</Link>
          </MagneticButton>
        </div>
      </Endless>

      {/* RESULTS */}
      <section aria-labelledby="results-heading" className="border-b border-[#e2d9cc] bg-bone py-16 sm:py-20">
        <h2 id="results-heading" className="sr-only">Results</h2>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-3">
          <div>
            <p className="font-display text-6xl text-growth sm:text-7xl">
              <NumberTicker target={20} />+
            </p>
            <p className="mt-3 max-w-[16rem] text-[#5c5249]">businesses we have built for</p>
          </div>
          <div>
            <p className="font-display text-6xl text-growth sm:text-7xl">
              $<NumberTicker target={10000} delay={0.15} />+
            </p>
            <p className="mt-3 max-w-[18rem] text-[#5c5249]">job won by a client from one blog post we wrote</p>
          </div>
          <div>
            <p className="font-display text-6xl text-growth sm:text-7xl">
              $<NumberTicker target={20.61} decimals={2} delay={0.3} />
            </p>
            <p className="mt-3 max-w-[16rem] text-[#5c5249]">cost per lead on our own Meta ad campaign</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-bone py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">What we do</p>
          <h2 id="services-heading" className="font-display mt-4 max-w-3xl text-5xl uppercase leading-[0.92] text-ink sm:text-6xl lg:text-7xl">
            One team for your site and your growth.
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <article className="flex flex-col rounded-[32px] bg-espresso p-8 text-bone sm:p-10">
              <h3 className="font-display text-6xl uppercase leading-none sm:text-7xl">Store</h3>
              <p className="mt-6 text-lg leading-relaxed text-sand">
                Shopify stores and custom websites, designed around your brand and built to load fast on every phone.
              </p>
              <ul className="mt-8 space-y-3 text-[16px]">
                <li className="border-t border-bone/15 pt-3">Shopify store design and setup</li>
                <li className="border-t border-bone/15 pt-3">Custom websites for trades and service businesses</li>
                <li className="border-t border-bone/15 pt-3">Products loaded, apps and email set up</li>
              </ul>
              <div className="mt-10">
                <MagneticButton asChild variant="bone">
                  <Link href="/quote">Quote my build</Link>
                </MagneticButton>
              </div>
            </article>
            <article className="flex flex-col rounded-[32px] bg-sand p-8 text-ink sm:p-10">
              <h3 className="font-display text-6xl uppercase leading-none sm:text-7xl">
                <span className="text-clay">&amp;</span> Scale
              </h3>
              <p className="mt-6 text-lg leading-relaxed text-[#4a4038]">Once you are live, we help you get found and get sales.</p>
              <ul className="mt-8 space-y-3 text-[16px]">
                <li className="border-t border-ink/10 pt-3">SEO blog content that targets buying searches</li>
                <li className="border-t border-ink/10 pt-3">Meta ad creatives made for your brand</li>
                <li className="border-t border-ink/10 pt-3">Guides to run your own ads</li>
              </ul>
              <div className="mt-10">
                <MagneticButton asChild variant="espresso">
                  <Link href="/quote">Quote my growth plan</Link>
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
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Our work</p>
            <h2 id="work-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl lg:text-7xl">
              Real brands. Live sites.
            </h2>
          </div>
          <WorkGrid />
        </div>
      </section>

      {/* PROCESS */}
      <section aria-labelledby="process-heading" className="bg-bone py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">How it works</p>
          <h2 id="process-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">
            Four steps to live.
          </h2>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Quote", "Answer a few quick questions and we send a fixed quote."],
              ["02", "Design", "We design your homepage first so you see the direction before we build."],
              ["03", "Build", "We build every page, load your products or services, and test on every screen size."],
              ["04", "Scale", "You go live, and we help you grow with content and ad creative."],
            ].map(([n, t, d]) => (
              <li key={n} className="rounded-[24px] border border-[#e2d9cc] bg-white p-7">
                <p className="font-display text-5xl text-clay">{n}</p>
                <h3 className="mt-6 text-xl font-bold text-ink">{t}</h3>
                <p className="mt-2 leading-relaxed text-[#5c5249]">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" aria-label="Pricing" className="scroll-mt-24 bg-white px-5 py-24 sm:py-32">
        <ExecutivePricingPlan
          eyebrow="Pricing"
          title="Clear starting prices."
          description="All prices exclude GST. Every site includes a monthly hosting or store care plan."
          tiers={[
            {
              id: "single",
              name: "Single page or single product",
              icon: MonitorSmartphone,
              quote: "A one-page site for a trade business, or a Shopify store for one product.",
              price: "$859",
              period: "From",
              ctaLabel: "Get my quote",
              ctaHref: "/quote",
              features: ["One page or one product", "Mobile-first design", "Enquiry form or checkout set up", "Google Analytics set up"],
            },
            {
              id: "shopify",
              name: "Shopify stores",
              icon: ShoppingBag,
              popular: true,
              quote: "From a styled theme with up to 10 products to a fully custom store.",
              price: "$1,999",
              period: "From",
              ctaLabel: "Get my quote",
              ctaHref: "/quote",
              features: [
                "Up to 10, 20 or 50 products loaded",
                "Apps for reviews, upsells and more",
                "Welcome and abandoned cart emails",
                "1 free blog a month on Growth and Premium",
              ],
            },
            {
              id: "custom",
              name: "Custom websites",
              icon: Store,
              quote: "Fast, custom-built sites for trades and service businesses.",
              price: "$1,999",
              period: "From",
              ctaLabel: "Get my quote",
              ctaHref: "/quote",
              features: ["Custom design, no templates", "Built for speed and Google", "Enquiry forms with spam protection", "Hosting and updates plan"],
            },
          ]}
        />
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-bone py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">FAQ</p>
            <h2 id="faq-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">
              Good questions.
            </h2>
            <p className="mt-5 text-lg text-[#5c5249]">
              Anything else? Email{" "}
              <a href="mailto:hello@storeandscale.com" className="font-semibold text-espresso underline underline-offset-4">
                hello@storeandscale.com
              </a>
            </p>
          </div>
          <Accordion items={FAQ} defaultOpen={["shopify-fee"]} />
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
