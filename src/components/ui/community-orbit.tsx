// Community Orbit, sourced via 21st.dev (supplied by Stef).
// Adapted for Store & Scale: brand colours, client sites as avatars, stats sit under the arc
// in a responsive row so they stay readable on phones, and everything starts when scrolled into view.
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { workImageSize } from "@/lib/work-image";

export type OrbitRing = "outer" | "inner";
interface OrbitBase {
  ring: OrbitRing;
  angle: number;
}
export interface OrbitAvatarItem extends OrbitBase {
  kind: "avatar";
  src: string;
  alt?: string;
  size?: number;
}
export interface OrbitPillItem extends OrbitBase {
  kind: "pill";
  icon: ReactNode;
  label: string;
}
export interface OrbitStatusItem extends OrbitBase {
  kind: "status";
  label: string;
}
export interface OrbitCheckItem extends OrbitBase {
  kind: "check";
}
export type OrbitItem = OrbitAvatarItem | OrbitPillItem | OrbitStatusItem | OrbitCheckItem;
export interface OrbitStat {
  /** Small label before the value, e.g. a currency. */
  prefix?: string;
  value: string;
  label: string;
}
export interface OrbitTag {
  icon: ReactNode;
  label: string;
  href: string;
}

const STAGE_W = 1200;
const STAGE_H = 400;
const CENTER = { x: 600, y: 620 };
const RADIUS: Record<OrbitRing, number> = { outer: 492, inner: 404 };

function positionOnRing(ring: OrbitRing, angle: number): CSSProperties {
  const rad = (angle * Math.PI) / 180;
  const r = RADIUS[ring];
  return { left: CENTER.x + r * Math.cos(rad), top: CENTER.y - r * Math.sin(rad) };
}

function arcPath(r: number) {
  const dy = CENTER.y - STAGE_H;
  const dx = Math.sqrt(r * r - dy * dy);
  return `M ${CENTER.x - dx} ${STAGE_H} A ${r} ${r} 0 0 1 ${CENTER.x + dx} ${STAGE_H}`;
}

function OrbitAvatar({ src, alt, size = 76 }: OrbitAvatarItem) {
  return (
    <div className="rounded-full border border-[#e2d9cc] bg-white p-[3px] shadow-[0_6px_16px_-6px_rgba(71,49,38,0.35)]" style={{ width: size, height: size }}>
      <div className="h-full w-full overflow-hidden rounded-full bg-sand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt ?? ""} {...workImageSize(src)} loading="lazy" decoding="async" draggable={false} className="h-full w-full select-none object-cover object-top" />
      </div>
    </div>
  );
}

function OrbitPill({ icon, label }: OrbitPillItem) {
  return (
    <div className="flex min-h-[32px] items-center gap-2 whitespace-nowrap rounded-full border border-[#e2d9cc] bg-white px-3 py-1.5 text-[14px] font-semibold text-espresso shadow-[0_2px_6px_rgba(71,49,38,0.08)]">
      <span className="flex shrink-0 items-center text-clay [&>svg]:h-4 [&>svg]:w-4">{icon}</span>
      <span className="leading-none">{label}</span>
    </div>
  );
}

function OrbitStatus({ label }: OrbitStatusItem) {
  return (
    <div className="flex h-[32px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#a9cdb0] bg-[#dcefe0] px-3 text-[14px] font-semibold text-growth">
      <CircleCheck size={15} strokeWidth={2.2} className="fill-growth text-[#dcefe0]" />
      {label}
    </div>
  );
}

function OrbitCheck() {
  return (
    <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[#a9cdb0] bg-[#dcefe0]">
      <CircleCheck size={18} strokeWidth={2.4} className="fill-growth text-[#dcefe0]" />
    </div>
  );
}

function renderItem(item: OrbitItem) {
  switch (item.kind) {
    case "avatar":
      return <OrbitAvatar {...item} />;
    case "pill":
      return <OrbitPill {...item} />;
    case "status":
      return <OrbitStatus {...item} />;
    case "check":
      return <OrbitCheck />;
  }
}

function splitValue(value: string) {
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!m) return null;
  const raw = m[2].replace(/,/g, "");
  const decimals = (raw.split(".")[1] ?? "").length;
  return { prefix: m[1], target: parseFloat(raw), decimals, suffix: m[3] };
}

