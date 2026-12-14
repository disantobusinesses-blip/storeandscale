// Testimonial Rotator — GooseUI (https://github.com/goosen-x/gooseui). MIT License, Copyright (c) 2024 GooseUI.
// Sourced via 21st.dev (component 52838). Store & Scale changes:
// - colours mapped to the project's tokens (Clay progress ring, Bone focus gap)
// - `variant="strip"`: a one-line strip with the avatar rail visually hidden
//   (radios stay for keyboard use) and the whole strip pausing on hover
// - every quote is rendered in the server HTML; rotation is pure CSS and is
//   switched off for people who prefer reduced motion
import { type CSSProperties, type ReactNode, useId } from "react";
import { cn } from "@/lib/utils";

export type Testimonial = {
  quote: ReactNode;
  author: string;
  role?: ReactNode;
  /** Photo URL (square, 160px or more) or a custom node. Falls back to initials */
  avatar?: string | ReactNode;
};

export type TestimonialRotatorLabels = {
  /** Accessible label for an avatar radio */
  show: (author: string) => string;
  region: string;
};

export type TestimonialRotatorProps = {
  items: Testimonial[];
  /** Time per testimonial in ms */
  interval?: number;
  autoPlay?: boolean;
  defaultIndex?: number;
  /** Avatars above the quote or in a column on the left (from md) */
  orientation?: "vertical" | "horizontal";
  /** "strip" renders a single line with no visible avatars */
  variant?: "default" | "strip";
  /** Name of the radio group. Generated when omitted */
  name?: string;
  labels?: Partial<TestimonialRotatorLabels>;
  className?: string;
  /** Extra content shown beside the quotes (strip only) */
  aside?: ReactNode;
};

const defaultLabels: TestimonialRotatorLabels = {
  show: (author) => `Show review from ${author}`,
  region: "Reviews",
};

const avatarTones = ["bg-espresso text-bone", "bg-clay text-bone", "bg-sand text-espresso", "bg-ink text-bone"];

// Manual mode: the checked radio picks the quote, avatar and ring
const BASE_STYLES = `
.gooseui-tr-slide { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity 250ms, visibility 250ms allow-discrete; }
.gooseui-tr-avatar { opacity: 0.5; scale: 1; transition: opacity 300ms, scale 300ms; }
.gooseui-tr-avatar:hover { opacity: 0.9; scale: 1.05; }
.gooseui-tr-avatar:has(:checked) { opacity: 1; scale: 1.1; }
.gooseui-tr-avatar:has(:focus-visible) { box-shadow: 0 0 0 4px var(--color-background), 0 0 0 7px color-mix(in oklch, var(--color-ring) 50%, transparent); }
.gooseui-tr-ring { opacity: 0; }
.gooseui-tr-hit { visibility: hidden; }
.gooseui-tr-avatar:has(:checked) .gooseui-tr-ring { opacity: 1; }
.gooseui-tr-progress { stroke-dashoffset: 100; }
.gooseui-tr[data-auto] .gooseui-tr-avatar:has(:checked) .gooseui-tr-progress { stroke-dashoffset: 0; }
@media (prefers-reduced-motion: reduce) {
  .gooseui-tr-slide, .gooseui-tr-avatar { transition: none; }
}
`;

const MS = (value: number) => `${Math.round(value)}ms`;
const pct = (value: number) => `${Number(value.toFixed(4))}%`;

/**
 * Auto mode: every quote, avatar and ring runs one infinite cycle of
 * `count * interval`, shifted by its index. Checking a radio swaps the
 * animation name, which restarts the cycle from that testimonial.
 */
