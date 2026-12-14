// Google reviews for Store & Scale. One data file for the top strip and the
// reviews sections.
//
// RULES (do not break these):
// - Only real Google reviews, copied word for word. Never reword.
// - `short` (used in the one-line strip) may only cut whole sentences from
//   `text`. It is checked below; a short version that is not made of whole
//   sentences from the full review fails the build.
// - Never include a review that mentions IAS, Intelligent AI System or the old
//   domain. They are filtered out below as a second line of defence.
// - Never invent a review or a name. First names only.
// - No star rating structured data for our own business.

export type Review = {
  /** Reviewer's first name, as shown on Google. */
  name: string;
  /** Full review text, word for word from Google. */
  text: string;
  /** Optional shorter version for the strip: whole sentences from `text` only. */
  short?: string;
};

/** Paste real reviews here. Leave empty until they are supplied. */
const RAW_REVIEWS: Review[] = [];

export const REVIEW_SUMMARY = { rating: "5.0", count: 14 } as const;

const BANNED = /\bIAS\b|Intelligent\s*AI\s*System|intelligentaisystem/i;

function sentences(s: string) {
  return (s.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? []).map((x) => x.trim()).filter(Boolean);
}

function checkShort(r: Review) {
  if (!r.short) return;
  const full = new Set(sentences(r.text));
  const bad = sentences(r.short).filter((s) => !full.has(s));
  if (bad.length) {
    throw new Error(`Review from ${r.name}: "short" must only use whole sentences from the full review. Not found: ${bad.join(" | ")}`);
  }
}

export const REVIEWS: Review[] = RAW_REVIEWS.filter((r) => {
  checkShort(r);
  return !BANNED.test(`${r.text} ${r.short ?? ""}`);
});
