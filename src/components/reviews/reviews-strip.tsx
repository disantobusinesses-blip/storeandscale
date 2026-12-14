import { Star } from "lucide-react";
import { TestimonialRotator } from "@/components/ui/gooseui-testimonial-rotator";
import { REVIEWS, REVIEW_SUMMARY } from "@/lib/reviews";
import { BUSINESS } from "@/lib/business";

/** Strip height (two lines on phones, one line from sm); the fixed nav is pushed down by the same amount. */
const STRIP_CSS = ":root { --strip-h: 52px; } @media (min-width: 640px) { :root { --strip-h: 40px; } }";

function Stars({ className }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 ${className ?? ""}`} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className="size-3 fill-current" />
      ))}
    </span>
  );
}

/** Slim rotating Google reviews bar for the very top of the homepage. */
export default function ReviewsStrip() {
  if (REVIEWS.length === 0) return null;

  const summary = (
    <>
      <span className="font-semibold">{REVIEW_SUMMARY.rating}</span>
      <span className="hidden sm:inline">&nbsp;from {REVIEW_SUMMARY.count} Google reviews</span>
      <span className="sm:hidden">&nbsp;({REVIEW_SUMMARY.count})</span>
    </>
  );

  return (
    <>
      {/* Push the fixed nav down by the strip height on pages that show it. */}
      <style href="reviews-strip-offset" precedence="default">{STRIP_CSS}</style>
      <div className="fixed inset-x-0 top-0 z-[71] h-[var(--strip-h)] bg-espresso text-bone">
        <div className="mx-auto flex h-full max-w-6xl items-center px-5 text-[13px]">
          <TestimonialRotator
            variant="strip"
            interval={5000}
            labels={{ region: "Google reviews", show: (a) => `Show review from ${a}` }}
            items={REVIEWS.map((r) => ({
              author: r.name,
              role: "Google review",
              quote: (
                <span className="flex min-w-0 items-center gap-2">
                  <Stars className="text-clay" />
                  <span className="truncate">&ldquo;{r.short ?? r.text}&rdquo;</span>
                </span>
              ),
            }))}
            aside={
              BUSINESS.googleProfileUrl ? (
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener"
                  className="flex shrink-0 items-center gap-1 whitespace-nowrap border-l border-bone/20 pl-4 underline-offset-4 hover:underline"
                >
                  <Star aria-hidden className="size-3 fill-clay text-clay" />
                  {summary}
                </a>
              ) : (
                <span className="flex shrink-0 items-center gap-1 whitespace-nowrap border-l border-bone/20 pl-4">
                  <Star aria-hidden className="size-3 fill-clay text-clay" />
                  {summary}
                </span>
              )
            }
          />
        </div>
      </div>
    </>
  );
}
