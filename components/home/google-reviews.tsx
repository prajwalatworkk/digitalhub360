import { googleRating, reviews } from "@/content/reviews/reviews";
import { SnapRow } from "@/components/ui/snap-row";
import { Stars } from "@/components/ui/stars";

// The others are already quoted beside their own trade, just above.
const shown = ["Afthaz Mohammed", "Vamshi Krishna", "Srujan M", "Marga Cabs"];

export function GoogleReviews() {
  return (
    <section id="reviews" className="scroll-mt-16 px-5 py-9 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-5">
        <div className="panel-rating flex flex-col rounded-3xl p-6 sm:p-9">
          <h2 className="font-display text-[1.75rem] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[2.5rem]">
            Business owners trust us
          </h2>
          <div className="mt-5 flex items-center gap-4 lg:mt-auto lg:block lg:pt-10">
            <p className="font-display text-[4.2rem] font-bold leading-none tracking-[-0.05em] lg:text-[8rem]">
              {googleRating.score}
            </p>
            <div className="lg:mt-4">
              <Stars size={24} className="text-current" />
              <p className="mt-1.5 text-[17px] font-semibold">5-star rating on Google</p>
            </div>
          </div>
          <a
            href={googleRating.url}
            target="_blank"
            rel="noreferrer"
            className="btn mt-6 bg-white text-[#001d52] !hidden lg:!inline-flex"
          >
            Read all reviews on Google
          </a>
        </div>

        <SnapRow
          label="Google reviews"
          className="lg:grid lg:grid-cols-2 lg:gap-5 lg:overflow-visible"
          itemClassName="w-full sm:w-[calc((100%-0.75rem)/2)] lg:w-auto"
        >
          {reviews
            .filter((review) => shown.includes(review.name))
            .map((review) => (
              <figure key={review.name} className="flex h-full flex-col rounded-3xl bg-surface p-6 sm:p-7">
                <p className="font-display text-[1.45rem] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[1.7rem]">
                  {review.result}
                </p>
                <blockquote className="mt-3 text-base text-muted">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6 leading-snug">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold uppercase text-white"
                  >
                    {review.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold">{review.name}</span>
                    <span className="block text-[15px] text-muted">{review.business || "Google review"}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
        </SnapRow>
        <a href={googleRating.url} target="_blank" rel="noreferrer" className="btn btn-outline lg:!hidden">
          Read all reviews on Google
        </a>
      </div>
    </section>
  );
}
