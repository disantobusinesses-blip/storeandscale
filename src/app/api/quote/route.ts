import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Sends quote requests to hello@storeandscale.com over SMTP (Google Workspace),
// same setup as the IAS site. Needs in Vercel: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
// (optional SMTP_FROM, QUOTE_TO). Until they are set, requests return 503 and the form
// tells the visitor to email directly. Every request is logged first so no lead is lost.

export const runtime = "nodejs";

const FIELDS = ["need", "package", "pages", "store_type", "content_amount", "creative_amount", "name", "email", "business", "notes"] as const;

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

  const data = Object.fromEntries(FIELDS.map((k) => [k, clean(body[k])]));
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
  }

  // Backup copy of every lead in the Vercel logs, in case email ever fails.
  console.log("QUOTE_REQUEST", JSON.stringify(data));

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

  const text = FIELDS.map((k) => `${k}: ${data[k] || "-"}`).join("\n");
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `Store & Scale <${SMTP_USER}>`,
      to: process.env.QUOTE_TO || "hello@storeandscale.com",
      replyTo: `${data.name} <${data.email}>`,
      subject: `New quote request: ${data.need || "general"} (${data.package || "-"}) from ${data.name}`,
      text,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("QUOTE_NOT_SENT", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
