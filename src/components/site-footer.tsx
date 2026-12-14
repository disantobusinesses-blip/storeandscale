import Link from "next/link";
import { AtSign, MapPin, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const SERVICES = [
  { label: "Shopify stores", href: "/shopify-stores" },
  { label: "Websites", href: "/websites" },
  { label: "Content and ad creative", href: "/scale" },
  { label: "Pricing", href: "/pricing" },
  { label: "Get a quote", href: "/quote" },
];

const COMPANY = [
  { label: "About", href: "/about" },
  { label: "Our work", href: "/work" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms and conditions", href: "/terms" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink pb-16 pt-20 text-bone">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl uppercase leading-none">
            Store <span className="text-clay">&amp;</span> Scale
          </p>
          <p className="mt-4 text-lg text-sand">Build the store. Scale the brand.</p>
          <a href="mailto:hello@storeandscale.com" className="mt-8 inline-block text-lg font-semibold underline decoration-clay underline-offset-4 hover:text-sand">
            hello@storeandscale.com
          </a>
          <p className="mt-2 text-sand/70">Australian owned. Working with brands Australia-wide.</p>
          <p className="mt-4 flex items-center gap-2 text-sand">
            <MapPin aria-hidden className="size-4 text-clay" />
            {BUSINESS.localityLine}
          </p>
          {(BUSINESS.instagramUrl || BUSINESS.googleProfileUrl) && (
            <ul className="mt-6 flex flex-wrap gap-3" aria-label="Store & Scale profiles">
              {BUSINESS.instagramUrl && (
                <li>
                  <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-4 py-2 text-sm font-semibold hover:border-sand hover:text-sand">
                    <AtSign aria-hidden className="size-4" /> Instagram
                  </a>
                </li>
              )}
              {BUSINESS.googleProfileUrl && (
                <li>
                  <a href={BUSINESS.googleProfileUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-4 py-2 text-sm font-semibold hover:border-sand hover:text-sand">
                    <Star aria-hidden className="size-4" /> Google reviews
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        <nav aria-label="Footer services">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sand/60">Services</p>
          <ul className="mt-4 space-y-3">
            {SERVICES.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-sand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer company">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sand/60">Company</p>
          <ul className="mt-4 space-y-3">
            {COMPANY.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-sand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-16 max-w-6xl border-t border-bone/10 px-5 pt-6 text-sm text-sand/60">
        <p>Store &amp; Scale is a business name of AI Capital Holdings Pty Ltd, ABN 38 693 023 371.</p>
        <p className="mt-1">All prices exclude GST.</p>
      </div>
    </footer>
  );
}
