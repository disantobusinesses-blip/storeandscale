import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Gauge, MapPin, MessageSquareText, Search, ShieldCheck, PencilRuler } from "lucide-react";
import PageHeader, { SectionHeading } from "@/components/page-header";
import PageCta from "@/components/page-cta";
import { PricingToggle } from "@/components/ui/pricing-toggle";
import { Accordion } from "@/components/ui/accordion";
import WorkFolder from "@/components/work-folder";
import FeatureSection from "@/components/ui/feature-section";
import { SiteShot } from "@/components/feature-visuals";
import { BRAND_WORK, FAQ_WEBSITES, SERVICE_WORK, WEBSITE_TIERS } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Custom Websites for Trades and Services",
  description: "Fast, custom-built websites for Australian trades and service businesses, designed to win enquiries and be found on Google. From AUD $859 plus GST.",
  path: "/websites",
});

const INCLUDED = [
  { icon: PencilRuler, title: "Custom design", text: "Designed for your business from scratch. No templates, no page builders.", shot: { slug: "earthborne", name: "Earthborne By Design" } },
  { icon: Gauge, title: "Fast on every phone", text: "Built on modern code and hosting, so pages load in a blink.", shot: { slug: "logiplan", name: "LogiPlan", phone: true } },
  { icon: Search, title: "Built for Google", text: "Clean structure, page titles and descriptions, and a quarterly SEO audit.", shot: { slug: "eay", name: "EAY Electrical" } },
  { icon: MessageSquareText, title: "Enquiries that reach you", text: "Quote and contact forms that land straight in your inbox.", shot: { slug: "logiplan", name: "LogiPlan" } },
  { icon: ShieldCheck, title: "Spam protection", text: "Every form is protected, so you only hear from real customers.", shot: { slug: "tamar", name: "Tamar Cabinets" } },
  { icon: MapPin, title: "Get found locally", text: "Google Business Profile and Search Console set up on Growth and Premium, with a guide to running your profile yourself.", shot: { slug: "jpp", name: "Just Pro Plumbing", phone: true } },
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
          <FeatureSection
            className="mt-10"
            label="What you get with a website"
            features={INCLUDED.map(({ icon: Icon, title, text, shot }, i) => ({
              id: title,
              title,
              description: text,
              icon: <Icon aria-hidden="true" />,
              visual: <SiteShot {...shot} main={i === 0} />,
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="sites" className="bg-white px-5 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Recent sites" title="See them live." id="sites" center />
          <div className="mx-auto mt-6 grid max-w-4xl gap-x-6 gap-y-4 md:grid-cols-2">
            <WorkFolder title="Service businesses" projects={SERVICE_WORK} />
            <WorkFolder title="Brands and platforms" projects={BRAND_WORK} art="clay" delay={140} />
          </div>
          <p className="mx-auto mt-12 max-w-xl text-center text-muted-foreground">
            Want to see how one came together? Read the{" "}
            <Link href="/blog/electrician-website-design-melbourne-eay-electrical-case-study" className="font-semibold text-espresso underline underline-offset-4">
              EAY Electrical case study
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 bg-bone px-5 py-24 sm:py-32">
        <PricingToggle
          tiers={WEBSITE_TIERS}
          defaultValue="growth"
          eyebrow="Website packages"
          title="Pick your website."
          description="Prices exclude GST. Every website needs a monthly hosting plan: AUD $59 a month plus GST for hosting only, or AUD $99 a month plus GST with one minor change a month."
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
