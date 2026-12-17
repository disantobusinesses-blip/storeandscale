import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { aud, estimateFor, estimateLine, planContents, quoteTotals } from "@/lib/quote-pricing";

// Sends quote requests to hello@storeandscale.com over SMTP (Google Workspace),
// same setup as the IAS site. Needs in Vercel: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
// (optional SMTP_FROM, QUOTE_TO). Until they are set, requests return 503 and the form
// tells the visitor to email directly. Every request is logged first so no lead is lost.

export const runtime = "nodejs";

const FIELDS = ["need", "package", "pages", "store_type", "content_plan", "management", "creative_amount", "budget_ok", "name", "business", "email", "phone", "notes"] as const;

function clean(v: unknown) {
  return String(v ?? "").slice(0, 2000).replace(/[<>]/g, "");
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Spam trap: real visitors never see this field.
  if (String(body.website_url ?? "").trim()) {
    console.warn("QUOTE_SPAM_DROPPED");
    return NextResponse.json({ ok: true });
  }

  const data = Object.fromEntries(FIELDS.map((k) => [k, clean(body[k])]));
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
  }

  // Backup copy of every lead in the Vercel logs, in case email ever fails.
  // Totals come from the server-side price table for what was picked, never from the browser.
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

  // Backup copy of every lead in the Vercel logs, in case email ever fails.
  console.log("QUOTE_REQUEST", JSON.stringify({ ...data, price: estimateLine(estimateFor(data.need, data.package)), summary }));

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("QUOTE_NOT_SENT: SMTP env vars missing");
    return NextResponse.json({ ok: false, error: "email not configured" }, { status: 503 });
  }

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  // Price comes from the server-side table for the package picked, not from the browser.
  const estimate = estimateFor(data.need, data.package);
  const price = estimateLine(estimate);
  const budget = estimate?.kind === "fixed" ? (data.budget_ok === "yes" ? "Confirmed" : "Not confirmed") : "n/a (priced by quote)";
  const confirmed = totals ? (data.budget_ok === "yes" ? "Confirmed" : "Not confirmed") : budget;
  const text = [`PRICE SELECTED: ${price}`, ...summary, `Budget confirmed: ${confirmed}`, "", ...FIELDS.map((k) => `${k}: ${data[k] || "-"}`)].join("\n");
  const priceTag = [
    estimate?.kind === "fixed" ? `from $${estimate.from.toLocaleString("en-AU")}` : totals?.plan ? null : "by quote",
    totals?.plan ? `${totals.plan.label} content plan` : null,
    totals?.management ? "IG management" : null,
  ]
    .filter(Boolean)
    .join(" + ");
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `Store & Scale <${SMTP_USER}>`,
      to: process.env.QUOTE_TO || "hello@storeandscale.com",
      replyTo: `${data.name} <${data.email}>`,
      subject: `New quote: ${estimate?.label ?? data.need ?? "general"} (${priceTag}) from ${data.name}`,
      text,
    });
  } catch (err) {
    console.error("QUOTE_NOT_SENT", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  // Confirmation to the client. Only a cleaned first name is echoed back, so the
  // form can't be used to send someone else's text to a stranger's inbox.
  const first = (data.name.split(/\s+/)[0] || "").replace(/[^\p{L}'-]/gu, "").slice(0, 24);
  const hi = first ? `Hi ${first},` : "Hi,";
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `Store & Scale <${SMTP_USER}>`,
      to: data.email,
      replyTo: process.env.QUOTE_TO || "hello@storeandscale.com",
      subject: "We've got your quote request",
      text: `${hi}\n\nThanks for reaching out to Store & Scale. We've received your request and will reply within 1 business day with your quote and next steps.\n\nWant to add anything in the meantime? Just reply to this email.\n\nStefano\nStore & Scale\nstoreandscale.com`,
      html: confirmationHtml(hi),
    });
  } catch (err) {
    // The lead is already in the inbox, so a failed confirmation is logged, not shown.
    console.error("QUOTE_CONFIRMATION_NOT_SENT", err instanceof Error ? err.message : err);
  }

  return NextResponse.json({ ok: true });
}

function confirmationHtml(hi: string) {
  return `<div style="font-family:Arial,Helvetica,sans-serif;color:#111111;font-size:15px;line-height:22px;max-width:520px;">
<p>${hi}</p>
<p>Thanks for reaching out to Store &amp; Scale. We've received your request and will reply within <strong>1 business day</strong> with your quote and next steps.</p>
<p>Want to add anything in the meantime? Just reply to this email.</p>
<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin-top:20px;"><tr>
<td valign="top" style="padding:0 14px 0 0;"><a href="https://storeandscale.com"><img src="https://storeandscale.com/brand/email-logo.png" width="56" height="56" alt="Store &amp; Scale" style="display:block;border:0;"></a></td>
<td valign="top" style="border-left:2px solid #9E684C;padding:0 0 0 14px;font-size:13px;line-height:18px;">
<div style="font-weight:bold;font-size:15px;">Stefano</div>
<div style="color:#473126;">Founder, Store &amp; Scale</div>
<div style="color:#9E684C;font-style:italic;">Build the store. Scale the brand.</div>
<a href="https://storeandscale.com" style="color:#111111;font-weight:bold;text-decoration:none;">storeandscale.com</a>
</td></tr></table></div>`;
}
