"use client";
// Feature Section from karaui.kamisama-v0.my.id, sourced via 21st.dev.
// Adapted for Store & Scale: brand colours and type sizes, visual panel only at wide sizes
// so the list stays short on phones.

import { Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export interface FeatureSectionItem {
  id: string;
  title: string;
  description: ReactNode;
  icon?: ReactNode;
  /** What the visual panel shows while this feature is active. */
  visual: ReactNode;
}

export interface FeatureSectionProps {
  features: FeatureSectionItem[];
  /** Name of the tab list for screen readers. */
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Advance through features on a timer. Default true. */
  autoplay?: boolean;
  /** Milliseconds per feature. Default 6000. */
  interval?: number;
  visualPosition?: "left" | "right";
  /** Classes for the visual panel (set its height here). */
  visualClassName?: string;
  className?: string;
}

export function FeatureSection({
  features,
  label = "Features",
  value: valueProp,
  defaultValue,
  onValueChange,
  autoplay = true,
  interval = 6000,
  visualPosition = "right",
  visualClassName,
  className,
}: FeatureSectionProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const [internal, setInternal] = useState(defaultValue ?? features[0]?.id ?? "");
  const controlled = valueProp !== undefined;
  const active = controlled ? valueProp : internal;
  const [dir, setDir] = useState<1 | -1>(1);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const progress = useMotionValue(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    features.findIndex((f) => f.id === active),
  );

  const select = useCallback(
    (index: number) => {
      const target = features[(index + features.length) % features.length];
      if (!target) return;
      setDir(index >= activeIndex ? 1 : -1);
      progress.set(0);
      if (!controlled) setInternal(target.id);
      onValueChange?.(target.id);
    },
    [features, activeIndex, controlled, onValueChange, progress],
  );

  const running = autoplay && !reduce && !stopped && !hovered && !focused && inView && features.length > 1;

  // A frame loop owns the progress value so pausing holds the exact position.
  const selectRef = useRef(select);
  selectRef.current = select;
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = progress.get() + (now - last) / interval;
      last = now;
      if (next >= 1) {
        selectRef.current(activeIndex + 1);
      } else progress.set(next);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, interval, progress, activeIndex]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const map: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: features.length - 1,
    };
    if (!(event.key in map)) return;
    event.preventDefault();
    const next = (map[event.key] + features.length) % features.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  const current = features[activeIndex];
  const panelId = `${baseId}-panel`;
  const slide = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, y: d * 28, scale: 0.98 }),
    center: { opacity: 1, y: 0, scale: 1 },
    exit: (d: number) =>
      reduce ? { opacity: 0 } : { opacity: 0, y: d * -28, scale: 0.98, transition: { duration: 0.2, ease: EASE_OUT } },
  };

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      className={cn("@container w-full", className)}
    >
      <div
        className={cn(
          "grid gap-6 @3xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @3xl:items-center @3xl:gap-10",
          visualPosition === "left" && "@3xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]",
        )}
      >
        <div className={cn("flex flex-col", visualPosition === "left" && "@3xl:order-2")}>
          <div role="tablist" aria-orientation="vertical" aria-label={label} className="flex flex-col gap-1">
            {features.map((feature, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={feature.id}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls={panelId}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "relative overflow-hidden rounded-2xl py-3.5 pr-4 pl-6 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-clay",
                    isActive ? "bg-white shadow-[0_18px_40px_-28px_rgba(71,49,38,0.55)]" : "hover:bg-white/60",
                  )}
                >
                  {/* Progress rail: a track with a fill scaled from the top. */}
                  <span aria-hidden className="absolute top-3.5 bottom-3.5 left-2.5 w-[3px] overflow-hidden rounded-full bg-espresso/10">
                    {isActive ? (
                      <motion.span
                        style={{ scaleY: autoplay && !reduce ? progress : 1 }}
                        className="absolute inset-0 origin-top rounded-full bg-clay"
                      />
                    ) : null}
                  </span>
                  <span className="flex items-center gap-3">
                    {feature.icon ? (
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full transition-colors [&_svg]:size-[18px]",
                          isActive ? "bg-espresso text-bone" : "bg-sand text-espresso",
                        )}
                      >
                        {feature.icon}
                      </span>
                    ) : null}
                    <span className={cn("text-[17px] font-bold transition-colors", isActive ? "text-ink" : "text-muted-foreground")}>
                      {feature.title}
                    </span>
                  </span>
                  <AnimatePresence initial={false}>
                    {isActive ? (
                      // Height animated on purpose: the open row has to push the rows below it down.
                      <motion.span
                        key="desc"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.28, ease: EASE_OUT }}
                        className="block overflow-hidden"
                      >
                        <span className={cn("block pt-2 text-[15px] leading-relaxed text-muted-foreground", feature.icon && "pl-12")}>
                          {feature.description}
                        </span>
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
          {autoplay && !reduce && features.length > 1 ? (
            <button
              type="button"
              onClick={() => setStopped(!stopped)}
              aria-label={stopped ? "Resume autoplay" : "Pause autoplay"}
              className="mt-3 inline-flex h-11 items-center gap-1.5 self-start rounded-full px-4 text-sm font-semibold text-muted-foreground outline-none hover:bg-white hover:text-ink focus-visible:ring-2 focus-visible:ring-clay"
            >
              {stopped ? <Play aria-hidden className="size-3.5" /> : <Pause aria-hidden className="size-3.5" />}
              {stopped ? "Play" : "Pause"}
            </button>
          ) : null}
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={current ? `${baseId}-tab-${activeIndex}` : undefined}
          className={cn(
            "relative hidden overflow-hidden rounded-[28px] border border-[#e2d9cc] bg-sand @3xl:block",
            visualClassName ?? "h-[26rem]",
            visualPosition === "left" && "@3xl:order-1",
          )}
        >
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            {current ? (
              <motion.div
                key={current.id}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="absolute inset-0"
              >
                {current.visual}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default FeatureSection;
