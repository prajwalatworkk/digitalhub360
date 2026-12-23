import { googleRating, reviews } from "@/content/reviews/reviews";
import { LeadButton } from "@/components/ui/cta";
import { SnapRow } from "@/components/ui/snap-row";
import { Stars } from "@/components/ui/stars";
import { SectionHeading } from "./section-heading";

export function GoogleReviews() {
  return (
    <section id="reviews" className="scroll-mt-16 bg-soft px-5 py-11 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="What our clients say">
          Rated {googleRating.score} on Google from {googleRating.count} reviews. These are their own words.
        </SectionHeading>

        <div className="rise">
        <SnapRow
          label="Google reviews"
          className="lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible"
          itemClassName="w-full sm:w-[calc((100%-0.75rem)/2)] lg:w-auto"
        >
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6"
            >
              <Stars />
              <p className="mt-3 text-xl font-bold leading-snug">{review.result}</p>
              <blockquote className="mt-2.5 text-base text-muted">&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto pt-5 leading-snug">
                <span className="block font-semibold">{review.name}</span>
                <span className="block text-[15px] text-muted">
                  {review.business ? `${review.business}, Google review` : "Google review"}
                </span>
              </figcaption>
            </figure>
          ))}
        </SnapRow>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
          <LeadButton className="hidden px-8 lg:inline-flex" />
          <a href={googleRating.url} target="_blank" rel="noreferrer" className="btn btn-outline">
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
