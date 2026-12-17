import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { estimateFor, estimateLine } from "@/lib/quote-pricing";
import { QUOTE_FIELDS, cleanField, quoteSummary } from "@/lib/quote-email";

// Second heads-up: fires when a visitor has made every selection and reaches the
// last question of the quote form, before they send it. Only ever emails our own
// inbox. The final request still arrives through /api/quote when they submit.

export const runtime = "nodejs";

const LABELS: Record<string, string> = {
  need: "Wants",
  package: "Package",
  pages: "Pages",
  store_type: "Store type",
  content_plan: "Content plan choice",
  management: "Instagram management choice",
  creative_amount: "Ad creatives a month",
  budget_ok: "Confirmed the summary",
};

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (String(body.website_url ?? "").trim()) return NextResponse.json({ ok: true }); // spam trap

  const data = Object.fromEntries(QUOTE_FIELDS.map((k) => [k, cleanField(body[k]).replace(/[\r\n]/g, " ").trim()]));
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !data.need || !data.package) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const estimate = estimateFor(data.need, data.package);
  const price = estimateLine(estimate);
  const { totals, summary } = quoteSummary(data);
  console.log("QUOTE_SELECTED", JSON.stringify({ ...data, price, summary }));

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return NextResponse.json({ ok: false }, { status: 503 });

  const picked = [estimate?.label ?? data.need, totals?.plan ? `${totals.plan.label} content plan` : null, totals?.management ? "IG management" : null]
    .filter(Boolean)
    .join(" + ");
  const port = Number(SMTP_PORT || 465);
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: process.env.SMTP_FROM || `Store & Scale <${SMTP_USER}>`,
      to: process.env.QUOTE_TO || "hello@storeandscale.com",
      replyTo: `${data.name} <${data.email}>`,
      subject: `Quote selections: ${data.name} picked ${picked}`,
      text: [
        "This client has made their selections and is on the last question of the quote form. They have not sent it yet.",
        "",
        `Name: ${data.name}`,
        `Business: ${data.business || "-"}`,
        `Email: ${data.email}`,
        `Mobile: ${data.phone || "-"}`,
        "",
        `PRICE SELECTED: ${price}`,
        ...summary,
        "",
        ...Object.entries(LABELS).map(([k, label]) => `${label}: ${data[k] || "-"}`),
        "",
        "If they send the form, the final request arrives in a separate email with any notes they added.",
        "If nothing follows, they stopped at the last step and you can follow up with the details above.",
      ].join("\n"),
    });
  } catch (err) {
    console.error("QUOTE_PROGRESS_NOT_SENT", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
