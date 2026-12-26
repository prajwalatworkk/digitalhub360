import { adShowcase } from "@/content/ads/showcase";
import { LazyVideo } from "@/components/video/lazy-video";
import { SnapRow } from "@/components/ui/snap-row";
import { CreativeStrip, type Creative } from "./creative-strip";
import { SectionHeading } from "./section-heading";

/** The gallery of the page: our client videos and posters, and nothing else to look at. */
export function Work({ images }: { images: Creative[] }) {
  return (
    <section id="work" className="scroll-mt-16 py-5 sm:px-4 sm:py-8">
      <div className="panel-work mx-auto max-w-[88rem] overflow-hidden py-11 sm:rounded-[2.5rem] sm:py-20">
        <div className="px-5 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="Real work for real businesses">
              Videos and posters we made for our clients. Tap any video to play it with sound.
            </SectionHeading>
            <SnapRow
              label="Client video ads"
              className="lg:gap-4"
              itemClassName="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-5rem)/6)]"
            >
              {adShowcase.map((item) => (
                <LazyVideo key={item.id} item={item} />
              ))}
            </SnapRow>
          </div>
        </div>
        <CreativeStrip images={images} />
      </div>
    </section>
  );
}
