import { TestimonialRotator } from "@/components/ui/gooseui-testimonial-rotator";
import { SectionHeading } from "@/components/page-header";
import { REVIEWS, REVIEW_SUMMARY } from "@/lib/reviews";
import { BUSINESS } from "@/lib/business";

/** Fuller Google reviews section: full text, rotating, all reviews in the HTML. */
export default function ReviewsSection({ id = "reviews" }: { id?: string }) {
  if (REVIEWS.length === 0) return null;
  return (
    <section aria-labelledby={id} className="bg-bone px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading id={id} eyebrow="Google reviews" title="What clients say." center />
        <p className="mt-5 text-lg text-muted-foreground">
          {BUSINESS.googleProfileUrl ? (
            <a href={BUSINESS.googleProfileUrl} target="_blank" rel="noopener" className="font-semibold text-espresso underline decoration-clay underline-offset-4">
              {REVIEW_SUMMARY.rating} from {REVIEW_SUMMARY.count} Google reviews
            </a>
          ) : (
            <span className="font-semibold text-espresso">
              {REVIEW_SUMMARY.rating} from {REVIEW_SUMMARY.count} Google reviews
            </span>
          )}
        </p>
        <div className="mt-12">
          <TestimonialRotator
            interval={7000}
            labels={{ region: "Google reviews", show: (a) => `Show review from ${a}` }}
            items={REVIEWS.map((r) => ({
              author: r.name,
              role: "Google review, 5 stars",
              quote: <>&ldquo;{r.text}&rdquo;</>,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
