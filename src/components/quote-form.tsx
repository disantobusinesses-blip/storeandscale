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
import { PACKAGES, aud, estimateFor } from "@/lib/quote-pricing";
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
      points: ["Built to win enquiries and be found on Google", "From AUD $859 + GST, plus hosting from AUD $59 a month"],
    },
  },
  {
    value: "shopify",
    label: "A Shopify store",
    note: "Design, setup and products loaded",
    info: {
      summary: "Best when you sell products online and need a cart, checkout and shipping.",
      points: ["You manage products and prices in your own Shopify admin", "From AUD $859 + GST, plus store care from AUD $59 a month", "Shopify bills its own plan to you separately"],
    },
  },
  {
    value: "scale",
    label: "Help to scale",
    note: "Content or ad creatives for your brand",
    info: {
      summary: "For brands that already have a store or site and want more buyers.",
      points: ["Social posts and short videos, or ready-to-run Meta ad creatives", "Monthly, priced by quote"],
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
        note: "Posts and videos for your socials",
        info: { summary: "Posts and short videos for Instagram, TikTok and Facebook, made to match your brand. You post them on your own pages." },
      },
      {
        value: "ad-creatives",
        label: "Ad creatives",
        note: "Ready-to-run Meta ads for your brand",
        info: { summary: "Images and videos made to run as paid Meta ads. You run the ads yourself, and we publish guides that show you how." },
      },
      { value: "both", label: "Both", info: { summary: "Content for your socials and creatives for your ads, quoted together." } },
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

const monthly = (thing: string): Opt[] => [
  { value: "up-to-4", label: `Up to 4 ${thing} a month` },
  { value: "up-to-8", label: `Up to 8 ${thing} a month` },
  { value: "12+", label: `12 or more ${thing} a month` },
];

function Choices({ options, onPick }: { options: Opt[]; onPick?: (value: string) => void }) {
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
}: {
  name: string;
  title: string;
  description?: string;
  options: Opt[];
  onPick?: (value: string) => void;
}) {
  return (
    <QuestionnaireItem name={name} required>
      <QuestionnaireTitle>{title}</QuestionnaireTitle>
      {description && <QuestionnaireDescription>{description}</QuestionnaireDescription>}
      <Choices options={options} onPick={onPick} />
      <QuestionnaireError>Pick one to continue.</QuestionnaireError>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
      </QuestionnaireActions>
    </QuestionnaireItem>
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
  const [emailError, setEmailError] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const lastItem = useRef("name");
  const pinged = useRef<string | null>(null);

  const read = (selector: string) => formRef.current?.querySelector<HTMLInputElement>(selector)?.value.trim() ?? "";
  const emailValue = () => read('input[type="email"]');

  // As soon as someone gets past the contact step, tell hello@ that a
  // potential client has started a quote. Sent once per email address.
  function handleItemChange(item: string) {
    const from = lastItem.current;
    lastItem.current = item;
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

  // Steps: name, email, need, package, notes, plus what the branch adds.
  const branchSteps =
    need === "website" ? (pick === "single-page" ? 1 : 2) : need === "shopify" ? 2 : need === "scale" ? (pick === "both" ? 2 : 1) : 2;
  const expectedTotal = 5 + branchSteps;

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
            We save these details when you press Next, so we can follow up if you get interrupted. See our{" "}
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
            onPick={setPick}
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

        {/* Scale: content and/or ad creatives, each with its own amount */}
        {need === "scale" && (pick === "content" || pick === "both") && (
          <ChoiceStep key={`content-${branch}`} name="content_amount" title="How much content?" options={monthly("pieces")} />
        )}
        {need === "scale" && (pick === "ad-creatives" || pick === "both") && (
          <ChoiceStep key={`ads-${branch}`} name="creative_amount" title="How many ad creatives?" options={monthly("creatives")} />
        )}

        {/* Price check: builds show their AUD starting price and must be confirmed. */}
        {estimate?.kind === "fixed" && (
          <QuestionnaireItem key={`budget-${branch}`} name="budget_ok" required>
            <QuestionnaireTitle>Your starting price</QuestionnaireTitle>
            <QuestionnaireDescription>Your quote confirms the final price for your project.</QuestionnaireDescription>
            <div className="rounded-[24px] border border-[#e2d9cc] bg-bone p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">{estimate.label}</p>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-ink">
                <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5249]">From</span>
                <span className="font-display text-5xl leading-none">{aud(estimate.from)}</span>
                <span className="text-base font-medium text-[#5c5249]">+ GST</span>
              </p>
              <p className="mt-3 text-[15px] text-[#5c5249]">
                Plus {estimate.monthlyLabel.toLowerCase()} from {aud(estimate.monthlyFrom)} a month + GST.
              </p>
            </div>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="yes">
                This works for my budget
                <QuestionnaireChoiceDescription>Not the right fit? Press Back to pick another package.</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError>Confirm the starting price to continue, or press Back to pick another package.</QuestionnaireError>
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
