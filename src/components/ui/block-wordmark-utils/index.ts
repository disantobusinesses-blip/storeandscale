// Support module for block-wordmark.tsx (snapcn). The original package was not
// supplied with the component, so this is a small local implementation of the
// four exports it needs, themed to the Store & Scale palette.
"use client";

export interface SnapCnTheme {
  primary: string;
  background: string;
  foreground: string;
  fontFamily?: string;
}

const LIGHT: SnapCnTheme = {
  primary: "#9e684c", // Clay
  background: "#f8f7f4", // Bone
  foreground: "#473126", // Espresso
};

const DARK: SnapCnTheme = {
  primary: "#9e684c",
  background: "#111111",
  foreground: "#f8f7f4",
};

export function useSnapCnTheme(theme?: Partial<SnapCnTheme>, mode?: "light" | "dark"): SnapCnTheme {
  return { ...(mode === "dark" ? DARK : LIGHT), ...theme };
}

/** Mix two colours in OKLCH. Returns a CSS colour string the browser resolves. */
export function mixOklch(a: string, b: string, amount: number): string {
  const pct = Math.round(Math.min(1, Math.max(0, amount)) * 100);
  return `color-mix(in oklch, ${a}, ${b} ${pct}%)`;
}

/**
 * Turns a CSS variable such as `var(--font-archivo)` into the real family list,
 * because a canvas context cannot read CSS variables.
 */
export function resolveFont(family?: string): string | undefined {
  if (!family) return undefined;
  const m = family.match(/^var\((--[^),\s]+)/);
  if (!m) return family;
  if (typeof document === "undefined") return undefined;
  const value = getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim();
  return value || undefined;
}
