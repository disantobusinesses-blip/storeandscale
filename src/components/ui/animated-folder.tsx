// Animated Folder with image lightbox, sourced via 21st.dev (supplied by Stef).
// Adapted for Store & Scale: brand colours, tap to open on touch screens, "Visit site" links out.
"use client";

import type React from "react";
import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { workImageSize } from "@/lib/work-image";

export interface FolderProject {
  id: string;
  image: string;
  thumb: string;
  title: string;
  url: string;
}

export function AnimatedFolder({ title, projects, className }: { title: string; projects: FolderProject[]; className?: string }) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const [hiddenCardId, setHiddenCardId] = useState<string | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = projects.slice(0, 3);

  const handleProjectClick = (project: FolderProject, index: number) => {
    const cardEl = cardRefs.current[index];
    if (cardEl) setSourceRect(cardEl.getBoundingClientRect());
    setSelectedIndex(index);
    setHiddenCardId(project.id);
  };

  return (
    <>
      <div
        role="group"
        aria-label={`${title}: ${projects.length} ${projects.length === 1 ? "project" : "projects"}`}
        className={cn(
          "group relative flex cursor-pointer flex-col items-center justify-center rounded-[28px] border border-[#e2d9cc] bg-white p-8 transition-all duration-500 ease-out hover:border-clay/40 hover:shadow-[0_30px_60px_-30px_rgba(71,49,38,0.45)]",
          className,
        )}
        style={{ minHeight: "340px", perspective: "1000px" }}
        tabIndex={0}
        onPointerEnter={(e) => e.pointerType === "mouse" && setIsHovered(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setIsHovered(false)}
        onPointerUp={(e) => e.pointerType !== "mouse" && setIsHovered((h) => !h)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsHovered((h) => !h);
          }
        }}
      >
        <div
          className="absolute inset-0 rounded-[28px] transition-opacity duration-500"
          style={{ background: "radial-gradient(circle at 50% 70%, #9e684c 0%, transparent 70%)", opacity: isHovered ? 0.1 : 0 }}
        />

        <div className="relative mb-4 flex items-center justify-center" style={{ height: "170px", width: "220px" }}>
          <div
            className="absolute h-24 w-32 rounded-lg bg-[#3a281f] shadow-md"
            style={{ transformOrigin: "bottom center", transform: isHovered ? "rotateX(-15deg)" : "rotateX(0deg)", transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)", zIndex: 10 }}
          />
          <div
            className="absolute h-4 w-12 rounded-t-md bg-[#3a281f]"
            style={{
              top: "calc(50% - 48px - 12px)",
              left: "calc(50% - 64px + 16px)",
              transformOrigin: "bottom center",
              transform: isHovered ? "rotateX(-25deg) translateY(-2px)" : "rotateX(0deg)",
              transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              zIndex: 10,
            }}
          />
          <div className="absolute" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 20 }}>
            {shown.map((project, index) => (
              <ProjectCard
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                image={project.thumb}
                title={project.title}
                delay={index * 80}
                isVisible={isHovered}
                index={index}
                count={shown.length}
                onClick={() => handleProjectClick(project, index)}
                isSelected={hiddenCardId === project.id}
              />
            ))}
          </div>
          <div
            className="absolute h-24 w-32 rounded-lg bg-espresso shadow-lg"
            style={{ top: "calc(50% - 48px + 4px)", transformOrigin: "bottom center", transform: isHovered ? "rotateX(25deg) translateY(8px)" : "rotateX(0deg)", transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)", zIndex: 30 }}
          />
          <div
            className="pointer-events-none absolute flex h-24 w-32 items-center justify-center overflow-hidden rounded-lg"
            style={{
              top: "calc(50% - 48px + 4px)",
              background: "linear-gradient(135deg, rgba(232,220,203,0.25) 0%, transparent 55%)",
              transformOrigin: "bottom center",
              transform: isHovered ? "rotateX(25deg) translateY(8px)" : "rotateX(0deg)",
              transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              zIndex: 31,
            }}
          >
            <span className="font-display text-2xl text-clay">S&amp;S</span>
          </div>
        </div>

        <h3 className="mt-4 text-xl font-bold text-ink transition-all duration-300" style={{ transform: isHovered ? "translateY(4px)" : "translateY(0)" }}>
          {title}
        </h3>
        <p className="text-[15px] text-[#5c5249]">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
        <p
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-semibold uppercase tracking-[0.14em] text-clay transition-all duration-300"
          style={{ opacity: isHovered ? 0 : 0.8, transform: isHovered ? "translateY(10px)" : "translateY(0)" }}
        >
          Open folder
        </p>
      </div>

      <ImageLightbox
        projects={shown}
        currentIndex={selectedIndex ?? 0}
        isOpen={selectedIndex !== null}
        onClose={() => {
          setSelectedIndex(null);
          setSourceRect(null);
        }}
        sourceRect={sourceRect}
        onCloseComplete={() => setHiddenCardId(null)}
        onNavigate={(i) => {
          setSelectedIndex(i);
          setHiddenCardId(shown[i]?.id || null);
        }}
      />
    </>
  );
}

