import ImmersiveFullscreenNav from "@/components/ui/immersive-full-screen-nav";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Get a quote", href: "/quote" },
];

export default function SiteNav() {
  return (
    <ImmersiveFullscreenNav
      links={LINKS}
      tagline="Build the store. Scale the brand."
      location="Essendon, Melbourne. Working Australia-wide."
      images={[
        { src: "/work/d-halo.webp", alt: "HALO Shopify store" },
        { src: "/work/d-earthborne.webp", alt: "Earthborne By Design website" },
      ]}
    />
  );
}
