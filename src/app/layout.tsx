import type { Metadata, Viewport } from "next";
import { BUSINESS, FOUNDER_ID, ORG_ID, SAME_AS } from "@/lib/business";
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
    "Store & Scale builds Shopify stores and custom websites for Australian businesses, then makes the content and ad creative that brings buyers back.",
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

// Organization + WebSite, sitewide. Locality only, no street address: the
// business runs Australia-wide with no public shopfront.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: BUSINESS.name,
      alternateName: BUSINESS.alternateName,
      url: SITE,
      logo: { "@type": "ImageObject", url: BUSINESS.logo },
      image: `${SITE}/opengraph-image.png`,
      email: BUSINESS.email,
      description:
        "Shopify store design and custom website development for Australian businesses, plus content and ad creative.",
      founder: { "@id": FOUNDER_ID },
      legalName: BUSINESS.legalName,
      taxID: BUSINESS.abn,
      parentOrganization: {
        "@type": "Organization",
        name: BUSINESS.legalName,
        taxID: BUSINESS.abn,
        identifier: { "@type": "PropertyValue", propertyID: "ABN", value: BUSINESS.abn },
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: BUSINESS.locality,
        addressRegion: BUSINESS.region,
        postalCode: BUSINESS.postcode,
        addressCountry: BUSINESS.country,
      },
      areaServed: { "@type": "Country", name: "Australia" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: BUSINESS.email,
        areaServed: "AU",
        availableLanguage: "English",
      },
      ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: BUSINESS.name,
      alternateName: BUSINESS.alternateName,
      url: SITE,
      inLanguage: "en-AU",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: BUSINESS.founder,
      jobTitle: "Founder",
      url: `${SITE}/about`,
      worksFor: { "@id": ORG_ID },
    },
  ],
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
