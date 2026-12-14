import ImmersiveFullscreenNav from "@/components/ui/immersive-full-screen-nav";

const LINKS = [
  { label: "Work", href: "/work" },
  { label: "Shopify stores", href: "/shopify-stores" },
  { label: "Websites", href: "/websites" },
  { label: "Scale", href: "/scale" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Get a quote", href: "/quote" },
];

export default function SiteNav() {
  return (
    <ImmersiveFullscreenNav
      links={LINKS}
      tagline="Build the store. Scale the brand."
      location="Australian owned. Working with brands Australia-wide."
      images={[
        { src: "/work/d-halo.webp", alt: "HALO Shopify store" },
        { src: "/work/d-earthborne.webp", alt: "Earthborne By Design website" },
      ]}
    />
  );
}
