import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Gauge, MapPin, MessageSquareText, Search, ShieldCheck, Sparkles } from "lucide-react";
import PageHeader, { SectionHeading } from "@/components/page-header";
import PageCta from "@/components/page-cta";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import { AnimatedFolder } from "@/components/ui/animated-folder";
import { BRAND_WORK, FAQ_WEBSITES, SERVICE_WORK, WEBSITE_TIERS } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Custom Websites for Trades and Services",
  description: "Fast, custom-built websites for Australian trades and service businesses, designed to win enquiries and be found on Google. From AUD $859 + GST.",
  path: "/websites",
});

const INCLUDED = [
  { icon: Sparkles, title: "Custom design", text: "Designed for your business from scratch. No templates, no page builders." },
  { icon: Gauge, title: "Fast on every phone", text: "Built on modern code and hosting, so pages load in a blink." },
  { icon: Search, title: "Built for Google", text: "Clean structure, page titles and descriptions, and a quarterly SEO audit." },
  { icon: MessageSquareText, title: "Enquiries that reach you", text: "Quote and contact forms that land straight in your inbox." },
  { icon: ShieldCheck, title: "Spam protection", text: "Every form is protected, so you only hear from real customers." },
  { icon: MapPin, title: "Get found locally", text: "Google Business Profile and Search Console set up on Growth and Premium, with a guide to running your profile yourself." },
];

export default function WebsitesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Custom websites"
        title="Websites that win the job."
        intro="Fast, custom-built websites for trades and service businesses, designed to turn visitors into enquiries."
      />

      <section aria-labelledby="included" className="bg-bone px-5 pb-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="What you get" title="Built properly from day one." id="included" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[24px] border border-[#e2d9cc] bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sand text-espresso">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#5c5249]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="sites" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Recent sites" title="See them live." id="sites" center />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <AnimatedFolder title="Service businesses" projects={SERVICE_WORK} />
            <AnimatedFolder title="Brands and platforms" projects={BRAND_WORK} />
          </div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 bg-bone px-5 py-24 sm:py-32">
        <PricingToggle
          tiers={WEBSITE_TIERS}
          defaultValue="growth"
          eyebrow="Website packages"
          title="Pick your website."
          description="Prices exclude GST. Every website needs a monthly hosting plan: $59 for hosting only, or $99 with one minor change a month."
        />
      </section>

      <section aria-labelledby="web-faq" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Website questions." id="web-faq" />
          <Accordion items={FAQ_WEBSITES} defaultOpen={["monthly"]} />
        </div>
      </section>

      <PageCta />
    </>
  );
}
