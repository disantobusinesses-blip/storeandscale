"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Info, X } from "lucide-react";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { CONTENT_PLANS, SHOPIFY_UPDATES_LINE, MANAGEMENT, MANAGEMENT_INCLUDES, PACKAGES, aud, estimateFor, isContentPlan, planContents, quoteTotals, type ContentPlanId } from "@/lib/quote-pricing";
import { SHOPIFY_TIERS, WEBSITE_TIERS } from "@/lib/site-data";

type Need = "website" | "shopify" | "scale";
/** `info` is what the small (i) button reveals: how this option differs from the others. */
type Opt = { value: string; label: string; note?: string; info?: { summary: string; points?: string[] } };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD =
  "h-14 w-full min-w-0 rounded-[18px] border border-[#d9cfc1] bg-white px-5 text-[17px] text-ink placeholder:text-[#9b8f82] focus-visible:border-clay";

const NEEDS: Opt[] = [
  {
    value: "website",
    label: "A website",
    note: "Custom site for a trade or service business",
    info: {
      summary: "Best when customers call, book or send an enquiry. No online checkout.",
      points: ["Built to win enquiries and be found on Google", "From AUD $859 + GST, plus hosting from AUD $59 a month plus GST"],
    },
  },
  {
    value: "shopify",
    label: "A Shopify store",
    note: "Design, setup and products loaded",
    info: {
      summary: "Best when you sell products online and need a cart, checkout and shipping.",
      points: ["You manage products and prices in your own Shopify admin", "From AUD $859 + GST. No monthly plan with us", "Store updates after launch are AUD $99 an hour plus GST, only when you ask", "Shopify bills its own plan to you separately"],
    },
  },
  {
    value: "scale",
    label: "Help to scale",
    note: "Content or ad creatives for your brand",
    info: {
      summary: "For brands that already have a store or site and want more buyers.",
      points: ["Monthly content plans from AUD $429 a month plus GST, with no lock-in", "Ready-to-run Meta ad creatives, priced by quote"],
    },
  },
];

// Package options read prices from lib/quote-pricing (the same table the email
// uses) and their feature lists from lib/site-data (the same lists as /pricing).
const packageOptions = (need: "website" | "shopify", names: Record<string, string>): Opt[] => {
  const tiers = need === "shopify" ? SHOPIFY_TIERS : WEBSITE_TIERS;
  return Object.entries(names).map(([value, label]) => {
    const p = PACKAGES[need][value];
    const tier = tiers.find((t) => t.value === value);
    return {
      value,
      label,
      note: [p.detail, `From ${aud(p.from)} + GST`].filter(Boolean).join(". "),
      info: tier ? { summary: tier.description, points: tier.features } : undefined,
    };
  });
};

// The package step depends on the first choice
const STEP2: Record<Need, { title: string; description: string; options: Opt[] }> = {
  website: {
    title: "Which package?",
    description: "Prices in Australian dollars. Tap the i to see what each one includes.",
    options: packageOptions("website", { "single-page": "Single page", starter: "Starter", growth: "Growth", premium: "Premium" }),
  },
  shopify: {
    title: "Which package?",
    description: "Prices in Australian dollars. Tap the i to see what each one includes.",
    options: packageOptions("shopify", { "single-product": "Single product store", starter: "Starter", growth: "Growth", premium: "Premium" }),
  },
  scale: {
    title: "What kind of help?",
    description: "Pick one, or both.",
    options: [
      {
        value: "content",
        label: "Content",
        note: "A monthly plan of carousels and animated reels",
        info: { summary: "Carousels and animated reels made to match your brand, delivered ready to post. You pick a monthly plan on the next step, from AUD $429 a month plus GST." },
      },
      {
        value: "ad-creatives",
        label: "Ad creatives",
        note: "Ready-to-run Meta ads for your brand",
        info: { summary: "Images and videos made to run as paid Meta ads. You run the ads yourself, and we publish guides that show you how." },
      },
      { value: "both", label: "Both", info: { summary: "A monthly content plan for your socials, plus creatives for your ads. The ad creatives are priced by quote." } },
    ],
  },
};

const PAGES: Opt[] = [
  { value: "2-5", label: "2 to 5 pages" },
  { value: "6-10", label: "6 to 10 pages" },
  { value: "10+", label: "More than 10 pages" },
];

const STORE_TYPE: Opt[] = [
  { value: "new", label: "A brand new store", info: { summary: "You have no Shopify store yet. We set it up from scratch, including payments and shipping." } },
  { value: "redesign", label: "A redesign of my current store", info: { summary: "You already sell on Shopify. We redesign the store and keep your products, orders and customers in place." } },
];

