// Questionnaire by uiable, sourced via 21st.dev (built on @shadcn/react/questionnaire).
// Restyled for Store & Scale: large rounded choice cards, brand colours.
"use client";

import * as React from "react";
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import { CheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Questionnaire({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Root>) {
  return <QuestionnairePrimitive.Root data-slot="questionnaire" className={cn("flex w-full min-w-0 flex-col gap-6", className)} {...props} />;
}

function QuestionnaireProgress({
  className,
  expectedTotal,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Progress> & { expectedTotal?: number }) {
  return (
    <QuestionnairePrimitive.Progress
      data-slot="questionnaire-progress"
      className={cn("flex flex-col gap-2", className)}
      render={(p, state) => {
        // Later questions mount as answers come in, so use the expected total
        // to keep the bar moving forward only.
        const total = Math.max(state.total, expectedTotal ?? 0, 1);
        const pct = Math.min(100, Math.round((state.current / total) * 100));
        return (
          <div {...p} aria-valuemax={total} aria-valuetext={`Step ${state.current} of ${total}`}>
            <div className="flex items-baseline justify-between text-sm font-semibold uppercase tracking-[0.14em] tabular-nums">
              <span className="text-clay">
                Step {state.current} of {total}
              </span>
              <span className="text-[#5c5249]">{pct}% done</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-sand">
              <div className="h-full rounded-full bg-espresso transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      }}
      {...props}
    />
  );
}

function QuestionnaireItem({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Item> & { multiple?: boolean }) {
  return (
    <QuestionnairePrimitive.Item
      data-slot="questionnaire-item"
      data-multiple={props.multiple ? "" : undefined}
      className={cn("flex min-w-0 flex-col gap-5 border-0 p-0", className)}
      {...props}
    />
  );
}

function QuestionnaireTitle({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Title>) {
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      className={cn("font-display text-3xl uppercase leading-[1] text-ink sm:text-4xl", className)}
      {...props}
    />
  );
}

function QuestionnaireDescription({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Description>) {
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      className={cn("text-base text-[#5c5249]", className)}
      {...props}
    />
  );
}

function QuestionnaireChoices({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Choices>) {
  return <QuestionnairePrimitive.Choices data-slot="questionnaire-choices" className={cn("grid min-w-0 gap-3", className)} {...props} />;
}

function QuestionnaireChoice({
  children,
  className,
  trailing,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choice> & { trailing?: React.ReactNode }) {
  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      className={cn(
        "group/choice relative flex min-h-16 cursor-pointer select-none items-center gap-4 rounded-[20px] border border-[#e2d9cc] bg-white px-5 py-4 text-start text-[16px] font-medium text-ink transition-colors hover:border-clay hover:bg-bone has-[>input:focus-visible]:ring-2 has-[>input:focus-visible]:ring-clay data-checked:border-espresso data-checked:bg-sand/40 data-invalid:border-[#b42318]",
        className,
      )}
      {...props}
    >
      <QuestionnairePrimitive.ChoiceInput data-slot="questionnaire-choice-input" className="absolute inset-0 z-10 size-full cursor-pointer opacity-0" />
      <span
        aria-hidden="true"
        className="pointer-events-none relative flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-[#cbbfae] transition-colors group-data-checked/choice:border-espresso group-data-checked/choice:bg-espresso"
      >
        <CheckIcon className="hidden size-3 text-bone group-data-checked/choice:block" strokeWidth={3} />
      </span>
      <QuestionnairePrimitive.ChoiceLabel data-slot="questionnaire-choice-label" className="flex min-w-0 flex-1 flex-col gap-0.5 leading-snug">
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      {/* Sits above the full-card radio input so it can be tapped on its own. */}
      {trailing && <span className="relative z-20 shrink-0">{trailing}</span>}
    </QuestionnairePrimitive.Choice>
  );
}

function QuestionnaireChoiceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="questionnaire-choice-description" className={cn("text-sm font-normal text-[#5c5249]", className)} {...props} />;
}

function QuestionnaireInput({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Input>) {
  return (
    <QuestionnairePrimitive.Input
      data-slot="questionnaire-input"
      className={cn(
        "h-14 w-full min-w-0 rounded-[18px] border border-[#d9cfc1] bg-white px-5 text-[17px] text-ink transition-[color,box-shadow] placeholder:text-[#9b8f82] focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 aria-invalid:border-[#b42318]",
        className,
      )}
      {...props}
    />
  );
}

function QuestionnaireError({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Error>) {
  return <QuestionnairePrimitive.Error data-slot="questionnaire-error" className={cn("text-sm font-medium text-[#b42318]", className)} {...props} />;
}

function QuestionnaireActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="questionnaire-actions" className={cn("flex w-full flex-wrap items-center justify-end gap-3 pt-2", className)} {...props} />;
}

function QuestionnairePrevious({ children, className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Previous>) {
  return (
    <QuestionnairePrimitive.Previous className={cn(buttonVariants({ variant: "outline" }), "mr-auto", className)} {...props}>
      {children ?? "Back"}
    </QuestionnairePrimitive.Previous>
  );
}

function QuestionnaireSkip({ children, className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Skip>) {
  return (
    <QuestionnairePrimitive.Skip className={cn(buttonVariants({ variant: "ghost" }), className)} {...props}>
      {children ?? "Skip"}
    </QuestionnairePrimitive.Skip>
  );
}

function QuestionnaireNext({ children, className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Next>) {
  return (
    <QuestionnairePrimitive.Next className={cn(buttonVariants(), className)} {...props}>
      {children ?? "Next"}
    </QuestionnairePrimitive.Next>
  );
}

function QuestionnaireSubmit({ children, className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Submit>) {
  return (
    <QuestionnairePrimitive.Submit className={cn(buttonVariants(), className)} {...props}>
      {children ?? "Submit"}
    </QuestionnairePrimitive.Submit>
  );
}

export {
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
};
