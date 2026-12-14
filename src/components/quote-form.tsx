"use client";

import { useState } from "react";
import Link from "next/link";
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

type Need = "website" | "shopify" | "scale";
type Opt = { value: string; label: string; note?: string };

// Package options read their prices from lib/quote-pricing, the same table the
// email uses, so the form and the inbox can never disagree.
const packageOptions = (need: "website" | "shopify", names: Record<string, string>): Opt[] =>
  Object.entries(names).map(([value, label]) => {
    const p = PACKAGES[need][value];
    return { value, label, note: [p.detail, `From ${aud(p.from)} + GST`].filter(Boolean).join(". ") };
  });

const NEEDS: Opt[] = [
  { value: "website", label: "A website", note: "Custom site for a trade or service business" },
  { value: "shopify", label: "A Shopify store", note: "Design, setup and products loaded" },
  { value: "scale", label: "Help to scale", note: "Content or ad creatives for your brand" },
];

// Question 2 depends on question 1
const STEP2: Record<Need, { title: string; description: string; options: Opt[] }> = {
  website: {
    title: "Which package?",
    description: "Prices in Australian dollars. Your quote confirms the final price.",
    options: packageOptions("website", { "single-page": "Single page", starter: "Starter", growth: "Growth", premium: "Premium" }),
  },
  shopify: {
    title: "Which package?",
    description: "Prices in Australian dollars. Each package includes the number of products shown.",
    options: packageOptions("shopify", { "single-product": "Single product store", starter: "Starter", growth: "Growth", premium: "Premium" }),
  },
  scale: {
    title: "What kind of help?",
    description: "Pick one, or both.",
    options: [
      { value: "content", label: "Content", note: "Posts and videos for your socials" },
      { value: "ad-creatives", label: "Ad creatives", note: "Ready-to-run Meta ads for your brand" },
      { value: "both", label: "Both" },
    ],
  },
};

const PAGES: Opt[] = [
  { value: "2-5", label: "2 to 5 pages" },
  { value: "6-10", label: "6 to 10 pages" },
  { value: "10+", label: "More than 10 pages" },
];

const STORE_TYPE: Opt[] = [
  { value: "new", label: "A brand new store" },
  { value: "redesign", label: "A redesign of my current store" },
];

const monthly = (thing: string): Opt[] => [
  { value: "up-to-4", label: `Up to 4 ${thing} a month` },
  { value: "up-to-8", label: `Up to 8 ${thing} a month` },
  { value: "12+", label: `12 or more ${thing} a month` },
];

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
      <QuestionnaireChoices>
        {options.map((o) => (
          <QuestionnaireChoice key={o.value} value={o.value} onChange={() => onPick?.(o.value)}>
            {o.label}
            {o.note && <QuestionnaireChoiceDescription>{o.note}</QuestionnaireChoiceDescription>}
          </QuestionnaireChoice>
        ))}
      </QuestionnaireChoices>
      <QuestionnaireError>Pick one to continue.</QuestionnaireError>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
      </QuestionnaireActions>
    </QuestionnaireItem>
  );
}

export default function QuoteForm() {
  const [need, setNeed] = useState<Need | null>(null);
  const [pick, setPick] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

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

  return (
    <div className="rounded-[32px] border border-[#e2d9cc] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(71,49,38,0.5)] sm:p-10">
      <Questionnaire onSubmit={handleSubmit}>
        <QuestionnaireProgress />
        {/* Spam trap: hidden from people, bots fill it in and get silently dropped */}
        <input type="text" name="website_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

        <QuestionnaireItem name="need" required>
          <QuestionnaireTitle>What do you need?</QuestionnaireTitle>
          <QuestionnaireChoices>
            {NEEDS.map((o) => (
              <QuestionnaireChoice
                key={o.value}
                value={o.value}
                onChange={() => {
                  setNeed(o.value as Need);
                  setPick(null);
                }}
              >
                {o.label}
                {o.note && <QuestionnaireChoiceDescription>{o.note}</QuestionnaireChoiceDescription>}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError>Pick one to continue.</QuestionnaireError>
          <QuestionnaireActions>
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

        {/* Price check before contact details: builds show their AUD starting price and
            must be confirmed, so only people with the budget send a request. */}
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

        <QuestionnaireItem name="name" required>
          <QuestionnaireTitle>What is your name?</QuestionnaireTitle>
          <QuestionnaireInput type="text" autoComplete="name" placeholder="Your name" aria-label="Your name" />
          <QuestionnaireError>Please add your name.</QuestionnaireError>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext />
          </QuestionnaireActions>
        </QuestionnaireItem>

        <QuestionnaireItem name="email" required>
          <QuestionnaireTitle>Where should we send your quote?</QuestionnaireTitle>
          <QuestionnaireInput type="email" autoComplete="email" placeholder="you@business.com.au" aria-label="Email address" />
          <QuestionnaireError>Please add a valid email.</QuestionnaireError>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext />
          </QuestionnaireActions>
        </QuestionnaireItem>

        <QuestionnaireItem name="business">
          <QuestionnaireTitle>Business name and current website</QuestionnaireTitle>
          <QuestionnaireDescription>Optional. A link helps us quote faster.</QuestionnaireDescription>
          <QuestionnaireInput type="text" autoComplete="organization" placeholder="e.g. Smith Electrical, smithelectrical.com.au" aria-label="Business name and website" />
          <QuestionnaireError>Add your business, or press Skip.</QuestionnaireError>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip />
            <QuestionnaireNext />
          </QuestionnaireActions>
        </QuestionnaireItem>

        <QuestionnaireItem name="notes">
          <QuestionnaireTitle>Anything else we should know?</QuestionnaireTitle>
          <QuestionnaireDescription>Optional. Deadlines, sites you like, features you need.</QuestionnaireDescription>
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
            <QuestionnaireSubmit disabled={status === "sending"}>
              {status === "sending" ? "Sending" : "Send request"}
            </QuestionnaireSubmit>
          </QuestionnaireActions>
        </QuestionnaireItem>
      </Questionnaire>
    </div>
  );
}
