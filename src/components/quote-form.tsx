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

type Need = "website" | "shopify" | "scale";
type Opt = { value: string; label: string; note?: string };

const NEEDS: Opt[] = [
  { value: "website", label: "A website", note: "Custom site for a trade or service business" },
  { value: "shopify", label: "A Shopify store", note: "Design, setup and products loaded" },
  { value: "scale", label: "Help to scale", note: "Blog content or ad creatives" },
];

const PACKAGES: Record<Need, Opt[]> = {
  website: [
    { value: "single-page", label: "Single page", note: "From $859 + GST" },
    { value: "starter", label: "Starter", note: "From $1,999 + GST" },
    { value: "growth", label: "Growth", note: "From $2,999 + GST" },
    { value: "premium", label: "Premium", note: "From $6,999 + GST" },
  ],
  shopify: [
    { value: "single-product", label: "Single product store", note: "From $859 + GST" },
    { value: "starter", label: "Starter, up to 10 products", note: "From $1,999 + GST" },
    { value: "growth", label: "Growth, up to 20 products", note: "From $3,499 + GST. Includes 1 free blog a month" },
    { value: "premium", label: "Premium, up to 50 products", note: "From $5,999 + GST. Includes 1 free blog a month" },
  ],
  scale: [
    { value: "blogs", label: "Blog content" },
    { value: "ad-creatives", label: "Ad creatives" },
    { value: "both", label: "Both" },
  ],
};

const AMOUNTS: Record<Need, { title: string; options: Opt[] }> = {
  website: {
    title: "How many pages?",
    options: [
      { value: "1", label: "1 page" },
      { value: "2-5", label: "2 to 5 pages" },
      { value: "6-10", label: "6 to 10 pages" },
      { value: "10+", label: "More than 10 pages" },
    ],
  },
  shopify: {
    title: "How many products?",
    options: [
      { value: "1", label: "1 product" },
      { value: "up-to-10", label: "Up to 10 products" },
      { value: "up-to-20", label: "Up to 20 products" },
      { value: "up-to-50", label: "Up to 50 products" },
    ],
  },
  scale: {
    title: "How much each month?",
    options: [
      { value: "light", label: "1 to 2 blogs or up to 4 ad creatives" },
      { value: "medium", label: "4 blogs or up to 8 ad creatives" },
      { value: "heavy", label: "8+ blogs or 12+ ad creatives" },
    ],
  },
};

const NEED_LABEL: Record<Need, string> = { website: "website", shopify: "Shopify store", scale: "scaling" };

export default function QuoteForm() {
  const [need, setNeed] = useState<Need | null>(null);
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
        <p className="mx-auto mt-5 max-w-md text-lg text-[#5c5249]">We will email your quote from hello@storeandscale.com.</p>
        <Link href="/" className="mt-8 inline-block font-semibold text-espresso underline underline-offset-4">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-[32px] border border-[#e2d9cc] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(71,49,38,0.5)] sm:p-10">
      <Questionnaire onSubmit={handleSubmit}>
        <QuestionnaireProgress />

        <QuestionnaireItem name="need" required>
          <QuestionnaireTitle>What do you need?</QuestionnaireTitle>
          <QuestionnaireChoices>
            {NEEDS.map((o) => (
              <QuestionnaireChoice key={o.value} value={o.value} onChange={() => setNeed(o.value as Need)}>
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
          <QuestionnaireItem key={`package-${need}`} name="package" required>
            <QuestionnaireTitle>Which package?</QuestionnaireTitle>
            <QuestionnaireDescription>Pick the closest fit for your {NEED_LABEL[need]}. Your quote confirms the final price.</QuestionnaireDescription>
            <QuestionnaireChoices>
              {PACKAGES[need].map((o) => (
                <QuestionnaireChoice key={o.value} value={o.value}>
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
        )}

        {need && (
          <QuestionnaireItem key={`amount-${need}`} name="amount" required>
            <QuestionnaireTitle>{AMOUNTS[need].title}</QuestionnaireTitle>
            <QuestionnaireChoices>
              {AMOUNTS[need].options.map((o) => (
                <QuestionnaireChoice key={o.value} value={o.value}>
                  {o.label}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
            <QuestionnaireError>Pick one to continue.</QuestionnaireError>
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