// Content plan options. With a new website or store the first month is 20% off,
// so those options show the first month price beside the ongoing one.
const planOptions = (withBuild: boolean): Opt[] =>
  (Object.keys(CONTENT_PLANS) as ContentPlanId[]).map((id) => {
    const p = CONTENT_PLANS[id];
    const price = withBuild
      ? `First month ${aud(p.firstMonth)}, then ${aud(p.monthly)} a month, plus GST`
      : `${aud(p.monthly)} a month plus GST`;
    return {
      value: id,
      label: `${p.label}: ${planContents(p).replace(" a month", "")}`,
      note: [price, `$${p.perPost} per post`, p.save ? `Save ${p.save}% per post` : null].filter(Boolean).join(". "),
      info: {
        summary: `${planContents(p)}, made to match your brand and delivered ready to post. Month to month, with no lock-in.`,
        points: ["9-point Instagram audit at the start", "1 free blog post per week on your website", "\"How to scale Instagram\" cheat sheet"],
      },
    };
  });

const NO_PLAN: Opt = {
  value: "none",
  label: "No thanks",
  note: "Just the build. You can add a content plan any time",
  info: { summary: "Content plans are optional. Your website or store quote is the same either way." },
};

const UNSURE_PLAN: Opt = {
  value: "unsure",
  label: "Not sure yet",
  note: "We will recommend a plan in our reply",
  info: { summary: "Tell us about your brand in the notes and we will suggest the plan that fits, with its price, in our reply." },
};

const MANAGEMENT_OPTIONS: Opt[] = [
  {
    value: "no",
    label: "No thanks",
    note: "We deliver the content and you post it",
    info: { summary: "Every content plan is delivered ready to post, with a cheat sheet on how to post it. You stay in charge of your own Instagram." },
  },
  {
    value: "yes",
    label: "Add Instagram management",
    note: `${aud(MANAGEMENT.monthly)} a month plus GST, on top of your content plan`,
    info: { summary: `We run your Instagram for you. ${MANAGEMENT_INCLUDES} The first month offer does not apply to this add-on.` },
  },
];

const monthly = (thing: string): Opt[] => [
  { value: "up-to-4", label: `Up to 4 ${thing} a month` },
  { value: "up-to-8", label: `Up to 8 ${thing} a month` },
  { value: "12+", label: `12 or more ${thing} a month` },
];

