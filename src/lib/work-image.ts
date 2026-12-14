// Intrinsic sizes of the /public/work screenshots, by filename prefix:
// d-*.webp are desktop captures (1200x750), m-*.webp are mobile (600x800).
export function workImageSize(src: string): { width: number; height: number } {
  const file = src.split("/").pop() ?? "";
  return file.startsWith("m-") ? { width: 600, height: 800 } : { width: 1200, height: 750 };
}
