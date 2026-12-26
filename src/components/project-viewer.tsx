"use client";

// Card-to-detail behaviour adapted from "Expandable Dialog" by @erictsai83, sourced via 21st.dev.
// Rebuilt on the native <dialog> so focus, Escape and stacking are handled by the browser.

import * as React from "react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Monitor, Smartphone, X } from "lucide-react";
import type { Project } from "@/lib/work";

type View = "d" | "m";

const tallSrc = (slug: string, view: View) => `/work/full-${view}-${slug}.webp`;
const isPhone = () => window.matchMedia("(max-width: 639px)").matches;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Start loading the long capture as soon as someone shows interest in a card. */
export function preloadProject(slug: string) {
  new window.Image().src = tallSrc(slug, isPhone() ? "m" : "d");
}

/** A plain click opens the viewer. Ctrl, Cmd, Shift and middle clicks keep working as normal links. */
export function isPlainClick(e: React.MouseEvent) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

export type ViewerState = { slug: string; from?: DOMRect } | null;

export default function ProjectViewer({ projects, state, onChange }: { projects: Project[]; state: ViewerState; onChange: (next: ViewerState) => void }) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const closing = React.useRef(false);
  const titleId = React.useId();
  const [view, setView] = React.useState<View>("d");
  const [scrolled, setScrolled] = React.useState(false);

  const index = state ? projects.findIndex((p) => p.slug === state.slug) : -1;
  const project = index >= 0 ? projects[index] : null;
  const isOpen = project !== null;
  const from = state?.from;

  // Open: lock the page behind, then grow the panel out of the card that was pressed.
  React.useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog || dialog.open) return;
    setView(isPhone() ? "m" : "d");
    closing.current = false;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    dialog.showModal();
    root.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;

    const panel = panelRef.current;
    if (panel && !calm()) {
      const to = panel.getBoundingClientRect();
      const start =
        from && from.width
          ? `translate(${from.left + from.width / 2 - (to.left + to.width / 2)}px, ${from.top + from.height / 2 - (to.top + to.height / 2)}px) scale(${from.width / to.width}, ${from.height / to.height})`
          : "scale(0.96)";
      panel.animate([{ transform: start, opacity: 0.2 }, { opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }], { duration: 420, easing: EASE });
    }
    return () => {
      root.style.overflow = "";
      document.body.style.paddingRight = "";
    };
    // `from` only matters at the moment of opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
    setScrolled(false);
  }, [state?.slug, view]);

  const close = React.useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing.current) return;
    closing.current = true;
    if (calm()) return dialog.close();
    const fade = dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-out", fill: "forwards" });
    fade.onfinish = () => {
      dialog.close();
      fade.cancel();
    };
  }, []);

  const go = React.useCallback(
    (step: number) => {
      if (index < 0) return;
      onChange({ slug: projects[(index + step + projects.length) % projects.length].slug });
    },
    [index, onChange, projects],
  );

  // Native listeners: presses in here must not reach the document, where an open folder would treat them as "outside".
  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onDown = (e: PointerEvent) => e.stopPropagation();
    const onKey = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [go]);

  const next = project ? projects[(index + 1) % projects.length] : null;
  const round = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => onChange(null)}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-center justify-center bg-transparent p-2 backdrop:bg-ink/75 open:flex sm:p-6"
    >
      {project ? (
        <div ref={panelRef} className="flex h-full w-full max-w-[1120px] flex-col overflow-hidden rounded-[20px] bg-bone text-ink sm:rounded-[24px]">
          <div className="flex items-center gap-3 border-b border-[#e2d9cc] py-3 pl-4 pr-2 sm:pl-6 sm:pr-3">
            <div className="min-w-0 flex-1" aria-live="polite">
              <h2 id={titleId} className="truncate text-base font-bold sm:text-lg">
                {project.name}
              </h2>
              <p className="line-clamp-2 text-sm leading-snug text-[#5c5249]">{project.line}</p>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-espresso px-4 text-sm font-semibold text-bone transition-colors hover:bg-ink sm:px-5"
            >
              <span>
                Visit<span className="sr-only sm:not-sr-only"> site</span>
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button type="button" onClick={close} className={round} aria-label="Close preview">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <div
              ref={scrollRef}
              tabIndex={0}
              role="region"
              aria-label={`${project.name} design, scrollable`}
              onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)}
              className="h-full overflow-y-auto overscroll-contain bg-sand outline-offset-[-3px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed for this view */}
              <img
                key={`${project.slug}-${view}`}
                src={tallSrc(project.slug, view)}
                alt={`${project.name} website, ${view === "d" ? "desktop" : "phone"} design from the top of the homepage down`}
                width={view === "d" ? 1200 : 640}
                height={project.tall[view]}
                decoding="async"
                className={view === "d" ? "block h-auto w-full" : "mx-auto block h-auto w-full sm:max-w-[420px]"}
              />
              <div className="flex flex-col items-center gap-3 bg-bone px-5 py-12 text-center">
                <p className="text-lg font-bold">See the rest on the live site.</p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-1.5 rounded-full bg-espresso px-6 font-semibold text-bone transition-colors hover:bg-ink"
                  >
                    Visit {project.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  {next && next !== project ? (
                    <button type="button" onClick={() => go(1)} className="inline-flex h-12 items-center rounded-full border border-espresso/30 px-6 font-semibold text-espresso transition-colors hover:bg-sand">
                      Next: {next.name}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
            <p
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bone transition-opacity duration-200 ${scrolled ? "opacity-0" : "opacity-100"}`}
            >
              Scroll to see more
              <ArrowDown className="h-4 w-4" />
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[#e2d9cc] px-2 py-2 sm:px-3">
            <button type="button" onClick={() => go(-1)} className={round} aria-label="Previous project">
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div role="group" aria-label="Preview size" className="flex rounded-full bg-sand p-1">
              {(
                [
                  ["d", "Desktop", Monitor],
                  ["m", "Phone", Smartphone],
                ] as const
              ).map(([v, label, Icon]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${view === v ? "bg-espresso text-bone" : "text-espresso hover:bg-bone/60"}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(1)} className={round} aria-label="Next project">
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
