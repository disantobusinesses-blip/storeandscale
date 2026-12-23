import ImmersiveFullscreenNav from "@/components/ui/immersive-full-screen-nav";

// Kept short on purpose: the pages people come to buy from, the proof, the price, then one button.
// FAQ, Blog, About and Contact live in the footer.
const LINKS = [
  { label: "Shopify stores", href: "/shopify-stores" },
  { label: "Websites", href: "/websites" },
  { label: "Content plans", href: "/scale" },
  { label: "Our work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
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
