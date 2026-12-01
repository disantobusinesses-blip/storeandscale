// Text Reveal by ddoemonn, sourced via 21st.dev. Colour now inherits from the parent.
"use client";

import { Fragment, useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const EASE = [0.23, 1, 0.32, 1] as const;
const DURATION = 0.6;
const HIDDEN = { opacity: 0, y: 10, filter: "blur(8px)" } as const;
const SHOWN = { opacity: 1, y: 0, filter: "blur(0px)" } as const;

export function TextReveal({
  text,
  by = "word",
  stagger = 0.055,
  maxDuration = 1.6,
  amount = 0.35,
  className = "",
}: {
  text: string;
  by?: "word" | "character";
  stagger?: number;
  maxDuration?: number;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduced = useReducedMotion();

  const { groups, step } = useMemo(() => {
    const words = text.trim().length ? text.trim().split(/\s+/) : [];
    let index = 0;
    const built = words.map((word, w) => ({
      key: `w${w}`,
      units:
        by === "character"
          ? Array.from(word).map((char, c) => ({ key: `w${w}c${c}`, text: char, index: index++ }))
          : [{ key: `w${w}`, text: word, index: index++ }],
    }));
    const total = index;
    const span = Math.max(0, maxDuration - DURATION);
    return { groups: built, step: total > 1 ? Math.min(stagger, span / (total - 1)) : 0 };
  }, [text, by, stagger, maxDuration]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {groups.map((group, g) => (
          <Fragment key={group.key}>
            {g > 0 ? " " : null}
            <span className="inline-block whitespace-nowrap align-baseline">
              {group.units.map((unit) => (
                <motion.span
                  key={unit.key}
                  className="inline-block align-baseline"
                  initial={reduced ? false : HIDDEN}
                  animate={inView ? SHOWN : HIDDEN}
                  transition={reduced ? { duration: 0 } : { duration: DURATION, ease: EASE, delay: inView ? unit.index * step : 0 }}
                >
                  {unit.text}
                </motion.span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}

export default TextReveal;
