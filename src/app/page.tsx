import Link from "next/link";
import { ArrowUpRight, Code2, Megaphone, ShoppingBag, Clapperboard, Sparkles, Store } from "lucide-react";
import Endless from "@/components/ui/endless";
import { MagneticButton } from "@/components/ui/magnetic-button";
import CommunityOrbit, { type OrbitItem } from "@/components/ui/community-orbit";
import { AnimatedFolder, type FolderProject } from "@/components/ui/animated-folder";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import { CtaMarquee } from "@/components/ui/cta-marquee";
import { TextReveal } from "@/components/ui/text-reveal";
import { FluidType } from "@/components/ui/fluid-type";
import WorkGrid from "@/components/work-grid";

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

const SHOPIFY_WORK: FolderProject[] = [{ id: "halo", title: "HALO", url: "https://haloluggage.com", image: "/work/d-halo.webp", thumb: "/work/m-halo.webp" }];

const CUSTOM_WORK: FolderProject[] = [
  { id: "earthborne", title: "Earthborne By Design", url: "https://www.earthbornebydesign.com.au", image: "/work/d-earthborne.webp", thumb: "/work/m-earthborne.webp" },
  { id: "eay", title: "EAY Electrical", url: "https://eayelectrical.com.au", image: "/work/d-eay.webp", thumb: "/work/m-eay.webp" },
  { id: "bynd", title: "BYND MOTION", url: "https://byndmotion.com", image: "/work/d-bynd.webp", thumb: "/work/m-bynd.webp" },
];

const BRAND_WORK: FolderProject[] = [
  { id: "onyx", title: "Onyx Global", url: "https://onyxglobal.com.au", image: "/work/d-onyx.webp", thumb: "/work/m-onyx.webp" },
  { id: "estetica", title: "Estética Socials", url: "https://esteticasydney.com", image: "/work/d-estetica.webp", thumb: "/work/m-estetica.webp" },
  { id: "globalconnect", title: "The Global Connect", url: "https://theglobalconnect.com.au", image: "/work/d-globalconnect.webp", thumb: "/work/m-globalconnect.webp" },
];

const FAQ = [
  { id: "shopify-fee", title: "Do I pay Shopify as well?", content: "Yes. Shopify charges its own monthly plan directly to you. Our store care plan covers updates, fixes and support on top of that." },
  { id: "edit", title: "Can I edit my store myself?", content: "Yes. Shopify stores are managed in your own Shopify admin, so you can add products and change prices any time." },
  { id: "monthly", title: "Is there a monthly cost for websites?", content: "Yes. Every custom website includes a monthly hosting plan so your site stays fast, secure and backed up." },
  { id: "quotes", title: "How do quotes work?", content: "Answer a few quick questions in our quote form. We reply by email with a fixed price for your project." },
  { id: "ads", title: "Do you run ads for us?", content: "We create ad creatives for your brand, and we publish guides that show you how to run Meta ads yourself." },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">{children}</p>;
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <Endless images={CORRIDOR}>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sand sm:text-sm">Shopify stores. Custom websites. Growth.</p>
        <h1 className="font-display mt-5 max-w-4xl text-[13vw] uppercase leading-[0.88] text-bone sm:text-7xl lg:text-[104px]">
          Build the store.
          <br />
          <span className="text-clay">Scale</span> the brand.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-sand sm:text-lg">
          We design and build Shopify stores and custom websites for Australian businesses, then create the content and ad creative that brings buyers back.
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

      {/* RESULTS ORBIT */}
      <CommunityOrbit
        className="bg-bone"
        items={ORBIT}
        stats={[
          { value: "20+", label: "businesses we have built for" },
          { value: "$10,000+", label: "job won by a client from one blog post we wrote" },
          { value: "$20.61", label: "cost per lead on our own Meta ad campaign" },
        ]}
        headline={
          <>
            Sites and stores that <span className="text-clay">sell</span>.
          </>
        }
        tags={[
          { icon: <Sparkles />, label: "See our work", href: "#work" },
          { icon: <Store />, label: "View pricing", href: "#pricing" },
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
              <p className="mt-6 text-lg leading-relaxed text-[#4a4038]">Once you are live, we help you get seen and get sales.</p>
              <ul className="mt-8 space-y-3 text-[16px]">
                <li className="border-t border-ink/10 pt-3">Posts and short videos for your socials</li>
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
            <Eyebrow>Our work</Eyebrow>
            <h2 id="work-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl lg:text-7xl">
              <TextReveal text="Real brands. Live sites." />
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-[#5c5249]">Open a folder, then tap a site to see it up close.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <AnimatedFolder title="Shopify stores" projects={SHOPIFY_WORK} />
            <AnimatedFolder title="Service businesses" projects={CUSTOM_WORK} />
            <AnimatedFolder title="Brands and platforms" projects={BRAND_WORK} />
          </div>
          <h3 className="font-display mb-8 mt-24 text-center text-3xl uppercase text-ink sm:text-4xl">Every project</h3>
          <WorkGrid />
        </div>
      </section>

      {/* PROCESS */}
      <section aria-labelledby="process-heading" className="bg-bone py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="process-heading" className="font-display mt-4 text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">
            <TextReveal text="Four steps to live." />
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
        <PricingToggle
          defaultValue="shopify"
          tiers={[
            {
              value: "shopify",
              label: "Shopify stores",
              title: "Shopify stores",
              price: "$1,999",
              description: "From a styled theme with up to 10 products to a fully custom store with up to 50.",
              note: "+ GST. Store care plan from $59 a month.",
              features: [
                "Starter: up to 10 products, from $1,999",
                "Growth: up to 20 products, from $3,499",
                "Premium: up to 50 products, from $5,999",
                "Apps for reviews, upsells and more",
                "Welcome and abandoned cart emails on Growth and Premium",
                "1 free blog a month on Growth and Premium",
              ],
            },
            {
              value: "websites",
              label: "Websites",
              title: "Custom websites",
              price: "$1,999",
              description: "Fast, custom-built sites for trades and service businesses.",
              note: "+ GST. Hosting plan from $59 a month.",
              features: [
                "Starter from $1,999",
                "Growth from $2,999",
                "Premium from $6,999",
                "Custom design, no templates",
                "Built for speed and Google",
                "Enquiry forms with spam protection",
              ],
            },
            {
              value: "single",
              label: "Single page",
              title: "Single page or single product",
              price: "$859",
              description: "A one-page site for a trade business, or a Shopify store for one product.",
              note: "+ GST. Hosting or store care from $59 a month.",
              features: ["One page or one product", "Mobile-first design", "Enquiry form or checkout set up", "Google Analytics set up"],
            },
          ]}
        />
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
          <Accordion items={FAQ} defaultOpen={["shopify-fee"]} />
        </div>
      </section>

      {/* LIQUID GLASS WORDMARK */}
      <section aria-label="Store and Scale" className="relative h-[44vh] min-h-[300px] bg-ink sm:h-[62vh] sm:min-h-[420px]">
        <FluidType
          lines={["STORE &", "SCALE"]}
          colors={["#473126", "#e8dccb", "#9e684c", "#f2c9a6"]}
          outline="rgba(248,247,244,0.28)"
          className="font-display uppercase"
        />
        <p className="pointer-events-none absolute bottom-6 left-0 right-0 text-center text-xs font-semibold uppercase tracking-[0.2em] text-sand/50">
          Move across the words
        </p>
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
