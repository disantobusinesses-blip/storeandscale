// Pricing 7 (toggle between plans), sourced via 21st.dev (supplied by Stef).
// Adapted for Store & Scale: Radix toggle group, brand colours, magnetic CTA, one-off "from" prices.
"use client";

import { useState } from "react";
import Link from "next/link";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const animVariant: Variants = {
  initial: { opacity: 0, y: 14, filter: "blur(2px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", damping: 22, stiffness: 320 } },
  exit: { opacity: 0, y: -10, filter: "blur(2px)", transition: { duration: 0.15 } },
};

export type PricingTier = {
  value: string;
  label: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  note: string;
};

export function PricingToggle({
  tiers,
  defaultValue,
  eyebrow = "Pricing",
  title = "Clear starting prices.",
  description = "Pick what you need. All prices exclude GST, and your quote confirms the final price.",
  headingLevel = "h2",
}: {
  tiers: PricingTier[];
  defaultValue: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  // Card title sits one level below the section heading (h1 to h2, h2 to h3).
  const CardHeading = headingLevel === "h1" ? "h2" : "h3";
  const [selected, setSelected] = useState(defaultValue);
  const current = tiers.find((t) => t.value === selected) ?? tiers[0];

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="w-fit rounded-full bg-sand px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso">{eyebrow}</span>
          <Heading className="font-display text-5xl uppercase leading-[0.92] text-ink sm:text-6xl">{title}</Heading>
          <p className="max-w-xl text-lg text-muted-foreground">{description}</p>
        </div>

        <ToggleGroup.Root
          style={{ outline: "revert" }}
          type="single"
          value={selected}
          onValueChange={(v) => v && setSelected(v)}
          aria-label="Choose a service"
          className="flex justify-center gap-1 rounded-full border border-[#e2d9cc] bg-white p-1"
        >
          {tiers.map((tier) => (
            <ToggleGroup.Item
              key={tier.value}
              value={tier.value}
              aria-label={`Show ${tier.label} pricing`}
              className="rounded-full px-4 py-2.5 text-[13px] font-semibold sm:min-w-28 sm:px-6 sm:text-sm text-ink/70 transition-colors hover:text-ink data-[state=on]:bg-espresso data-[state=on]:text-bone sm:px-6"
            >
              {tier.label}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>

        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div key={current.value} variants={animVariant} initial="initial" animate="animate" exit="exit" className="rounded-[36px] bg-sand/70 p-1.5">
              <div className="grid grid-cols-1 items-start gap-8 rounded-[30px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(71,49,38,0.5)] sm:p-10 md:grid-cols-[1.25fr_auto_1fr]">
                <div className="flex flex-col gap-6 md:order-3">
                  <div className="flex flex-col gap-2">
                    <CardHeading className="text-xl font-bold text-ink">{current.title}</CardHeading>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">{current.description}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground">From AUD</span>
                      <span className="font-display text-6xl text-ink tabular-nums">{current.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{current.note}</p>
                  </div>
                  <MagneticButton asChild variant="espresso" className="w-full">
                    <Link href="/quote">
                      Get my quote
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </Link>
                  </MagneticButton>
                </div>

                <div className="hidden w-px self-stretch bg-[#e2d9cc] md:order-2 md:block" />

                <ul className="flex flex-col gap-3.5 md:order-1">
                  {current.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-espresso">
                        <CheckIcon className="size-3 text-bone" />
                      </span>
                      <span className="text-[15px] text-ink/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="text-center text-base text-muted-foreground">
          Not sure which fits?{" "}
          <Link href="/quote" className="font-semibold text-espresso underline underline-offset-4">
            Answer a few questions
          </Link>{" "}
          and we will tell you.
        </p>
      </div>
    </div>
  );
}

export default PricingToggle;
