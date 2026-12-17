// Shared by the quote email routes: the fields the form sends, and the price
// summary built from the server-side price table (never from the browser).
import { aud, planContents, quoteTotals } from "@/lib/quote-pricing";

export const QUOTE_FIELDS = ["need", "package", "pages", "store_type", "content_plan", "management", "creative_amount", "budget_ok", "name", "business", "email", "phone", "notes"] as const;

export function cleanField(v: unknown) {
  return String(v ?? "").slice(0, 2000).replace(/[<>]/g, "");
}

export function quoteSummary(data: Record<string, string>) {
  const totals = quoteTotals(data.need, data.package, data.content_plan, data.management);
  const gst = (n: number) => `${aud(n)} plus GST`;
  const planLine = totals?.plan
    ? `${totals.plan.label} (${planContents(totals.plan)}), ${gst(totals.plan.monthly)} a month`
    : data.content_plan === "unsure"
      ? "Not sure yet, wants a recommendation"
      : "None";
  const summary = [
    `Content plan: ${planLine}`,
    `Instagram management: ${totals?.management ? `Yes, ${gst(totals.management)} a month` : "No"}`,
    `Upfront build price: ${totals && totals.upfront !== null ? `${totals.upfrontLabel}, from ${gst(totals.upfront)}` : "None (no website or store in this request)"}`,
    `First month price: ${totals ? (totals.firstMonth ? gst(totals.firstMonth) : "None (no monthly plan picked)") : "n/a"}${
      totals && totals.firstMonth
        ? ` (${[
            totals.hostingLabel ? `${totals.hostingLabel} ${aud(totals.hosting)}` : null,
            totals.plan ? `content plan ${aud(totals.planFirstMonth)}${totals.discounted ? " with 20% new customer offer" : ""}` : null,
            totals.management ? `management ${aud(totals.management)}` : null,
          ]
            .filter(Boolean)
            .join(" + ")})`
        : ""
    }`,
    `Ongoing monthly total: ${totals ? (totals.ongoing ? gst(totals.ongoing) : "None. Shopify store updates are billed at AUD $99 an hour plus GST on request") : "n/a"}${totals?.hostingLabel ? `, including ${totals.hostingLabel.toLowerCase()} (hosting only, AUD $59)` : ""}`,
  ];
  return { totals, summary };
}
