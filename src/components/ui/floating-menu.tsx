// Liquid Morph Floating Menu by aayush-duhan, sourced via 21st.dev.
// Restyled for Store & Scale (Clay pill, Espresso panel, Archivo labels) and wired to links.
"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const ease = [0.22, 1, 0.36, 1] as const;

export interface MenuItem {
  label: string;
  href: string;
}

function MenuButton({
  label,
  href,
  isOpen,
  index,
  onNavigate,
}: {
  label: string;
  href: string;
  isOpen: boolean;
  index: number;
  onNavigate: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const animatingRef = useRef(false);
  const pendingLeaveRef = useRef(false);
  const chars = label.split("");
  const lockDuration = 30 * chars.length + 300;

  const handleEnter = useCallback(() => {
    pendingLeaveRef.current = false;
    if (hovered) return;
    setHovered(true);
    animatingRef.current = true;
    setTimeout(() => {
      animatingRef.current = false;
      if (pendingLeaveRef.current) {
        pendingLeaveRef.current = false;
        setHovered(false);
      }
    }, lockDuration);
  }, [hovered, lockDuration]);

  const handleLeave = useCallback(() => {
    if (animatingRef.current) pendingLeaveRef.current = true;
    else setHovered(false);
  }, []);

  return (
    <motion.a
      href={href}
      onClick={onNavigate}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      tabIndex={isOpen ? 0 : -1}
      aria-label={label}
      className="font-display block overflow-hidden text-[26px] uppercase leading-none text-bone outline-none focus-visible:text-clay"
      style={{ height: "1em" }}
      animate={{ opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.4, delay: isOpen ? 0.4 + 0.07 * index : 0, ease }}
    >
      <span className="flex justify-center" aria-hidden="true">
        {chars.map((char, i) => (
          <span key={i} className="inline-block overflow-hidden" style={{ height: "1em" }}>
            <span
              className="flex flex-col"
              style={{
                transitionProperty: "transform",
                transitionDuration: hovered ? "800ms" : "0ms",
                transitionDelay: hovered ? `${30 * i}ms` : "0ms",
                transform: hovered ? "translateY(-50%)" : "translateY(0%)",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <span className="block" style={{ height: "1em", lineHeight: "1em" }}>
                {char === " " ? " " : char}
              </span>
              <span className="block text-clay" style={{ height: "1em", lineHeight: "1em" }}>
                {char === " " ? " " : char}
              </span>
            </span>
          </span>
        ))}
      </span>
    </motion.a>
  );
}

export default function FloatingMenu({ items }: { items: MenuItem[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const openHeight = 96 + items.length * 50;
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  if (pathname === "/quote") return null;

  return (
    <motion.nav
      ref={containerRef}
      aria-label="Main menu"
      className="fixed bottom-6 left-1/2 z-[100] md:bottom-8"
      style={{ x: "-50%" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
    >
      <motion.div
        className="relative flex flex-col overflow-hidden shadow-[0_18px_40px_-16px_rgba(17,17,17,0.55)]"
        style={{ cursor: isOpen ? "default" : "pointer" }}
        animate={{ width: isOpen ? 280 : 150, height: isOpen ? openHeight : 50, borderRadius: isOpen ? 32 : 72 }}
        whileHover={isOpen ? undefined : { scale: 1.05 }}
        transition={{ duration: 0.8, ease, height: { duration: isOpen ? 0.8 : 0.15 }, scale: { duration: 0.25, ease } }}
      >
        <div className="absolute inset-0 border border-[#8a573e] bg-clay" style={{ borderRadius: "inherit" }} />

        <motion.div
          className="absolute left-1/2 bg-espresso"
          style={{ width: "200%", height: "200%", borderRadius: "50%", x: "-50%" }}
          animate={{ bottom: isOpen ? "-20%" : "-200%" }}
          transition={{ duration: 0.8, ease, delay: isOpen ? 0.1 : 0 }}
        />

        <div
          id="floating-menu-items"
          className="relative z-10 flex flex-col items-center justify-center gap-6"
          style={{ pointerEvents: isOpen ? "auto" : "none", opacity: isOpen ? 1 : 0, flex: isOpen ? 1 : 0, overflow: "hidden" }}
        >
          {items.map((item, idx) => (
            <MenuButton
              key={item.label}
              label={item.label}
              href={item.href}
              isOpen={isOpen}
              index={idx}
              onNavigate={() => setIsOpen(false)}
            />
          ))}
        </div>

        <motion.button
          type="button"
          aria-expanded={isOpen}
          aria-controls="floating-menu-items"
          className="relative z-10 flex w-full shrink-0 items-center justify-between outline-none focus-visible:ring-2 focus-visible:ring-bone"
          onClick={() => setIsOpen(!isOpen)}
          animate={{ paddingLeft: isOpen ? 24 : 22, paddingRight: isOpen ? 24 : 22, paddingBottom: isOpen ? 24 : 0, height: 50 }}
          transition={{ duration: 0.8, ease }}
          style={{ borderRadius: "inherit" }}
        >
          <span className="text-[17px] font-semibold leading-none text-bone">{isOpen ? "Close" : "Menu"}</span>
          <span className="relative flex h-[24px] w-[24px] items-center justify-center" aria-hidden="true">
            <motion.span
              className="absolute block h-[2px] w-[18px] rounded-full bg-bone"
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 0 : -3 }}
              transition={{ duration: 0.4, ease }}
            />
            <motion.span
              className="absolute block h-[2px] w-[18px] rounded-full bg-bone"
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? 0 : 3 }}
              transition={{ duration: 0.4, ease }}
            />
          </span>
        </motion.button>
      </motion.div>
    </motion.nav>
  );
}
