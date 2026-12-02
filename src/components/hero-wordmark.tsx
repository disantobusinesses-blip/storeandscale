"use client";

// Hero headline intro. Each line of "BUILD THE STORE. SCALE THE BRAND." builds
// itself out of blocks (BlockWordmark, snapcn), then resolves to the real
// letters and holds on the final frame. The real <h1> stays in the page for
// SEO and screen readers; this is decorative and aria-hidden.

import { useEffect, useState } from "react";
import { Player } from "@remotion/player";
import { AbsoluteFill, Sequence } from "remotion";
import BlockWordmark from "@/components/ui/block-wordmark";

const ESPRESSO = "#473126";
const CLAY = "#9e684c";
// Deck and flash colours: Clay, Sand, a deep Espresso and a light clay, so the
// shuffle stays inside the brand palette.
const DECK = ["#9e684c", "#e8dccb", "#2e1f18", "#c49a80", "#6b4a3a"];
const FPS = 30;

type Line = { text: string; accent?: string; delay: number };

type Layout = {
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

function charColorsFor(line: Line) {
  return Array.from(line.text).map((_, i) => (line.accent && i < line.accent.length ? CLAY : undefined));
}

function HeroLines({ layout }: { layout: Layout }) {
  const n = layout.lines.length;
  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {layout.lines.map((line, i) => (
        <Sequence key={line.text + i} from={line.delay}>
          <AbsoluteFill style={{ transform: `translateY(${(i - (n - 1) / 2) * layout.step}px)`, overflow: "visible" }}>
            <BlockWordmark
              text={line.text}
              fontFamily="var(--font-archivo)"
              fontWeight={800}
              fontSize={layout.fontSize}
              className="font-display"
              color={ESPRESSO}
              charColors={charColorsFor(line)}
              colors={DECK}
              background="transparent"
              maxWidth={0.98}
              cornerRadius={0.16}
              spinDuration={30}
              holdDuration={14}
              flashStagger={3}
              speed={1.1}
            />
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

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
        {layout && (
          <Player
            component={HeroLines}
            inputProps={{ layout }}
            durationInFrames={layout.duration}
            fps={FPS}
            compositionWidth={layout.width}
            compositionHeight={layout.height}
            style={{ width: "100%", height: "100%", background: "transparent" }}
            autoPlay={!still}
            initialFrame={still ? layout.duration - 1 : 0}
            loop={false}
            controls={false}
            clickToPlay={false}
            doubleClickToFullscreen={false}
            spaceKeyToPlayOrPause={false}
            moveToBeginningWhenEnded={false}
            acknowledgeRemotionLicense
          />
        )}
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
