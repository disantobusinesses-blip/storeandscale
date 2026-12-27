// "Endless" 3D image corridor (21st.dev), supplied by Stef.
// Adapted for Store & Scale: client site screenshots, Espresso palette,
// hero copy and CTAs layered on top.
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { workImageSize } from "@/lib/work-image";

const TOTAL_FALLBACK = 12;
const Z_FAR = -2400;
const Z_NEAR = 780;
const RANGE = Z_NEAR - Z_FAR;
const DURATION = 18;
const FADE_IN = 0.06;
const FADE_OUT = 0.04;

const css = `
.endless-root, .endless-root *, .endless-root *::before, .endless-root *::after { box-sizing: border-box; }
.endless-root { position: relative; width: 100%; height: 100svh; min-height: 640px; overflow: hidden; background-color: #f8f7f4; color: #111111; user-select: none; }
.endless-root .endless-scene { position: absolute; inset: 0; perspective: 1100px; perspective-origin: 50% 50%; transform-style: preserve-3d; pointer-events: none; }
.endless-root .endless-world { position: absolute; inset: 0; transform: translate3d(0,0,0); transform-style: preserve-3d; }
.endless-root .endless-plane { position: absolute; top: 50%; left: 50%; background-color: #e8dccb; transform-style: preserve-3d; transform-origin: 50% 50%; backface-visibility: hidden; will-change: transform; border-radius: 14px; overflow: hidden; box-shadow: 0 30px 60px -20px rgba(71,49,38,0.35); }
.endless-root .endless-plane img { display: block; width: 100%; height: 100%; object-fit: cover; pointer-events: none; transform: translateZ(0); }
.endless-root .endless-vignette { position: absolute; inset: 0; z-index: 40; pointer-events: none; background: radial-gradient(ellipse 62% 56% at 50% 50%, rgba(248,247,244,0.88) 0%, rgba(248,247,244,0.66) 55%, rgba(248,247,244,0) 100%); }
.endless-root .endless-content { position: absolute; inset: 0; z-index: 50; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 1.25rem; }
@media (max-width: 767px) { .endless-root .endless-vignette { background: radial-gradient(ellipse 90% 45% at 50% 50%, rgba(248,247,244,0.9) 0%, rgba(248,247,244,0.72) 60%, rgba(248,247,244,0.15) 100%); } }
@supports (-webkit-touch-callout: none) { .endless-root { overflow: visible; clip-path: inset(0); } }
`;

function opacityForProgress(progress: number) {
  if (progress < FADE_IN) return Math.max(0, progress / FADE_IN);
  if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT);
  return 1;
}

function getLayout() {
  const width = window.innerWidth;
  const planeW = width < 768 ? Math.min(width * 0.3, 200) : Math.min(width * 0.24, 400);
  return { planeW, planeH: planeW * (4 / 3), offsetX: width < 768 ? width * 0.36 : width * 0.33, angle: 24 };
}

export default function Endless({ images, children }: { images: string[]; children?: ReactNode }) {
  const worldRef = useRef<HTMLDivElement>(null);
  const total = images.length || TOTAL_FALLBACK;

  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;

    const planes = Array.from(world.querySelectorAll<HTMLElement>(".endless-plane"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tweens: gsap.core.Tween[] = [];

    gsap.ticker.lagSmoothing(0);
    gsap.set(world, { force3D: true });

    const applyLayout = () => {
      const { planeW, planeH, offsetX, angle } = getLayout();
      planes.forEach((plane, index) => {
        const isLeft = index % 2 === 0;
        plane.style.width = `${planeW}px`;
        plane.style.height = `${planeH}px`;
        gsap.set(plane, {
          xPercent: -50,
          yPercent: -50,
          x: isLeft ? -offsetX : offsetX,
          y: 0,
          rotationY: isLeft ? angle : -angle,
          force3D: true,
        });
      });
    };

    applyLayout();

    planes.forEach((plane, index) => {
      const img = plane.querySelector("img") as HTMLImageElement;
      const startProgress = index / total;

      gsap.set(plane, { z: Z_FAR + startProgress * RANGE });
      img.style.opacity = String(opacityForProgress(startProgress));
      plane.style.zIndex = String(Math.round(startProgress * 1000));

      if (reduceMotion) return;

      const tween = gsap.fromTo(
        plane,
        { z: Z_FAR },
        {
          z: Z_NEAR,
          duration: DURATION,
          ease: "none",
          repeat: -1,
          immediateRender: false,
          onUpdate() {
            const progress = this.progress();
            img.style.opacity = String(opacityForProgress(progress));
            plane.style.zIndex = String(Math.round(progress * 1000));
          },
        },
      );

      tween.progress(startProgress);
      tweens.push(tween);
    });

    window.addEventListener("resize", applyLayout);
    return () => {
      window.removeEventListener("resize", applyLayout);
      tweens.forEach((tween) => tween.kill());
      gsap.killTweensOf(planes);
    };
  }, [total]);

  return (
    <section className="endless-root" aria-label="Store & Scale introduction">
      <style>{css}</style>
      <div className="endless-scene" aria-hidden="true">
        <div className="endless-world" ref={worldRef}>
          {images.map((url, i) => (
            <div className="endless-plane" key={url}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="eager" fetchPriority={i === 0 ? "high" : undefined} src={url} alt="" {...workImageSize(url)} decoding="async" />
            </div>
          ))}
        </div>
      </div>
      <div className="endless-vignette" aria-hidden="true" />
      <div className="endless-content">{children}</div>
    </section>
  );
}