function ImageLightbox({
  projects,
  currentIndex,
  isOpen,
  onClose,
  sourceRect,
  onCloseComplete,
  onNavigate,
}: {
  projects: FolderProject[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  sourceRect: DOMRect | null;
  onCloseComplete?: () => void;
  onNavigate: (index: number) => void;
}) {
  const [phase, setPhase] = useState<"initial" | "animating" | "complete">("initial");
  const [isClosing, setIsClosing] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [internalIndex, setInternalIndex] = useState(currentIndex);
  const [isSliding, setIsSliding] = useState(false);

  const total = projects.length;
  const hasNext = internalIndex < total - 1;
  const hasPrev = internalIndex > 0;
  const current = projects[internalIndex];

  useEffect(() => {
    if (isOpen && currentIndex !== internalIndex && !isSliding) {
      setIsSliding(true);
      const timer = setTimeout(() => {
        setInternalIndex(currentIndex);
        setIsSliding(false);
      }, 400);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setInternalIndex(currentIndex);
      setIsSliding(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const next = useCallback(() => {
    if (internalIndex >= total - 1 || isSliding) return;
    onNavigate(internalIndex + 1);
  }, [internalIndex, total, isSliding, onNavigate]);
  const prev = useCallback(() => {
    if (internalIndex <= 0 || isSliding) return;
    onNavigate(internalIndex - 1);
  }, [internalIndex, isSliding, onNavigate]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    onClose();
    setTimeout(() => {
      setIsClosing(false);
      setShouldRender(false);
      setPhase("initial");
      onCloseComplete?.();
    }, 400);
  }, [onClose, onCloseComplete]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    if (isOpen) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose, next, prev]);

  useLayoutEffect(() => {
    if (isOpen && sourceRect) {
      setShouldRender(true);
      setPhase("initial");
      setIsClosing(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase("animating")));
      const timer = setTimeout(() => setPhase("complete"), 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, sourceRect]);

  if (!shouldRender || !current) return null;

  const initialStyles = (): React.CSSProperties => {
    if (!sourceRect) return {};
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const tw = Math.min(768, vw - 64);
    const th = Math.min(vh * 0.85, 600);
    const tx = (vw - tw) / 2;
    const ty = (vh - th) / 2;
    const scale = Math.max(sourceRect.width / tw, sourceRect.height / th);
    return {
      transform: `translate(${sourceRect.left + sourceRect.width / 2 - (tx + tw / 2)}px, ${sourceRect.top + sourceRect.height / 2 - (ty + th / 2)}px) scale(${scale})`,
      opacity: 1,
    };
  };
  const styles = phase === "initial" && !isClosing ? initialStyles() : { transform: "translate(0, 0) scale(1)", opacity: 1 };
  const ready = phase === "complete" && !isClosing;
  const ctrl = "flex items-center justify-center rounded-full border border-[#e2d9cc] bg-white/80 text-espresso backdrop-blur-md transition-all duration-300 ease-out hover:bg-white active:scale-95";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
      onClick={handleClose}
      style={{ opacity: isClosing ? 0 : 1, transition: "opacity 400ms cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      <div
        className="absolute inset-0 bg-espresso/70 backdrop-blur-xl"
        style={{ opacity: phase === "initial" && !isClosing ? 0 : 1, transition: "opacity 400ms cubic-bezier(0.16, 1, 0.3, 1)" }}
      />
      <button
        type="button"
        aria-label="Close"
        onClick={(e) => {
          e.stopPropagation();
          handleClose();
        }}
        className={cn(ctrl, "absolute right-5 top-5 z-50 h-11 w-11")}
        style={{ opacity: ready ? 1 : 0, transition: "opacity 300ms ease-out" }}
      >
        <X className="h-4 w-4" strokeWidth={2.5} />
      </button>
      <button
        type="button"
        aria-label="Previous project"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        disabled={!hasPrev || isSliding}
        className={cn(ctrl, "absolute left-4 z-50 h-12 w-12 disabled:pointer-events-none disabled:opacity-0 md:left-8")}
        style={{ opacity: ready && hasPrev ? 1 : 0, transition: "opacity 300ms ease-out 150ms" }}
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
      </button>
      <button
        type="button"
        aria-label="Next project"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        disabled={!hasNext || isSliding}
        className={cn(ctrl, "absolute right-4 z-50 h-12 w-12 disabled:pointer-events-none disabled:opacity-0 md:right-8")}
        style={{ opacity: ready && hasNext ? 1 : 0, transition: "opacity 300ms ease-out 150ms" }}
      >
        <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
      </button>

      <div
        className="relative z-10 w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
        style={{
          ...styles,
          transform: isClosing ? "translate(0, 0) scale(0.95)" : styles.transform,
          transition: phase === "initial" && !isClosing ? "none" : "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms ease-out",
        }}
      >
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-[#e2d9cc]">
          <div className="relative overflow-hidden">
            <div
              className="flex"
              style={{ transform: `translateX(-${(isSliding ? currentIndex : internalIndex) * 100}%)`, transition: isSliding ? "transform 400ms cubic-bezier(0.32, 0.72, 0, 1)" : "none" }}
            >
              {projects.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.id} src={p.image} alt={`${p.title} website`} {...workImageSize(p.image)} loading="lazy" decoding="async" className="h-auto max-h-[70vh] w-full flex-shrink-0 bg-bone object-contain" style={{ minWidth: "100%" }} />
              ))}
            </div>
          </div>
          <div
            className="border-t border-[#e2d9cc] bg-white px-6 py-5"
            style={{ opacity: ready ? 1 : 0, transform: ready ? "translateY(0)" : "translateY(20px)", transition: "opacity 300ms ease-out 100ms, transform 300ms ease-out 100ms" }}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-ink">{current.title}</h3>
                {total > 1 && (
                  <div className="mt-2 flex items-center gap-1.5">
                    {projects.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-label={`Show ${p.title}`}
                        onClick={() => !isSliding && idx !== internalIndex && onNavigate(idx)}
                        className={cn("h-2 w-2 rounded-full transition-all duration-300", idx === internalIndex ? "scale-110 bg-espresso" : "bg-clay/40 hover:bg-clay/70")}
                      />
                    ))}
                  </div>
                )}
              </div>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-bone transition-colors hover:bg-[#3a281f]"
              >
                Visit site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ProjectCard = forwardRef<
  HTMLButtonElement,
  { image: string; title: string; delay: number; isVisible: boolean; index: number; count: number; onClick: () => void; isSelected: boolean }
>(({ image, title, delay, isVisible, index, count, onClick, isSelected }, ref) => {
  const layouts: Record<number, { r: number[]; t: number[] }> = {
    1: { r: [0], t: [0] },
    2: { r: [-8, 8], t: [-32, 32] },
    3: { r: [-12, 0, 12], t: [-55, 0, 55] },
  };
  const { r, t } = layouts[count] ?? layouts[3];
  return (
    <button
      ref={ref}
      type="button"
      aria-label={`View ${title}`}
      tabIndex={isVisible ? 0 : -1}
      className={cn("absolute h-28 w-20 cursor-pointer overflow-hidden rounded-lg border border-[#e2d9cc] bg-white shadow-xl hover:ring-2 hover:ring-clay/60", isSelected && "opacity-0")}
      style={{
        transform: isVisible ? `translateY(-90px) translateX(${t[index]}px) rotate(${r[index]}deg) scale(1)` : "translateY(0px) translateX(0px) rotate(0deg) scale(0.5)",
        opacity: isSelected ? 0 : isVisible ? 1 : 0,
        transition: `all 600ms cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}ms`,
        zIndex: 10 - index,
        left: "-40px",
        top: "-56px",
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" {...workImageSize(image)} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
      <span className="absolute inset-0 bg-gradient-to-t from-espresso/70 to-transparent" />
      <span className="absolute bottom-1.5 left-1.5 right-1.5 truncate text-left text-[10px] font-semibold text-bone">{title}</span>
    </button>
  );
});
ProjectCard.displayName = "ProjectCard";

export default AnimatedFolder;
