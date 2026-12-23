"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AdShowcaseItem } from "@/content/ads/showcase";
import { Modal } from "@/components/ui/modal";

/**
 * Poster first. Only clips marked `preview` (small files) play silently while
 * on screen; the rest load when tapped, so a visit does not cost 48 MB of data.
 */
export function LazyVideo({ item }: { item: AdShowcaseItem }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!item.preview || !boxRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPreviewing(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, [item.preview]);

  if (!item.streamUrl) return null;

  return (
    <>
      <div ref={boxRef} className="relative aspect-[9/16] overflow-hidden rounded-xl bg-[#1a2350]">
        {item.posterUrl && (
          <Image src={item.posterUrl} alt="" fill sizes="(min-width: 1024px) 220px, 45vw" className="object-cover" />
        )}
        {previewing && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={item.streamUrl}
            poster={item.posterUrl}
            autoPlay
            playsInline
            muted
            loop
          />
        )}
        <button
          type="button"
          aria-label={`Play the ${item.brand} video ad with sound`}
          onClick={() => setOpen(true)}
          className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-3 text-left"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0a1130]">
              <Play size={18} fill="currentColor" className="ml-0.5" />
            </span>
            <span className="min-w-0 text-[15px] font-semibold leading-tight text-white">{item.brand}</span>
          </span>
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label={`${item.brand} video ad`} className="!w-auto">
        <video
          className="block max-h-[calc(100dvh-2rem)] w-auto max-w-full rounded-2xl bg-black"
          src={item.streamUrl}
          poster={item.posterUrl}
          controls
          autoPlay
          playsInline
        />
      </Modal>
    </>
  );
}
