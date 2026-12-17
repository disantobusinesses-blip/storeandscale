import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Early heads-up: fires when a visitor gets past the contact step of the quote
// form, before they have finished. Only ever emails our own inbox, so it can't
// be used to send mail to anyone else. The full request still arrives through
// /api/quote when they finish.

export const runtime = "nodejs";

const clean = (v: unknown, max = 200) => String(v ?? "").slice(0, max).replace(/[<>\r\n]/g, " ").trim();

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (String(body.website_url ?? "").trim()) return NextResponse.json({ ok: true }); // spam trap

  const lead = { name: clean(body.name), business: clean(body.business), email: clean(body.email), phone: clean(body.phone, 40) };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return NextResponse.json({ ok: false }, { status: 400 });

  console.log("QUOTE_STARTED", JSON.stringify(lead));

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return NextResponse.json({ ok: false }, { status: 503 });

  const port = Number(SMTP_PORT || 465);
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: process.env.SMTP_FROM || `Store & Scale <${SMTP_USER}>`,
      to: process.env.QUOTE_TO || "hello@storeandscale.com",
      replyTo: `${lead.name} <${lead.email}>`,
      subject: `Quote started: ${lead.name}${lead.business ? ` (${lead.business})` : ""} is filling out the form`,
      text: [
        "A potential client has started the quote form and has not finished yet.",
        "",
        `Name: ${lead.name}`,
        `Business: ${lead.business || "-"}`,
        `Email: ${lead.email}`,
        `Mobile: ${lead.phone || "-"}`,
        "",
        "Next you get a second email when they have picked their package and any content plan, and a third when they send the form.",
        "If nothing follows, they stopped part way and you can follow up with the details above.",
      ].join("\n"),
    });
  } catch (err) {
    console.error("QUOTE_START_NOT_SENT", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
