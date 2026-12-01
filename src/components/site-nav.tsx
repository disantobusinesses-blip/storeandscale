import Image from "next/image";
import Link from "next/link";
import FloatingMenu from "@/components/ui/floating-menu";
import { MagneticButton } from "@/components/ui/magnetic-button";

const MENU = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Get a quote", href: "/quote" },
];

export default function SiteNav() {
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[90] px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full bg-espresso/90 py-2 pl-2 pr-2 shadow-[0_12px_30px_-18px_rgba(17,17,17,0.6)] backdrop-blur-md">
          <Link href="/" className="flex items-center gap-3 rounded-full pr-3 outline-none focus-visible:ring-2 focus-visible:ring-bone" aria-label="Store & Scale home">
            <Image src="/brand/ss-monogram.png" alt="" width={40} height={40} className="rounded-full" priority />
            <span className="font-display text-[17px] uppercase tracking-tight text-bone">
              Store <span className="text-clay">&amp;</span> Scale
            </span>
          </Link>
          <MagneticButton asChild variant="bone" className="min-h-10 px-5 py-2 text-sm">
            <Link href="/quote">Get my quote</Link>
          </MagneticButton>
        </div>
      </header>
      <FloatingMenu items={MENU} />
    </>
  );
}
