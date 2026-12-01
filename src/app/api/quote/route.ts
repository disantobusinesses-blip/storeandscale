import { NextResponse } from "next/server";

// Sends quote requests to hello@storeandscale.com via Resend.
// Needs RESEND_API_KEY (and a verified storeandscale.com sender) set in Vercel.
// Until that is set, requests return 503 and the form tells the visitor to email directly.

const TO = "hello@storeandscale.com";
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

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Quote request received but RESEND_API_KEY is not set", data);
    return NextResponse.json({ ok: false, error: "email not configured" }, { status: 503 });
  }

  const text = FIELDS.map((k) => `${k}: ${data[k] || "-"}`).join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM ?? "Store & Scale <quotes@storeandscale.com>",
      to: [TO],
      reply_to: data.email,
      subject: `New quote request: ${data.need} (${data.package})`,
      text,
    }),
  });

  return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
