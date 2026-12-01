// Accordion by ddoemonn, sourced via 21st.dev. Restyled for Store & Scale (larger type, brand colours).
"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.23, 1, 0.32, 1] as const;
const EXIT_EASE = [0.4, 0, 1, 1] as const;
const DISCLOSE = { type: "spring", stiffness: 480, damping: 40, mass: 0.6 } as const;
const CHEVRON = { type: "spring", stiffness: 700, damping: 46, mass: 0.5 } as const;
const NONE: readonly string[] = [];

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
type Inertable = HTMLElement & { inert?: boolean };

function useAutoHeight() {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [ready, setReady] = useState(false);
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const next = el.getBoundingClientRect().height;
      setHeight((prev) => (Math.abs(prev - next) < 0.5 ? prev : next));
    };
    read();
    setReady(true);
    const observer = new ResizeObserver(read);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, height, ready };
}

type HeaderProps = {
  id: string;
  ref: (node: HTMLButtonElement | null) => void;
  type: "button";
  onClick: () => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
  "aria-expanded": boolean;
  "aria-controls": string;
};
type PanelProps = { id: string; role: "region"; "aria-labelledby": string; "aria-hidden": true | undefined };

function useAccordion(items: { id: string }[], defaultOpen: readonly string[]) {
  const base = useId();
  const [open, setOpen] = useState<string[]>(() => defaultOpen.slice(0, 1));
  const headers = useRef(new Map<string, HTMLButtonElement>());
  const binders = useRef(new Map<string, HeaderProps["ref"]>());

  const headerRef = useCallback((id: string): HeaderProps["ref"] => {
    const cached = binders.current.get(id);
    if (cached) return cached;
    const bind = (node: HTMLButtonElement | null) => {
      if (node) headers.current.set(id, node);
      else headers.current.delete(id);
    };
    binders.current.set(id, bind);
    return bind;
  }, []);

  const toggle = useCallback((id: string) => setOpen((o) => (o.includes(id) ? [] : [id])), []);
  const order = useMemo(() => items.map((i) => i.id), [items]);

  const move = useCallback(
    (id: string, delta: number, edge: "first" | "last" | null) => {
      const at = order.indexOf(id);
      if (at < 0) return;
      const next = edge === "first" ? 0 : edge === "last" ? order.length - 1 : (at + delta + order.length) % order.length;
      headers.current.get(order[next])?.focus();
    },
    [order],
  );

  const headerProps = (id: string): HeaderProps => ({
    id: `${base}-header-${id}`,
    ref: headerRef(id),
    type: "button",
    onClick: () => toggle(id),
    onKeyDown: (event) => {
      if (event.key === "ArrowDown") { event.preventDefault(); move(id, 1, null); }
      else if (event.key === "ArrowUp") { event.preventDefault(); move(id, -1, null); }
      else if (event.key === "Home") { event.preventDefault(); move(id, 0, "first"); }
      else if (event.key === "End") { event.preventDefault(); move(id, 0, "last"); }
    },
    "aria-expanded": open.includes(id),
    "aria-controls": `${base}-panel-${id}`,
  });

  const panelProps = (id: string): PanelProps => ({
    id: `${base}-panel-${id}`,
    role: "region",
    "aria-labelledby": `${base}-header-${id}`,
    "aria-hidden": open.includes(id) ? undefined : true,
  });

  return { isOpen: (id: string) => open.includes(id), headerProps, panelProps };
}

export type AccordionItem = { id: string; title: React.ReactNode; content: React.ReactNode };

export function Accordion({
  items,
  defaultOpen = NONE,
  className = "",
}: {
  items: readonly AccordionItem[];
  defaultOpen?: readonly string[];
  className?: string;
}) {
  const reduced = useReducedMotion();
  const entries = useMemo(() => items.map(({ id }) => ({ id })), [items]);
  const { isOpen, headerProps, panelProps } = useAccordion(entries, defaultOpen);

  return (
    <div className={`divide-y divide-[#e2d9cc] overflow-hidden rounded-[24px] border border-[#e2d9cc] bg-white ${className}`}>
      {items.map((item) => (
        <AccordionRow
          key={item.id}
          item={item}
          open={isOpen(item.id)}
          reduced={Boolean(reduced)}
          header={headerProps(item.id)}
          panel={panelProps(item.id)}
        />
      ))}
    </div>
  );
}

function AccordionRow({
  item,
  open,
  reduced,
  header,
  panel,
}: {
  item: AccordionItem;
  open: boolean;
  reduced: boolean;
  header: HeaderProps;
  panel: PanelProps;
}) {
  const { ref, height, ready } = useAutoHeight();

  useEffect(() => {
    const el = ref.current as Inertable | null;
    if (!el) return;
    el.inert = !open;
    return () => {
      el.inert = false;
    };
  }, [ref, open]);

  return (
    <div>
      <h3>
        <button
          {...header}
          className="flex w-full items-center gap-4 px-6 py-5 text-left outline-none transition-colors duration-150 hover:bg-bone focus-visible:bg-sand/60"
        >
          <span className={`min-w-0 flex-1 text-[17px] font-semibold ${open ? "text-espresso" : "text-ink"}`}>
            {item.title}
          </span>
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 256 256"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-clay"
            initial={false}
            animate={{ rotate: open ? 180 : 0 }}
            transition={reduced ? { duration: 0 } : CHEVRON}
          >
            <path d="M208 96l-80 80-80-80" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </button>
      </h3>
      <motion.div
        initial={false}
        animate={ready ? { height: open ? height : 0 } : {}}
        transition={reduced ? { duration: 0 } : DISCLOSE}
        style={{ overflow: "hidden", height: ready ? undefined : open ? "auto" : 0 }}
      >
        <div {...panel} ref={ref} className="bg-bone">
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={reduced ? { duration: 0 } : open ? { duration: 0.18, ease: EASE } : { duration: 0.14, ease: EXIT_EASE }}
            className="px-6 pb-6 pt-4 text-[16px] leading-relaxed text-[#4a4038]"
          >
            {item.content}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Accordion;
