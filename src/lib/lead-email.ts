// Builds the lead emails sent to hello@: who it is, what they want in plain words,
// a small diagram of the path they took through the quote form, and the prices.
// Email apps ignore most CSS, so the diagram is plain tables with inline styles.
import { CONTENT_PLANS, HOURLY_RATE, PACKAGES, aud, planContents, quoteTotals } from "@/lib/quote-pricing";
import { quotePath } from "@/lib/quote-steps";

type Data = Record<string, string>;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const gst = (n: number) => `${aud(n)} plus GST`;

/** What they want in one sentence, and what the reply needs to answer. */
function meaning(d: Data) {
  const totals = quoteTotals(d.need, d.package, d.content_plan, d.management);
  const wants: string[] = [];
  const todo: string[] = [];
  const label = (question: string) => quotePath(d).find((s) => s.question === question)?.picked.label;
  if (d.need === "website" || d.need === "shopify") {
    const extra = d.need === "website" ? label("How many pages?") : d.store_type === "redesign" ? "redesign of their current store" : d.store_type === "new" ? "brand new store" : undefined;
    wants.push(`${PACKAGES[d.need][d.package]?.label ?? d.need}${extra ? ` (${extra})` : ""}`);
    todo.push("The final build price");
  }
  if (totals?.plan) wants.push(`${totals.plan.label} content plan: ${planContents(totals.plan)}`);
  else if (d.content_plan === "unsure") {
    wants.push("Monthly content plan (not sure which one)");
    todo.push("Which content plan suits them, with its price");
  }
  if (totals?.management) wants.push("You to run their Instagram");
  const ads = d.need === "scale" ? { "up-to-4": "up to 4", "up-to-8": "up to 8", "12+": "12 or more" }[d.creative_amount] : undefined;
  if (ads) {
    wants.push(`${ads.replace(/^u/, "U")} ad creatives a month`);
    todo.push(`A price for ${ads} ad creatives a month`);
  }
  return { wants, todo };
}

function priceRows(d: Data): [string, string][] {
  const t = quoteTotals(d.need, d.package, d.content_plan, d.management);
  const rows: [string, string][] = [];
  if (t && t.upfront !== null) rows.push(["Upfront build", `From ${gst(t.upfront)} (${t.upfrontLabel})`]);
  if (t && t.ongoing > 0) {
    const parts = (plan: number) =>
      [t.hostingLabel ? `${t.hostingLabel.toLowerCase()} ${aud(t.hosting)}` : "", t.plan ? `content plan ${aud(plan)}` : "", t.management ? `Instagram management ${aud(t.management)}` : ""].filter(Boolean).join(" + ");
    rows.push(["First month", `${gst(t.firstMonth)} (${parts(t.planFirstMonth)}${t.discounted ? ", 20% off the plan" : ""})`]);
    rows.push(["Each month after", `${gst(t.ongoing)} (${parts(t.plan?.monthly ?? 0)})`]);
  }
  if (d.need === "shopify") rows.push(["Store updates", `${aud(HOURLY_RATE)} an hour plus GST, only when they ask`]);
  if (d.need === "scale" && d.content_plan === "unsure") {
    const p = Object.values(CONTENT_PLANS).map((c) => c.monthly);
    rows.push(["Content plan", `Not picked. They saw plans from ${aud(Math.min(...p))} to ${aud(Math.max(...p))} a month plus GST`]);
  }
  if (d.need === "scale" && (d.package === "both" || d.package === "ad-creatives")) rows.push(["Ad creatives", "No price shown. The site said priced by quote"]);
  return rows;
}

