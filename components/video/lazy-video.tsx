"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AdShowcaseItem } from "@/content/ads/showcase";
import { Modal } from "@/components/ui/modal";

/**
 * Poster first, then a tiny silent preview while on screen. The full video with
 * sound loads only when tapped, so scrolling past costs very little data.
 */
export function LazyVideo({ item }: { item: AdShowcaseItem }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!item.previewUrl || !boxRef.current) return;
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
  }, [item.previewUrl]);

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
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
            src={item.previewUrl}
            onPlaying={() => setPlaying(true)}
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
          className="mx-auto block aspect-[9/16] h-[min(calc(100dvh-2rem),calc((100vw-2rem)*16/9))] rounded-2xl bg-black"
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
