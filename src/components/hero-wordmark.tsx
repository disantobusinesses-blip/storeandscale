"use client";

// Hero headline intro. Each line of "BUILD THE STORE. SCALE THE BRAND." builds
// itself out of blocks (BlockWordmark, snapcn), then resolves to the real
// letters and holds on the final frame. The real <h1> stays in the page for
// SEO and screen readers; this is decorative and aria-hidden.

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const HeroWordmarkPlayer = dynamic(() => import("@/components/hero-wordmark-player"), { ssr: false });

export type Line = { text: string; accent?: string; delay: number };

export type Layout = {
  width: number;
  height: number;
  fontSize: number;
  step: number;
  /** Empty composition px above and below the ink, pulled back with negative margins. */
  padTop: number;
  padBottom: number;
  lines: Line[];
  duration: number;
};

const DESKTOP: Layout = {
  width: 1200,
  height: 420,
  fontSize: 122,
  step: 108,
  padTop: 84,
  padBottom: 66,
  lines: [
    { text: "BUILD THE STORE.", delay: 0 },
    { text: "SCALE THE BRAND.", accent: "SCALE", delay: 16 },
  ],
  duration: 132,
};

const MOBILE: Layout = {
  width: 400,
  height: 420,
  fontSize: 70,
  step: 62,
  padTop: 70,
  padBottom: 50,
  lines: [
    { text: "BUILD THE", delay: 0 },
    { text: "STORE.", delay: 10 },
    { text: "SCALE THE", accent: "SCALE", delay: 20 },
    { text: "BRAND.", delay: 30 },
  ],
  duration: 130,
};

export function HeroWordmark() {
  const [layout, setLayout] = useState<Layout | null>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setLayout(window.matchMedia("(min-width: 640px)").matches ? DESKTOP : MOBILE);
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Reserve the exact space before hydration so nothing below jumps.
  return (
    <div aria-hidden className="pointer-events-none relative w-full max-w-5xl select-none">
      <div className="hero-wm-box mx-auto">
        {layout && <HeroWordmarkPlayer layout={layout} still={still} />}
      </div>
      <style>{`
        .hero-wm-box { aspect-ratio: ${MOBILE.width} / ${MOBILE.height}; margin-top: ${(-MOBILE.padTop / MOBILE.width) * 100}%; margin-bottom: ${(-MOBILE.padBottom / MOBILE.width) * 100}%; }
        @media (min-width: 640px) {
          .hero-wm-box { aspect-ratio: ${DESKTOP.width} / ${DESKTOP.height}; margin-top: ${(-DESKTOP.padTop / DESKTOP.width) * 100}%; margin-bottom: ${(-DESKTOP.padBottom / DESKTOP.width) * 100}%; }
        }
      `}</style>
    </div>
  );
}