function autoStyles(set: string, count: number, interval: number, regionPause: boolean) {
  const slot = 100 / count;
  const fadeMs = Math.min(350, interval / 4);
  const fade = (fadeMs / (count * interval)) * 100;
  const scope = `.gooseui-tr[data-auto][data-tr-set="${set}"]`;
  let css = "";
  for (let k = 0; k < count; k++) {
    const id = `gooseui-tr-${set}-${k}`;
    css += `@keyframes ${id}-slide {
  0% { opacity: 0; visibility: visible; translate: 0 var(--tr-shift); }
  ${pct(fade)}, ${pct(slot - fade)} { opacity: 1; visibility: visible; translate: 0 0; }
  ${pct(slot)}, 100% { opacity: 0; visibility: hidden; translate: 0 calc(var(--tr-shift) * -1); }
}
@keyframes ${id}-on {
  0%, ${pct(slot - 0.001)} { opacity: 1; scale: 1.1; }
  ${pct(slot)}, 100% { opacity: 0.5; scale: 1; }
}
@keyframes ${id}-ring {
  0% { opacity: 1; stroke-dashoffset: 100; }
  ${pct(slot - 0.001)} { opacity: 1; stroke-dashoffset: 0; }
  ${pct(slot)}, 100% { opacity: 0; stroke-dashoffset: 0; }
}
@keyframes ${id}-track {
  0%, ${pct(slot - 0.001)} { opacity: 1; }
  ${pct(slot)}, 100% { opacity: 0; }
}
@keyframes ${id}-hit {
  0%, ${pct(fade - 0.001)}, ${pct(slot - fade + 0.001)}, 100% { visibility: hidden; }
  ${pct(fade)}, ${pct(slot - fade)} { visibility: visible; }
}
${scope}:has(.gooseui-tr-avatar:nth-child(${k + 1}) :checked) {
  --tr-k: ${k};
  --tr-slide: ${id}-slide;
  --tr-on: ${id}-on;
  --tr-ring: ${id}-ring;
  --tr-track: ${id}-track;
  --tr-hit: ${id}-hit;
}
`;
  }
  const anims = `:is(.gooseui-tr-slide, .gooseui-tr-avatar, .gooseui-tr-ring, .gooseui-tr-progress, .gooseui-tr-hit)`;
  const pause = regionPause
    ? `${scope}:hover ${anims}, ${scope}:focus-within ${anims} { animation-play-state: paused; }`
    : `@media (hover: hover) {
    ${scope}:has(.gooseui-tr-hit:hover) ${anims} { animation-play-state: paused; }
  }`;
  return `${css}
@media (prefers-reduced-motion: no-preference) {
  ${scope} { --tr-shift: ${regionPause ? 4 : 8}px; }
  ${scope} ${anims} {
    animation-duration: ${MS(count * interval)};
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    animation-fill-mode: both;
    animation-delay: calc((var(--i) - var(--tr-k) - ${count}) * ${MS(interval)});
  }
  ${scope} .gooseui-tr-slide { animation-name: var(--tr-slide); transition: none; }
  ${scope} .gooseui-tr-avatar { animation-name: var(--tr-on); transition: none; }
  ${scope} .gooseui-tr-ring { animation-name: var(--tr-track); }
  ${scope} .gooseui-tr-progress { animation-name: var(--tr-ring); }
  ${scope} .gooseui-tr-hit { animation-name: var(--tr-hit); }
  ${pause}
}
`;
}

