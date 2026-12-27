// Immersive Full Screen Nav. Built using Hyperiux Vault (https://vault.hyperiux.com), sourced via 21st.dev.
// Adapted for Store & Scale: brand pill header, Espresso panel, links close the panel, no social icons.
"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";

/* Focus trap: keeps keyboard focus inside the panel while open */
const FOCUSABLE_SELECTOR = ["a[href]", "button:not([disabled])", "input:not([disabled])", '[tabindex]:not([tabindex="-1"])'].join(",");

const isVisible = (el?: HTMLElement | null) => {
  if (!el || el.hidden) return false;
  const s = window.getComputedStyle(el);
  if (s.visibility === "hidden" || s.visibility === "collapse") return false;
  return el.getClientRects().length > 0;
};
const getFocusable = (c?: HTMLElement | null) =>
  c ? (Array.from(c.querySelectorAll(FOCUSABLE_SELECTOR)) as HTMLElement[]).filter(isVisible) : [];

function useFocusTrap({
  active,
  containerRef,
  initialFocusRef,
  onEscape,
}: {
  active: boolean;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  onEscape?: () => void;
}) {
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = requestAnimationFrame(() => (initialFocusRef?.current ?? getFocusable(container)[0])?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onEscapeRef.current?.();
        return;
      }
      if (event.key !== "Tab") return;
      const f = getFocusable(container);
      if (!f.length) return event.preventDefault();
      const first = f[0];
      const last = f[f.length - 1];
      const a = document.activeElement;
      if (event.shiftKey && (a === first || !container.contains(a))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (a === last || !container.contains(a))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
    };
  }, [active, containerRef, initialFocusRef]);
}

const CLIPS = {
  closedInitial: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
  open: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  closedFinal: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
};

