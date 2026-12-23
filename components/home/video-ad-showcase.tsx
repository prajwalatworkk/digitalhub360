import { adShowcase } from "@/content/ads/showcase";
import { LazyVideo } from "@/components/video/lazy-video";
import { SnapRow } from "@/components/ui/snap-row";
import { SectionHeading } from "./section-heading";

export function VideoAdShowcase() {
  return (
    <section className="panel-ink on-colour px-5 py-11 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="AI video ads we made for clients">
          We make these ourselves with AI, without a shoot. Tap a video to play it with sound.
        </SectionHeading>
        <div className="rise">
        <SnapRow
          label="Client video ads"
          tone="on-colour"
          className="lg:gap-4"
          itemClassName="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-4rem)/5)]"
        >
          {adShowcase.map((item) => (
            <LazyVideo key={item.id} item={item} />
          ))}
        </SnapRow>
        </div>
      </div>
    </section>
  );
}