function CountUp({ value, delay, start }: { value: string; delay: number; start: boolean }) {
  const parts = splitValue(value);
  const reduced = useReducedMotion();
  // Start at the real value so the server HTML shows it; the browser resets
  // to 0 only when the count-up actually runs.
  const [n, setN] = useState(parts?.target ?? 0);
  useEffect(() => {
    if (!parts || !start || reduced) return;
    setN(0);
    const controls = animate(0, parts.target, { delay, duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, delay, start, reduced]);
  if (!parts) return <>{value}</>;
  return (
    <>
      {parts.prefix}
      {n.toLocaleString("en-AU", { minimumFractionDigits: parts.decimals, maximumFractionDigits: parts.decimals })}
      {parts.suffix}
    </>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function CommunityOrbit({
  items,
  stats,
  headline,
  tags = [],
  minScale = 0.46,
  className,
}: {
  items: OrbitItem[];
  stats: OrbitStat[];
  headline: ReactNode;
  tags?: OrbitTag[];
  minScale?: number;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const state = inView ? "show" : "hidden";

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => setScale(Math.min(1, Math.max(minScale, frame.clientWidth / STAGE_W)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    return () => ro.disconnect();
  }, [minScale]);

  return (
    <section ref={sectionRef} className={`w-full px-4 pb-20 pt-24 text-ink ${className ?? ""}`}>
      <div ref={frameRef} className="relative mx-auto w-full max-w-[1200px] overflow-hidden" style={{ height: STAGE_H * scale }}>
        <div
          className="absolute left-1/2 top-0"
          style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
        >
          <svg
            className="pointer-events-none absolute inset-0"
            width={STAGE_W}
            height={STAGE_H}
            viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
            fill="none"
            aria-hidden="true"
            style={{ maskImage: "linear-gradient(to bottom, #000 62%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 100%)" }}
          >
            <motion.path d={arcPath(RADIUS.outer)} stroke="#e2d9cc" strokeWidth={2} initial={{ pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 1.4, ease: "easeOut" }} />
            <motion.path d={arcPath(RADIUS.inner)} stroke="#d4c6b3" strokeWidth={3} initial={{ pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }} />
          </svg>

          {items.map((item, i) => (
            <motion.div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={positionOnRing(item.ring, item.angle)}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4 + (i % 4) * 0.6, repeat: Infinity, ease: "easeInOut", delay: (i * 0.4) % 2 }}
                whileHover={{ scale: 1.06 }}
              >
                {renderItem(item)}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-2 grid max-w-4xl gap-8 sm:mt-6 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="flex flex-col items-center text-center"
            variants={reveal}
            initial="hidden"
            animate={state}
            transition={{ duration: 0.6, delay: 0.9 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-display text-5xl leading-none text-growth tabular-nums sm:text-6xl">
              {s.prefix && <span className="font-sans text-sm font-semibold tracking-[0.12em] text-muted-foreground">{s.prefix} </span>}
              <CountUp value={s.value} delay={0.9 + i * 0.12} start={inView} />
            </span>
            <span className="mt-3 max-w-[15rem] text-[15px] leading-snug text-muted-foreground">{s.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.h2
        className="font-display mx-auto mt-14 max-w-[760px] text-balance text-center text-4xl uppercase leading-[0.95] sm:text-5xl"
        variants={reveal}
        initial="hidden"
        animate={state}
        transition={{ duration: 0.7, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {headline}
      </motion.h2>

      {tags.length > 0 && (
        <div className="mx-auto mt-9 flex max-w-[760px] flex-wrap justify-center gap-3">
          {tags.map((t, i) => (
            <motion.div
              key={t.label}
              variants={reveal}
              initial="hidden"
              animate={state}
              transition={{ duration: 0.5, delay: 1.6 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              <Link
                href={t.href}
                className="group flex h-11 items-center gap-2.5 rounded-full border border-[#e2d9cc] bg-white pl-1.5 pr-5 text-[15px] font-semibold text-ink transition-all duration-200 hover:border-clay hover:shadow-[0_6px_16px_-6px_rgba(71,49,38,0.3)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-espresso transition-colors group-hover:bg-espresso group-hover:text-bone [&>svg]:h-4 [&>svg]:w-4">
                  {t.icon}
                </span>
                {t.label}
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