function staticStyles(count: number) {
  let css = "";
  for (let k = 1; k <= count; k++) {
    css += `.gooseui-tr:has(.gooseui-tr-avatar:nth-child(${k}) :checked) .gooseui-tr-slide:nth-child(${k}) { opacity: 1; visibility: visible; }\n`;
  }
  return css;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function TestimonialRotator({
  items,
  interval = 6000,
  autoPlay = true,
  defaultIndex = 0,
  orientation = "vertical",
  variant = "default",
  name: nameProp,
  labels: labelsProp,
  className,
  aside,
}: TestimonialRotatorProps) {
  const labels = { ...defaultLabels, ...labelsProp };
  const autoName = useId();
  const name = nameProp ?? autoName;

  const count = items.length;
  if (count === 0) return null;
  const strip = variant === "strip";
  // Keeps an out-of-range defaultIndex in bounds
  const index = ((Math.trunc(defaultIndex) % count) + count) % count;
  const rotating = autoPlay && count > 1;
  const safeInterval = Math.max(500, Math.round(interval));
  const set = `${variant}-${count}-${safeInterval}`;
  const horizontal = orientation === "horizontal";

  return (
    <section
      aria-label={labels.region}
      data-auto={rotating || undefined}
      data-tr-set={set}
      className={cn(
        "gooseui-tr flex w-full",
        strip ? "items-center gap-4" : "flex-col items-center gap-8",
        !strip && horizontal && "md:flex-row md:items-center md:gap-12",
        className,
      )}
    >
      <style href="gooseui-testimonial-rotator" precedence="default">
        {BASE_STYLES}
      </style>
      <style href={`gooseui-testimonial-rotator-n${count}`} precedence="default">
        {staticStyles(count)}
      </style>
      {rotating && (
        <style href={`gooseui-testimonial-rotator-${set}`} precedence="default">
          {autoStyles(set, count, safeInterval, strip)}
        </style>
      )}

      <div
        role="radiogroup"
        aria-label={labels.region}
        className={cn(
          strip
            ? "sr-only"
            : cn("flex flex-wrap items-center justify-center gap-4", horizontal ? "md:grid md:shrink-0 md:grid-cols-2 md:gap-5" : "order-1"),
        )}
      >
        {items.map((item, i) => (
          <label
            key={`${item.author}-${i}`}
            style={{ "--i": i } as CSSProperties}
            className="gooseui-tr-avatar relative size-12 shrink-0 cursor-pointer rounded-full md:size-14"
          >
            <input type="radio" name={name} value={i} defaultChecked={i === index} aria-label={labels.show(item.author)} className="sr-only" />
            <span
              aria-hidden="true"
              className={cn(
                "flex size-full items-center justify-center overflow-hidden rounded-full text-sm font-semibold",
                typeof item.avatar === "string" || item.avatar ? "bg-sand" : avatarTones[i % avatarTones.length],
              )}
            >
              {typeof item.avatar === "string" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.avatar} alt={item.author} width={160} height={160} loading="lazy" decoding="async" className="size-full rounded-full object-cover" />
              ) : (
                (item.avatar ?? initials(item.author))
              )}
            </span>
            <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute -inset-1.5 size-[calc(100%+0.75rem)] -rotate-90 overflow-visible">
              <circle className="gooseui-tr-ring" cx="50" cy="50" r="47" fill="none" stroke="var(--color-border)" strokeWidth="4" />
              {rotating && (
                <circle
                  className="gooseui-tr-progress"
                  cx="50"
                  cy="50"
                  r="47"
                  fill="none"
                  stroke="var(--clay)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                />
              )}
            </svg>
            {rotating && <span aria-hidden="true" className="gooseui-tr-hit absolute inset-0 rounded-full" />}
          </label>
        ))}
      </div>

      <div
        className={cn(
          "relative grid w-full",
          strip ? "min-w-0 flex-1" : "min-h-40 max-w-2xl text-center",
          !strip && horizontal && "md:flex-1 md:text-left",
        )}
      >
        {items.map((item, i) => (
          <figure key={`${item.author}-${i}`} style={{ "--i": i } as CSSProperties} className={cn("gooseui-tr-slide", strip && "flex min-w-0 flex-col justify-center sm:flex-row sm:items-center sm:gap-2")}>
            <blockquote className={cn(strip ? "w-full min-w-0 truncate sm:w-auto" : "text-lg leading-relaxed tracking-tight text-balance md:text-xl")}>{item.quote}</blockquote>
            <figcaption className={cn(strip ? "shrink-0 whitespace-nowrap text-[11px] leading-tight sm:text-[13px]" : "mt-5")}>
              <span className={cn(strip ? "font-semibold" : "block font-semibold")}>{item.author}</span>
              {item.role && <span className={cn(strip ? "ml-1 opacity-70" : "block text-sm text-muted-foreground")}>{item.role}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      {strip && aside}
    </section>
  );
}

export default TestimonialRotator;
