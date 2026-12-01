import { CtaMarquee } from "@/components/ui/cta-marquee";

export default function PageCta() {
  return (
    <CtaMarquee
      badge="Ready when you are"
      heading="Ready to build yours?"
      note="Tell us what you need in under a minute. We reply with a fixed quote."
      marqueePhrase="Store & Scale"
      button={{ label: "Get my quote", href: "/quote" }}
    />
  );
}