/** `intro` and `footer` say where in the form they are. */
export function leadEmail({ data: d, intro, footer }: { data: Data; intro: string; footer: string[] }): { text: string; html: string } {
  const { wants, todo } = meaning(d);
  const steps = quotePath(d).map((s) => ({
    ...s,
    // The line under the option. Some have none, so fall back to what its (i) button says.
    said: s.picked.note ?? (s.picked.info ? `Behind the i button: ${s.picked.info.summary}` : undefined),
  }));
  const prices = priceRows(d);
  const contact: [string, string][] = [["Name", d.name], ["Business", d.business || "-"], ["Email", d.email], ["Mobile", d.phone || "-"]];

  const text = [
    intro,
    "",
    ...contact.map(([k, v]) => `${k}: ${v}`),
    "",
    "THEY WANT",
    ...wants.map((w) => `- ${w}`),
    ...(todo.length ? ["", "YOUR REPLY NEEDS", ...todo.map((t) => `- ${t}`)] : []),
    "",
    "WHAT THEY CLICKED",
    ...steps.flatMap((s, i) => [
      `${i + 1}. ${s.question}`,
      `   > ${s.picked.label}${s.said ? ` (${s.said})` : ""}`,
      ...(s.others.length ? [`   Not picked: ${s.others.join(" | ")}`] : []),
    ]),
    "",
    "PRICES THEY SAW",
    ...prices.map(([k, v]) => `${k}: ${v}`),
    ...(d.notes ? ["", `Their note: ${d.notes}`] : []),
    "",
    ...footer,
  ].join("\n");

  const font = "font-family:Arial,Helvetica,sans-serif;";
  const heading = (t: string) => `<div style="${font}font-size:12px;font-weight:bold;letter-spacing:1px;color:#9e684c;padding:26px 0 10px;">${t}</div>`;
  const bullets = (title: string, list: string[]) =>
    `<div style="font-size:13px;line-height:18px;color:#9e684c;font-weight:bold;padding-top:10px;">${title}</div>${list.map((t) => `<div style="font-size:15px;line-height:22px;">&bull;&nbsp; ${esc(t)}</div>`).join("")}`;
  const rows = (list: [string, string][]) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${list
      .map(([k, v]) => `<tr><td valign="top" width="32%" style="${font}font-size:14px;line-height:20px;color:#5c5249;padding:7px 12px 7px 0;border-top:1px solid #e2d9cc;">${esc(k)}</td><td valign="top" style="${font}font-size:14px;line-height:20px;color:#111111;font-weight:bold;padding:7px 0;border-top:1px solid #e2d9cc;">${esc(v)}</td></tr>`)
      .join("")}</table>`;

  const diagram = steps
    .map((s, i) => {
      const last = i === steps.length - 1;
      const dot = `<div style="width:28px;height:28px;border-radius:14px;background:#9e684c;color:#ffffff;${font}font-size:13px;font-weight:bold;line-height:28px;text-align:center;">${i + 1}</div>`;
      return `<tr>
<td colspan="2" width="28" valign="top" style="width:28px;padding:0;">${dot}</td>
<td valign="top" style="padding:4px 0 8px 12px;${font}font-size:14px;line-height:20px;color:#5c5249;">${esc(s.question)}</td></tr>
<tr><td width="13" style="width:13px;padding:0;font-size:0;${last ? "" : "border-right:2px solid #d9cfc1;"}">&nbsp;</td><td width="13" style="width:13px;padding:0;font-size:0;">&nbsp;</td>
<td valign="top" style="padding:0 0 22px 12px;">
<div style="background:#473126;border-radius:12px;padding:12px 16px;${font}">
<div style="font-size:16px;line-height:22px;font-weight:bold;color:#ffffff;">&#10003; ${esc(s.picked.label)}</div>
${s.said ? `<div style="font-size:14px;line-height:20px;color:#e8dccb;padding-top:2px;">${esc(s.said)}</div>` : ""}</div>
${s.others.length ? `<div style="${font}font-size:12px;line-height:18px;color:#7a6f65;padding:7px 4px 0;">Not picked: ${s.others.map(esc).join(" &nbsp;|&nbsp; ")}</div>` : ""}
</td></tr>`;
    })
    .join("");

  const html = `<div style="background:#ffffff;max-width:560px;${font}color:#111111;">
<div style="font-size:14px;line-height:21px;color:#5c5249;">${esc(intro)}</div>
<div style="background:#f8f7f4;border-left:4px solid #9e684c;padding:14px 16px;margin-top:16px;">
<div style="font-size:17px;line-height:25px;font-weight:bold;">${esc(d.name)}${d.business ? ` (${esc(d.business)})` : ""}</div>
${bullets("They want", wants)}${todo.length ? bullets("Your reply needs", todo) : ""}</div>
${d.notes ? `${heading("THEIR NOTE")}<div style="font-size:15px;line-height:22px;">${esc(d.notes)}</div>` : ""}
${heading("WHAT THEY CLICKED")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${diagram}</table>
${heading("PRICES THEY SAW")}${rows(prices)}
${heading("CONTACT")}${rows(contact)}
<div style="font-size:13px;line-height:19px;color:#5c5249;padding-top:22px;">${footer.map(esc).join("<br>")}</div>
</div>`;
  return { text, html };
}
