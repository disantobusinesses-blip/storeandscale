"use client";

// The animated part of the hero headline. Kept in its own file because it brings in the
// Remotion player (about 120KB), which only the home page needs.

import { Player } from "@remotion/player";
import { AbsoluteFill, Sequence } from "remotion";
import BlockWordmark from "@/components/ui/block-wordmark";
import type { Layout, Line } from "@/components/hero-wordmark";

const ESPRESSO = "#473126";
const CLAY = "#9e684c";
// Deck and flash colours: Clay, Sand, a deep Espresso and a light clay, so the
// shuffle stays inside the brand palette.
const DECK = ["#9e684c", "#e8dccb", "#2e1f18", "#c49a80", "#6b4a3a"];
const FPS = 30;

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

export default function HeroWordmarkPlayer({ layout, still }: { layout: Layout; still: boolean }) {
  return (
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
  );
}