function Choices({ options, onPick, defaultValue }: { options: Opt[]; onPick?: (value: string) => void; defaultValue?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <QuestionnaireChoices>
      {options.map((o) => {
        const panelId = `info-${o.value}`;
        const isOpen = open === o.value;
        return (
          <div key={o.value} className="min-w-0">
            <QuestionnaireChoice
              value={o.value}
              defaultChecked={defaultValue === o.value}
              onChange={() => onPick?.(o.value)}
              trailing={
                o.info && (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    aria-label={`${isOpen ? "Hide" : "Show"} details for ${o.label}`}
                    onClick={() => setOpen(isOpen ? null : o.value)}
                    className="flex size-9 items-center justify-center rounded-full border border-[#e2d9cc] bg-white text-espresso transition-colors hover:border-clay hover:text-clay"
                  >
                    {isOpen ? <X aria-hidden className="size-4" /> : <Info aria-hidden className="size-4" />}
                  </button>
                )
              }
            >
              {o.label}
              {o.note && <QuestionnaireChoiceDescription>{o.note}</QuestionnaireChoiceDescription>}
            </QuestionnaireChoice>
            {o.info && (
              <div id={panelId} hidden={!isOpen} className="mx-2 rounded-b-[18px] border border-t-0 border-[#e2d9cc] bg-bone px-5 py-4 text-[15px] leading-relaxed text-[#3d342e]">
                <p>{o.info.summary}</p>
                {o.info.points && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-clay">
                    {o.info.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        );
      })}
    </QuestionnaireChoices>
  );
}

function ChoiceStep({
  name,
  title,
  description,
  options,
  onPick,
  defaultValue,
}: {
  name: string;
  title: string;
  description?: string;
  options: Opt[];
  onPick?: (value: string) => void;
  defaultValue?: string;
}) {
  return (
    <QuestionnaireItem name={name} required>
      <QuestionnaireTitle>{title}</QuestionnaireTitle>
      {description && <QuestionnaireDescription>{description}</QuestionnaireDescription>}
      <Choices options={options} onPick={onPick} defaultValue={defaultValue} />
      <QuestionnaireError>Pick one to continue.</QuestionnaireError>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
      </QuestionnaireActions>
    </QuestionnaireItem>
  );
}

function SummaryRow({ label, value, note, strong }: { label: string; value: string; note?: string; strong?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
      <dt className="min-w-0 text-[15px] text-[#3d342e]">
        <span className={strong ? "font-semibold text-ink" : undefined}>{label}</span>
        {note && <span className="block text-sm text-[#5c5249]">{note}</span>}
      </dt>
      <dd className={strong ? "font-display text-3xl leading-none text-ink" : "text-[17px] font-semibold text-ink"}>
        {value} <span className="font-sans text-sm font-medium text-[#5c5249]">plus GST</span>
      </dd>
    </div>
  );
}

/** Enter in a plain (non-primitive) field moves on instead of submitting the whole form early. */
function enterClicksNext(e: React.KeyboardEvent<HTMLInputElement>) {
  if (e.key !== "Enter") return;
  e.preventDefault();
  e.stopPropagation();
  e.currentTarget.closest("fieldset")?.querySelector<HTMLButtonElement>("[data-next]")?.click();
}

export default function QuoteForm() {
  const [need, setNeed] = useState<Need | null>(null);
  const [pick, setPick] = useState<string | null>(null);
  // Content plan: "none" by default beside a build, unanswered for content-only enquiries.
  const [plan, setPlan] = useState<string | null>(null);
  const [management, setManagement] = useState<"yes" | "no">("no");
  const [emailError, setEmailError] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const lastItem = useRef("name");
  const pinged = useRef<string | null>(null);
  const sentPicks = useRef<string | null>(null);

  const read = (selector: string) => formRef.current?.querySelector<HTMLInputElement>(selector)?.value.trim() ?? "";
  const emailValue = () => read('input[type="email"]');

  // As soon as someone gets past the contact step, tell hello@ that a
  // potential client has started a quote. Sent once per email address.
  function handleItemChange(item: string) {
    const from = lastItem.current;
    lastItem.current = item;
    // Reaching the last question means every selection is made: send them to hello@ too.
    // Sent once per distinct set of selections, so going Back and changing one sends the update.
    if (item === "notes" && from !== "notes" && formRef.current) {
      const picks = Object.fromEntries(new FormData(formRef.current));
      delete picks.notes;
      const key = JSON.stringify(picks);
      if (picks.need && picks.package && sentPicks.current !== key) {
        sentPicks.current = key;
        fetch("/api/quote/progress", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true, body: key }).catch(() => {});
      }
      return;
    }
    if (from !== "email" || item === "name") return;
    const email = emailValue();
    if (!EMAIL_RE.test(email) || pinged.current === email) return;
    pinged.current = email;
    fetch("/api/quote/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ name: read('input[autocomplete="name"]'), business: read('input[name="business"]'), email, phone: read('input[name="phone"]'), website_url: read('input[name="website_url"]') }),
    }).catch(() => {});
  }

  function checkEmail(e: { preventDefault: () => void }) {
    const ok = EMAIL_RE.test(emailValue());
    setEmailError(!ok);
    if (!ok) e.preventDefault();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-[32px] border border-[#e2d9cc] bg-white p-8 text-center sm:p-12" role="status">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">Request sent</p>
        <h2 className="font-display mt-4 text-4xl uppercase leading-none text-ink">Thanks. Your quote is on its way.</h2>
        <p className="mx-auto mt-5 max-w-md text-lg text-[#5c5249]">We will reply within 1 business day from hello@storeandscale.com. A confirmation is on its way to your inbox.</p>
        <Link href="/" className="mt-8 inline-block font-semibold text-espresso underline underline-offset-4">
          Back to home
        </Link>
      </div>
    );
  }

  const branch = need ? `${need}-${pick ?? "none"}` : "none";
  const estimate = estimateFor(need, pick);
  const isBuild = need === "website" || need === "shopify";
  const wantsContent = need === "scale" && (pick === "content" || pick === "both");
  const hasPlan = isContentPlan(plan);
  const totals = quoteTotals(need, pick, plan, management);
  const showSummary = estimate?.kind === "fixed" || (wantsContent && hasPlan);

  // Steps: name, email, need, package, notes, plus what the branch adds.
  const branchSteps = isBuild
    ? (need === "website" && pick === "single-page" ? 0 : 1) + 1 + (hasPlan ? 1 : 0) + 1
    : need === "scale"
      ? (wantsContent ? 1 + (plan === "unsure" ? 0 : 2) : 0) + (pick === "ad-creatives" || pick === "both" ? 1 : 0)
      : 3;
  const expectedTotal = 5 + branchSteps;

  function pickPackage(v: string) {
    setPick(v);
    // The plan and management steps remount with the package, so their answers reset too.
    setPlan(isBuild ? "none" : null);
    setManagement("no");
  }

  return (
    <div className="rounded-[32px] border border-[#e2d9cc] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(71,49,38,0.5)] sm:p-10">
      <Questionnaire ref={formRef} onSubmit={handleSubmit} onItemChange={handleItemChange}>
        <QuestionnaireProgress expectedTotal={expectedTotal} />
        {/* Spam trap: hidden from people, bots fill it in and get silently dropped */}
        <input type="text" name="website_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

        <QuestionnaireItem name="name" required>
          <QuestionnaireTitle>Who are we quoting for?</QuestionnaireTitle>
          <QuestionnaireDescription>Your name, and your business name if you have one.</QuestionnaireDescription>
          <QuestionnaireInput type="text" autoComplete="name" placeholder="Your name" aria-label="Your name" />
          <input type="text" name="business" autoComplete="organization" placeholder="Business name (optional)" aria-label="Business name, optional" className={FIELD} onKeyDown={enterClicksNext} />
          <QuestionnaireError>Please add your name.</QuestionnaireError>
          <QuestionnaireActions>
            <QuestionnaireNext data-next />
          </QuestionnaireActions>
        </QuestionnaireItem>

        <QuestionnaireItem
          name="email"
          required
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.target as HTMLElement).getAttribute("type") === "email") checkEmail(e);
          }}
        >
          <QuestionnaireTitle>Where should we send your quote?</QuestionnaireTitle>
          <QuestionnaireDescription>We reply by email. Add a mobile if you are happy for us to text or call about your quote.</QuestionnaireDescription>
          <QuestionnaireInput type="email" autoComplete="email" inputMode="email" placeholder="you@business.com.au" aria-label="Email address" onChange={() => emailError && setEmailError(false)} />
          <input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="Mobile number (optional)" aria-label="Mobile number, optional" className={FIELD} onKeyDown={enterClicksNext} />
          {emailError && (
            <p className="text-sm font-medium text-[#b42318]" role="alert">
              Please add a valid email.
            </p>
          )}
          <QuestionnaireError>Please add your email.</QuestionnaireError>
          <p className="text-sm text-[#5c5249]">
            We save these details when you press Next, and the options you pick as you go, so we can follow up if you get interrupted. See our{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext data-next onClick={checkEmail} />
          </QuestionnaireActions>
        </QuestionnaireItem>

        <QuestionnaireItem name="need" required>
          <QuestionnaireTitle>What do you need?</QuestionnaireTitle>
          <QuestionnaireDescription>Tap the i on any option to see how they differ.</QuestionnaireDescription>
          <Choices
            options={NEEDS}
            onPick={(v) => {
              setNeed(v as Need);
              setPick(null);
              setPlan(null);
              setManagement("no");
            }}
          />
          <QuestionnaireError>Pick one to continue.</QuestionnaireError>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext />
          </QuestionnaireActions>
        </QuestionnaireItem>

        {need && (
          <ChoiceStep
            key={`step2-${need}`}
            name="package"
            title={STEP2[need].title}
            description={STEP2[need].description}
            options={STEP2[need].options}
            onPick={pickPackage}
          />
        )}

        {/* Website: only multi-page packages ask how many pages */}
        {need === "website" && pick && pick !== "single-page" && (
          <ChoiceStep key={`pages-${branch}`} name="pages" title="How many pages?" options={PAGES} />
        )}

        {/* Shopify: the package already sets the product count, so ask new store or redesign */}
        {need === "shopify" && pick && (
          <ChoiceStep key={`store-${branch}`} name="store_type" title="New store or redesign?" options={STORE_TYPE} />
        )}

        {/* Website or store: an optional content plan. "No thanks" is the default. */}
        {isBuild && pick && (
          <ChoiceStep
            key={`plan-${branch}`}
            name="content_plan"
            title="Add a content plan?"
            description="Optional. Monthly posts for your socials, with 20% off your first month when you buy a website or store. Month to month, no lock-in."
            options={[NO_PLAN, ...planOptions(true)]}
            defaultValue="none"
            onPick={(v) => {
              setPlan(v);
              setManagement("no");
            }}
          />
        )}

        {/* Scale: content is sold as a monthly plan, at the normal price */}
        {wantsContent && (
          <ChoiceStep
            key={`plan-${branch}`}
            name="content_plan"
            title="Which content plan?"
            description="Prices in Australian dollars, per month. Month to month, no lock-in. Tap the i to see what each one includes."
            options={[...planOptions(false), UNSURE_PLAN]}
            onPick={(v) => {
              setPlan(v);
              setManagement("no");
            }}
          />
        )}

        {/* Only offered once a content plan is picked */}
        {hasPlan && (isBuild || wantsContent) && (
          <ChoiceStep
            key={`mgmt-${branch}-${plan}`}
            name="management"
            title="Want us to run your Instagram?"
            description="Optional. Add this and we post and manage the account for you."
            options={MANAGEMENT_OPTIONS}
            defaultValue="no"
            onPick={(v) => setManagement(v === "yes" ? "yes" : "no")}
          />
        )}

        {need === "scale" && (pick === "ad-creatives" || pick === "both") && (
          <ChoiceStep key={`ads-${branch}`} name="creative_amount" title="How many ad creatives?" options={monthly("creatives")} />
        )}

        {/* Summary before sending: upfront build price, first month and ongoing monthly totals. */}
        {showSummary && totals && (
          <QuestionnaireItem key={`budget-${branch}-${plan}-${management}`} name="budget_ok" required>
            <QuestionnaireTitle>Your summary</QuestionnaireTitle>
            <QuestionnaireDescription>
              {totals.upfront !== null ? "Starting prices in Australian dollars. Your quote confirms the final price for your project." : "Prices in Australian dollars."}
            </QuestionnaireDescription>
            <div className="rounded-[24px] border border-[#e2d9cc] bg-bone px-6 py-3">
              <dl className="divide-y divide-[#e2d9cc]">
                {totals.upfront !== null && (
                  <SummaryRow strong label="Upfront build" note={`${totals.upfrontLabel}, starting price`} value={`From ${aud(totals.upfront)}`} />
                )}
                {totals.ongoing > 0 && (
                  <>
                    <SummaryRow
                      strong={totals.upfront === null}
                      label="First month"
                      note={[
                        totals.hostingLabel ? `${totals.hostingLabel} ${aud(totals.hosting)}` : null,
                        totals.plan ? `${totals.plan.label} content plan ${aud(totals.planFirstMonth)}${totals.discounted ? " (20% off)" : ""}` : null,
                        totals.management ? `Instagram management ${aud(totals.management)}` : null,
                      ]
                        .filter(Boolean)
                        .join(" + ")}
                      value={aud(totals.firstMonth)}
                    />
                    <SummaryRow
                      label={totals.discounted ? "Then each month" : "Each month after"}
                      note={[
                        totals.hostingLabel ? `${totals.hostingLabel} ${aud(totals.hosting)}` : null,
                        totals.plan ? `${totals.plan.label} content plan ${aud(totals.plan.monthly)}` : null,
                        totals.management ? `Instagram management ${aud(totals.management)}` : null,
                      ]
                        .filter(Boolean)
                        .join(" + ")}
                      value={aud(totals.ongoing)}
                    />
                  </>
                )}
              </dl>
            </div>
            {need === "shopify" && <p className="text-sm text-[#5c5249]">{SHOPIFY_UPDATES_LINE}.</p>}
            {need === "website" && (
              <p className="text-sm text-[#5c5249]">
                Hosting covers hosting only. Want one minor change a month included? The Hosting + 1 change plan is AUD $99 a month plus GST.
              </p>
            )}
            {pick === "both" && <p className="text-sm text-[#5c5249]">Ad creatives are priced by quote and are not in these totals.</p>}
            <QuestionnaireChoices>
              <QuestionnaireChoice value="yes">
                This works for my budget
                <QuestionnaireChoiceDescription>Not the right fit? Press Back to change your choices.</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>Confirm the summary to continue, or press Back to change your choices.</QuestionnaireError>
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireNext />
            </QuestionnaireActions>
          </QuestionnaireItem>
        )}

        <QuestionnaireItem name="notes">
          <QuestionnaireTitle>Anything else we should know?</QuestionnaireTitle>
          <QuestionnaireDescription>Optional. Your current website, deadlines, sites you like, features you need.</QuestionnaireDescription>
          <QuestionnaireInput type="text" placeholder="Tell us a little more" aria-label="Additional details" />
          {status === "error" && (
            <p className="text-sm font-medium text-[#b42318]" role="alert">
              That did not send. Please email us at hello@storeandscale.com.
            </p>
          )}
          <QuestionnaireError>Add a note, or press Skip and send.</QuestionnaireError>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip>Skip and send</QuestionnaireSkip>
            <QuestionnaireSubmit disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send request"}</QuestionnaireSubmit>
          </QuestionnaireActions>
        </QuestionnaireItem>
      </Questionnaire>
    </div>
  );
}
