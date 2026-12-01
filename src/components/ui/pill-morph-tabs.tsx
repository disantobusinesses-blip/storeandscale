// Pill Morph Tabs by ruixen.ui, sourced via 21st.dev. Restyled with an Espresso pill.
"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export interface PillTab {
  value: string;
  label: React.ReactNode;
  panel?: React.ReactNode;
}

export default function PillMorphTabs({
  items,
  defaultValue,
  className,
  ariaLabel,
}: {
  items: PillTab[];
  defaultValue?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const first = items[0]?.value ?? "tab-0";
  const [value, setValue] = React.useState<string>(defaultValue ?? first);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const triggerRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = React.useState<{ left: number; width: number } | null>(null);
  const [isExpanding, setIsExpanding] = React.useState(false);

  const measure = React.useCallback(() => {
    const list = listRef.current;
    const activeEl = triggerRefs.current[value];
    if (!list || !activeEl) return setIndicator(null);
    const listRect = list.getBoundingClientRect();
    const tRect = activeEl.getBoundingClientRect();
    setIndicator({ left: tRect.left - listRect.left + list.scrollLeft, width: tRect.width });
  }, [value]);

  React.useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    Object.values(triggerRefs.current).forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  React.useEffect(() => {
    setIsExpanding(true);
    const id = window.setTimeout(() => setIsExpanding(false), 300);
    return () => window.clearTimeout(id);
  }, [value]);

  return (
    <div className={cn("w-full", className)}>
      <Tabs value={value} onValueChange={setValue}>
        <div className="flex justify-center">
          <div ref={listRef} className="relative inline-flex items-center gap-1 rounded-full border border-[#e2d9cc] bg-white p-1">
            {indicator && (
              <motion.div
                layout
                initial={false}
                animate={{ left: indicator.left, width: indicator.width, scaleY: isExpanding ? 1.06 : 1, borderRadius: isExpanding ? 24 : 999 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-espresso"
                style={{ left: indicator.left, width: indicator.width, boxShadow: "0 6px 20px rgba(71,49,38,0.25)" }}
              />
            )}
            <TabsList className="relative flex gap-1" aria-label={ariaLabel}>
              {items.map((it) => {
                const isActive = it.value === value;
                return (
                  <TabsTrigger
                    key={it.value}
                    value={it.value}
                    ref={(el: HTMLButtonElement | null) => {
                      triggerRefs.current[it.value] = el;
                    }}
                    className={cn(
                      "relative z-10 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5",
                      isActive ? "text-bone" : "text-ink/70 hover:text-ink",
                    )}
                  >
                    {it.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
        </div>
        <div className="mt-10">
          {items.map((it) => (
            <TabsContent key={it.value} value={it.value}>
              {it.panel ?? null}
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
