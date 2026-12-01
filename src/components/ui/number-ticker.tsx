// Number Ticker by danielpetho, sourced via 21st.dev.
// Adapted: decimals + thousands separators, starts when scrolled into view.
"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  from?: number;
  target: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

export default function NumberTicker({
  from = 0,
  target,
  decimals = 0,
  duration = 2.4,
  delay = 0,
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const count = useMotionValue(reduced ? target : from);
  const text = useTransform(count, (v) =>
    v.toLocaleString("en-AU", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
  );

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(count, target, { duration, delay, type: "tween", ease: "easeInOut" });
    return () => controls.stop();
  }, [inView, reduced, count, target, duration, delay]);

  return (
    <motion.span ref={ref} className={cn("tabular-nums", className)}>
      {text}
    </motion.span>
  );
}
