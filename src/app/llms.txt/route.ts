import { BUSINESS } from "@/lib/business";
import { MONTHLY, PACKAGES, aud } from "@/lib/quote-pricing";
import { getPosts } from "@/lib/blog";

// llms.txt (https://llmstxt.org): a plain summary of the business for AI
// assistants. Prices come from the same table as the quote form.
export const revalidate = 600;

const SITE = BUSINESS.url;

export async function GET() {
  const posts = await getPosts(50);
  const pkgLines = (need: "website" | "shopify") =>
    Object.values(PACKAGES[need])
      .map((p) => `- ${p.label}: from ${aud(p.from)} + GST${p.detail ? ` (${p.detail})` : ""}`)
      .join("\n");

  const body = `# ${BUSINESS.name}

> ${BUSINESS.name} (also written "${BUSINESS.alternateName}") designs and builds Shopify stores and custom websites for Australian businesses, then makes the content and Meta ad creative that brings buyers back. Australian owned, based in ${BUSINESS.localityLine}, working with businesses Australia-wide. Run by founder ${BUSINESS.founder}.

Business name of ${BUSINESS.legalName}, ABN ${BUSINESS.abn}. Enquiries: ${BUSINESS.email} (email only, no phone line). All prices are in Australian dollars and exclude GST. Quotes are requested through the online form and answered within one business day.

## Services and starting prices

### Shopify stores
${pkgLines("shopify")}
- No monthly plan for stores. Store updates after launch are billed at AUD $99 an hour + GST, one hour minimum (Shopify's own plan is billed separately by Shopify)

### Custom websites
${pkgLines("website")}
- Hosting: ${aud(MONTHLY.website.from)} a month + GST, hosting only with no changes included. Hosting + 1 change: AUD $99 a month + GST, includes one minor change a month. Other changes: AUD $99 an hour + GST, one hour minimum
- Google Business Profile set up with a run-it-yourself guide: AUD $199 + GST one-off, included free on Growth and Premium websites. No Google Business Profile management is offered

### Content and ad creative
- Optional monthly content plans (carousels and animated reels) from AUD $429 to AUD $1,799 a month plus GST, month to month. Optional Instagram management for AUD $599 a month plus GST. Ready-to-run Meta ad creatives, priced by quote.

## Key pages
- [Home](${SITE}/): overview, work and stats
- [Shopify stores](${SITE}/shopify-stores): Shopify packages and what each includes
- [Websites](${SITE}/websites): custom website packages for trades and service businesses
- [Content and ad creative](${SITE}/scale): content and Meta ad creative services
- [Pricing](${SITE}/pricing): all starting prices in one place
- [Our work](${SITE}/work): live stores and websites we have built
- [FAQ](${SITE}/faq): common questions on pricing, ownership and process
- [About](${SITE}/about): who runs the business, ABN and location
- [Contact](${SITE}/contact): email and reply times
- [Get a quote](${SITE}/quote): see your starting price, then request a fixed quote
- [Blog](${SITE}/blog): guides for Australian business owners

## Blog posts
${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug})${p.excerpt ? `: ${p.excerpt}` : ""}`).join("\n") || "- None yet"}

## Policies
- [Privacy policy](${SITE}/privacy)
- [Terms and conditions](${SITE}/terms)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=600" },
  });
}
