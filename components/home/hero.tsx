import { Star } from "lucide-react";
import { LeadButton, WhatsAppLink } from "@/components/ui/cta";
import { Showcase } from "./showcase";

/**
 * One screen on every phone and laptop. The words sit on the calm page tint;
 * all the colour is in the panel below, where our clients' work stands.
 * svh excludes Safari's toolbars, 4rem is our header, which floats over this section.
 */
export function Hero() {
  return (
    <section id="hero" data-hides-cta className="hero -mt-16 overflow-x-clip pt-16">
      <div className="flex min-h-[calc(100svh-4rem)] flex-col lg:min-h-[max(calc(100svh-4rem),590px)]">
        <div className="shrink-0 px-5 pt-4 short:pt-1 sm:px-6 sm:pt-10 lg:pt-8">
          <div className="mx-auto w-full max-w-6xl lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div>
            <h1 className="hero-title">
              We bring you <span className="whitespace-nowrap">more customers.</span>
            </h1>
            <p className="mt-3 text-balance text-[17px] leading-snug text-muted short:mt-2 short:text-[16px] sm:mt-4 sm:text-xl">
              Ads, websites and videos for businesses in Bangalore.
            </p>
          </div>
          <div className="lg:shrink-0 lg:pb-1.5">
            <div className="mt-5 flex gap-2.5 short:mt-3 lg:mt-0">
              <LeadButton className="min-w-0 flex-1 !px-2 tiny:!text-[15px] sm:flex-none sm:!px-8" />
              <WhatsAppLink className="btn-quiet !px-4 tiny:!px-3 tiny:!text-[15px] tiny:[&>svg]:hidden sm:!px-6" />
            </div>
            <div className="mt-2 flex items-center gap-x-5 text-[15px] font-semibold short:mt-1 tiny:gap-x-3.5 tiny:text-[14px] lg:mt-3">
              <a href="#reviews" className="flex min-h-[44px] items-center gap-1.5">
                <Star size={17} fill="currentColor" strokeWidth={0} aria-hidden className="text-[var(--star)]" />
                5-star rating on Google
              </a>
              <span>100+ clients</span>
            </div>
          </div>
        </div>
        </div>
        <div className="hero-stage mt-4 flex flex-1 flex-col short:mt-2 sm:mt-10 lg:mt-7">
          <Showcase className="min-h-[230px] flex-1 px-5 pb-5 short:min-h-[190px] short:pb-3 sm:min-h-[420px] sm:pb-7 lg:min-h-[270px] lg:pb-5" />
        </div>
      </div>
    </section>
  );
}