function FullscreenNav({
  overlayBg,
  openDuration = 1.1,
  closeDuration = 1.1,
  ease = "power4.inOut",
  children,
  inlineLinks,
}: {
  inlineLinks: NavLink[];
  overlayBg: string;
  openDuration?: number;
  closeDuration?: number;
  ease?: string;
  children: (isOpen: boolean, close: () => void) => ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const overlayRef = useRef<HTMLElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(null);
  const animating = useRef(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;

  const open = () => {
    setIsOpen(true);
    tlRef.current?.kill();
    gsap.set(overlayRef.current, { clipPath: CLIPS.closedInitial, autoAlpha: 1 });
    gsap.set(wrapRef.current, { opacity: 1, scale: 1 });
    if (reduced()) {
      gsap.set(overlayRef.current, { clipPath: CLIPS.open, autoAlpha: 0 });
      tlRef.current = gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.2 });
      return;
    }
    tlRef.current = gsap.timeline({
      onStart: () => (animating.current = true),
      onComplete: () => (animating.current = false),
    }).to(overlayRef.current, { clipPath: CLIPS.open, duration: openDuration, delay: 0.1, ease });
  };

  const close = () => {
    if (!isOpen) return;
    setIsOpen(false);
    tlRef.current?.kill();
    if (reduced()) {
      tlRef.current = gsap.to(overlayRef.current, {
        autoAlpha: 0,
        duration: 0.2,
        onComplete: () => void gsap.set(overlayRef.current, { clipPath: CLIPS.closedFinal }),
      });
      return;
    }
    tlRef.current = gsap
      .timeline({ onStart: () => (animating.current = true), onComplete: () => (animating.current = false) })
      .to(wrapRef.current, { scale: 0.92, opacity: 0.5, duration: 0.7, ease: "power2.in" })
      .to(overlayRef.current, { clipPath: CLIPS.closedFinal, duration: closeDuration, ease }, "<");
  };

  const toggle = () => {
    if (animating.current) return;
    if (isOpen) close();
    else open();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useFocusTrap({ active: isOpen, containerRef: rootRef, initialFocusRef: toggleRef, onEscape: close });

  return (
    <div ref={rootRef}>
      <header
        className={`fixed inset-x-0 top-[var(--strip-h,0px)] z-[70] border-b transition-[background-color,border-color,box-shadow] duration-500 ${
          isOpen
            ? "border-transparent bg-transparent"
            : scrolled
              ? "border-ink/10 bg-bone/80 shadow-[0_10px_30px_-20px_rgba(17,17,17,0.35)] backdrop-blur-xl backdrop-saturate-150"
              : "border-ink/5 bg-bone"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:h-[72px]">
          <Link
            href="/"
            onClick={close}
            className={`font-display shrink-0 rounded-md text-[19px] uppercase tracking-tight transition-colors duration-500 ${isOpen ? "text-bone" : "text-ink"}`}
            aria-label="Store & Scale home"
          >
            Store <span className="text-clay">&amp;</span> Scale
          </Link>

          <nav aria-label="Primary" className={`hidden items-center gap-1 lg:flex ${isOpen ? "lg:invisible" : ""}`}>
            {inlineLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors ${
                    active ? "bg-sand text-espresso" : "text-ink/70 hover:bg-sand/60 hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <MagneticButton asChild variant="espresso" className={`min-h-10 px-4 py-2 text-[13px] max-[359px]:hidden sm:px-5 sm:text-sm ${isOpen ? "hidden" : "inline-flex"}`}>
              <Link href="/quote">Get my quote</Link>
            </MagneticButton>
            <button
              ref={toggleRef}
              type="button"
              onClick={toggle}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="site-menu"
              className={`flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-md lg:hidden ${
                isOpen ? "hover:bg-bone/10 lg:flex" : "hover:bg-sand/60"
              }`}
            >
              <span className={`block h-0.5 w-6 transition-all duration-700 ease-in-out ${isOpen ? "translate-y-2 rotate-45 bg-bone" : "bg-ink"}`} />
              <span className={`block h-0.5 w-6 transition-all duration-500 ${isOpen ? "scale-x-0 bg-bone opacity-0" : "bg-ink"}`} />
              <span className={`block h-0.5 w-6 transition-all duration-700 ease-in-out ${isOpen ? "-translate-y-2 -rotate-45 bg-bone" : "bg-ink"}`} />
            </button>
          </div>
        </div>
      </header>

      <nav
        id="site-menu"
        ref={overlayRef}
        aria-label="Main menu"
        aria-hidden={!isOpen}
        style={{ clipPath: CLIPS.closedInitial, backgroundColor: overlayBg }}
        className={`fixed inset-0 z-[60] overflow-y-auto ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div ref={wrapRef} className="min-h-screen w-full">
          {children(isOpen, close)}
        </div>
      </nav>
    </div>
  );
}

/* Character-split hover reveal on each big link */
function NavLinkHover({ label, href, onClick, tabbable }: { label: string; href: string; onClick: () => void; tabbable: boolean }) {
  return (
    <Link href={href} onClick={onClick} tabIndex={tabbable ? 0 : -1} className="group/link inline-block focus-visible:text-clay">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="relative inline-block overflow-hidden align-middle leading-[1.08]">
        {[...label].map((char, i) => (
          <span
            key={i}
            className="relative inline-block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] group-hover/link:-translate-y-[1.2em] group-focus-visible/link:-translate-y-[1.2em] motion-reduce:transition-none"
            style={{ textShadow: "0 1.2em #9e684c", transitionDelay: `${i * 0.015}s` }}
          >
            {char}
          </span>
        ))}
      </span>
    </Link>
  );
}

export interface NavLink {
  label: string;
  href: string;
}

function NavPanel({
  links,
  images,
  tagline,
  location,
  isOpen,
  close,
  delay,
}: {
  links: NavLink[];
  images: { src: string; alt: string }[];
  tagline: string;
  location: string;
  isOpen: boolean;
  close: () => void;
  delay: number;
}) {
  const linksRef = useRef<(HTMLDivElement | null)[]>([]);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);
  const headRef = useRef<HTMLDivElement | null>(null);
  const footRef = useRef<HTMLDivElement | null>(null);
  // The menu covers the first view while closed, so its pictures are only added once someone opens it.
  // They fade in about a second later, which gives them time to load.
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (isOpen) setOpened(true);
  }, [isOpen]);

  useEffect(() => {
    const all = [...linksRef.current, ...imagesRef.current, headRef.current, footRef.current];
    gsap.killTweensOf(all);
    if (!isOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(all, { y: 0, scale: 1, opacity: 1 });
      return;
    }
    const d = Math.max(delay - 0.2, 0);
    gsap.fromTo(headRef.current, { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", delay: d });
    gsap.fromTo(linksRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", stagger: 0.07, delay: d });
    gsap.fromTo(imagesRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.05, delay: d + 0.1 });
    gsap.fromTo(footRef.current, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out", delay: d + 0.25 });
  }, [isOpen, delay]);

  return (
    <div className="flex min-h-screen w-full flex-col justify-between gap-10 px-6 pb-10 pt-28 text-bone lg:px-24">
      <div ref={headRef} style={{ opacity: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sand">Store &amp; Scale</p>
        <p className="mt-1 text-sm text-sand/70">{tagline}</p>
      </div>

      <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-center">
        <div className="flex flex-col">
          {links.map((link, i) => (
            <div
              key={link.label}
              ref={(el) => {
                linksRef.current[i] = el;
              }}
              className={link.href === "/quote" ? "mt-7" : "font-display text-[9.5vw] uppercase leading-[1.04] sm:text-[7vw] lg:text-[5vw]"}
              style={{ opacity: 0 }}
            >
              {link.href === "/quote" ? (
                // The one action in the menu: a button, not another link in the list.
                <Link
                  href={link.href}
                  onClick={close}
                  tabIndex={isOpen ? 0 : -1}
                  className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-bone px-8 text-lg font-semibold text-espresso transition-colors hover:bg-sand sm:w-auto"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLinkHover label={link.label} href={link.href} onClick={close} tabbable={isOpen} />
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-4 lg:flex-col lg:items-end lg:gap-6">
          {images.map((img, i) => (
            <div
              key={img.src}
              ref={(el) => {
                imagesRef.current[i] = el;
              }}
              style={{ opacity: 0 }}
              className="relative h-[28vw] w-[42vw] overflow-hidden rounded-xl lg:h-[14vw] lg:w-[22vw]"
            >
              {opened && <Image src={img.src} alt={img.alt} width={1200} height={750} loading="eager" sizes="(min-width: 1024px) 22vw, 42vw" className="absolute inset-0 h-full w-full object-cover object-top" />}
            </div>
          ))}
        </div>
      </div>

      <div ref={footRef} style={{ opacity: 0 }} className="flex flex-wrap items-end justify-between gap-4 text-sm text-sand/80">
        <a href="mailto:hello@storeandscale.com" tabIndex={isOpen ? 0 : -1} className="font-semibold text-bone underline decoration-clay underline-offset-4">
          hello@storeandscale.com
        </a>
        <span>{location}</span>
      </div>
    </div>
  );
}

export default function ImmersiveFullscreenNav({
  links,
  images,
  tagline,
  location,
}: {
  links: NavLink[];
  images: { src: string; alt: string }[];
  tagline: string;
  location: string;
}) {
  const openDuration = 1.1;
  return (
    <FullscreenNav overlayBg="#473126" openDuration={openDuration} inlineLinks={links.filter((l) => l.href !== "/quote")}>
      {(isOpen, close) => (
        <NavPanel links={links} images={images} tagline={tagline} location={location} isOpen={isOpen} close={close} delay={openDuration} />
      )}
    </FullscreenNav>
  );
}
