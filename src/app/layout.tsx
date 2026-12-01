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
    default: "Store & Scale | Shopify Stores and Custom Websites, Melbourne",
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
  themeColor: "#473126",
  width: "device-width",
  initialScale: 1,
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Store & Scale",
  url: SITE,
  email: "hello@storeandscale.com",
  image: `${SITE}/opengraph-image.png`,
  description:
    "Shopify store design and custom website development for Australian businesses, plus SEO content and ad creative.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Essendon",
    addressRegion: "VIC",
    postalCode: "3041",
    addressCountry: "AU",
  },
  areaServed: { "@type": "Country", name: "Australia" },
  priceRange: "$859 to $6,999 AUD",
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
