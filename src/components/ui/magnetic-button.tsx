// Magnetic Button from Hirael <https://hirael.com/components/animation/magnetic-button>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael
// Sourced via 21st.dev, restyled for Store & Scale.

"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { type HTMLMotionProps, motion, useReducedMotion, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

const MotionSlot = motion.create(Slot);

const SPRING = { stiffness: 200, damping: 15, mass: 0.1 };

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  strength?: number;
  asChild?: boolean;
  variant?: "espresso" | "bone" | "clay" | "outline-bone" | "outline-ink";
}

const variants: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
  espresso: "bg-espresso text-bone hover:bg-[#3a281f]",
  bone: "bg-bone text-espresso hover:bg-white",
  clay: "bg-clay text-bone hover:bg-[#8c5b42]",
  "outline-bone": "border border-bone/40 text-bone hover:bg-bone/10",
  "outline-ink": "border border-ink/20 text-ink hover:bg-ink/5",
};

const MagneticButton = ({
  className,
  strength = 0.35,
  asChild = false,
  variant = "espresso",
  ...props
}: MagneticButtonProps) => {
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = asChild ? MotionSlot : motion.button;

  return (
    <Comp
      data-slot="magnetic-button"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
};

export { MagneticButton };
export default MagneticButton;
