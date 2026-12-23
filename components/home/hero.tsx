import { googleRating } from "@/content/reviews/reviews";
import { LeadButton, WhatsAppLink } from "@/components/ui/cta";
import { Stars } from "@/components/ui/stars";
import { WorkDeck } from "./work-deck";

/**
 * On phones the hero is exactly one screen (svh excludes Safari's toolbars, 4rem
 * is our header): rating, promise, buttons and real work, with nothing cut.
 */
export function Hero() {
  return (
    <section id="hero" data-hides-cta className="panel-hero on-colour px-5 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col pb-4 pt-4 short:pb-2 short:pt-1 lg:grid lg:min-h-[min(calc(100svh-4rem),720px)] lg:grid-cols-2 lg:items-center lg:gap-10 lg:py-12">
        <div className="shrink-0">
          <a
            href="#reviews"
            className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium tiny:text-sm"
          >
            <Stars size={17} className="text-key tiny:[&>svg]:w-3.5" />
            <span>
              {googleRating.score} on Google, {googleRating.count} reviews
            </span>
          </a>
          <h1 className="mt-1.5 font-display text-[clamp(1.35rem,7.1vw,2.5rem)] font-extrabold leading-[1.16] tracking-[-0.025em] lg:mt-4 lg:text-[2.6rem] xl:text-[2.9rem]">
            One of Bangalore&rsquo;s <span className="text-key">most promising</span> digital marketing agencies
          </h1>
          <p className="mt-3 max-w-md text-base leading-normal text-white/90 lg:mt-5 lg:text-lg">
            We bring you customers with ads, websites, SEO, videos and design.
          </p>
          <div className="mt-4 flex gap-2 lg:mt-8 lg:gap-3">
            <LeadButton className="min-w-0 flex-1 !px-2 tiny:!text-[15px] sm:flex-none sm:!px-8" />
            <WhatsAppLink className="!px-4 tiny:!px-3 tiny:!text-[15px] tiny:[&>svg]:hidden sm:!px-6" />
          </div>
        </div>
        <WorkDeck className="mt-5 min-h-[150px] flex-1 short:mt-3 short:min-h-[120px] sm:mt-9 sm:max-h-[430px] sm:min-h-[340px] lg:mt-0 lg:max-h-none lg:h-[360px] lg:flex-none xl:h-[415px]" />
      </div>
    </section>
  );
}
