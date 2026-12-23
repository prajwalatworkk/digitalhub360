import { adShowcase } from "@/content/ads/showcase";
import { LazyVideo } from "@/components/video/lazy-video";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function VideoAdShowcase() {
  return (
    <section className="bg-surface/40 px-5 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="AI Video Studio" title="AI Video Ads for Our Clients">
          In-house studio and creative team &mdash; scalable, affordable video production powered by
          AI.
          <span className="mt-3 block text-[11px] uppercase tracking-[0.2em] text-accent-primary lg:hidden">
            Swipe to see more &rarr;
          </span>
        </SectionHeading>
        <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:justify-items-center lg:overflow-visible lg:px-0">
          {adShowcase.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 0.08}
              className="w-[240px] max-w-[72vw] shrink-0 snap-start lg:w-full lg:max-w-none"
            >
              <LazyVideo item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
