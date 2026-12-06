import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE = "https://storeandscale.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Store & Scale | Shopify Stores and Websites, Australia",
    template: "%s | Store & Scale",
  },
  description:
    "Store & Scale designs and builds Shopify stores and custom websites for Australian businesses, then creates the content and ad creative that brings buyers back.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Store & Scale",
    title: "Store & Scale | Build the store. Scale the brand.",
    description:
      "Shopify stores and custom websites for Australian businesses, plus the content and ad creative that brings buyers back.",
    locale: "en_AU",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f4",
  width: "device-width",
  initialScale: 1,
};

// Organization rather than LocalBusiness: Store & Scale works Australia-wide
// with no public shopfront, and the home address is deliberately not published.
// LocalBusiness requires a full street address, Organization does not.
const schema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Store & Scale",
  legalName: "AI Capital Holdings Pty Ltd",
  url: SITE,
  logo: `${SITE}/brand/ss-monogram.png`,
  image: `${SITE}/opengraph-image.png`,
  email: "hello@storeandscale.com",
  description:
    "Shopify store design and custom website development for Australian businesses, plus content and ad creative.",
  areaServed: { "@type": "Country", name: "Australia" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "hello@storeandscale.com",
    areaServed: "AU",
    availableLanguage: "English",
  },
  taxID: "38 693 023 371",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bone"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  );
}
