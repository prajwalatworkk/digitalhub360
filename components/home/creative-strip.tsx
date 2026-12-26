"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { useDrift } from "./use-drift";

export type Creative = { src: string; width: number; height: number };

// Images are picked up from /public/creatives at build time (see app/page.tsx):
// drop a file in, redeploy, and it joins the strip.
export function CreativeStrip({ images }: { images: Creative[] }) {
  const [active, setActive] = useState<Creative | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  // Fetch the whole strip a couple of screens early, so no tile slides in blank.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: "1600px 0px"
    });
    observer.observe(strip);
    return () => observer.disconnect();
  }, []);

  useDrift(stripRef, trackRef, active !== null);

  if (images.length === 0) return null;

  return (
    <div className="mt-5 sm:mt-8">
      <div ref={stripRef} className="slide-strip">
        <div ref={trackRef} className="slide-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
              {images.map((image, index) => (
                <li key={image.src} className="shrink-0">
                  <button
                    type="button"
                    tabIndex={copy === 1 ? -1 : 0}
                    aria-label={`Open client creative ${index + 1} of ${images.length}`}
                    onClick={() => setActive(image)}
                    className="block cursor-pointer overflow-hidden rounded-xl bg-soft"
                  >
                    <Image
                      src={image.src}
                      alt=""
                      width={image.width}
                      height={image.height}
                      draggable={false}
                      sizes="310px"
                      loading={near ? "eager" : "lazy"}
                      className="h-[230px] w-auto max-w-none sm:h-[320px]"
                    />
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <Modal open={active !== null} onClose={() => setActive(null)} label="Client creative" className="!w-auto">
        {active && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={active.src}
            alt="Creative designed by DigitalHub360 for a client"
            width={active.width}
            height={active.height}
            className="mt-16 block h-auto max-h-[calc(100dvh-6rem)] w-auto max-w-full rounded-2xl"
          />
        )}
      </Modal>
    </div>
  );
}
