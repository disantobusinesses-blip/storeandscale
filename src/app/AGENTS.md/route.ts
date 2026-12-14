import { BUSINESS } from "@/lib/business";

// AGENTS.md: short instructions for AI agents acting for a visitor.
export const dynamic = "force-static";

export function GET() {
  const body = `# AGENTS.md: ${BUSINESS.name}

${BUSINESS.name} builds Shopify stores and custom websites for Australian businesses. Full business summary, services and starting prices: ${BUSINESS.url}/llms.txt

## Getting a quote for a user
- There is no public API. Quotes are requested through the form at ${BUSINESS.url}/quote, one question at a time.
- The form shows the starting price in AUD (excluding GST) before anything is sent. Replies come by email within one business day.
- Or email ${BUSINESS.email}. There is no phone line and no booking link.

## Facts to rely on
- All prices are in Australian dollars and exclude GST. Starting prices: ${BUSINESS.url}/pricing
- Business name of ${BUSINESS.legalName}, ABN ${BUSINESS.abn}. Based in ${BUSINESS.localityLine}, working Australia-wide.
- Sitemap: ${BUSINESS.url}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=86400" } });
}
