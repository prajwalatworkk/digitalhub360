"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Silent client clip. Loads and plays only while it is on screen; the still shows until then. */
export function Clip({ name, className = "" }: { name: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!box.current || connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    let timer = 0;
    // Starting a video costs a frame or two, so it waits until the page has stopped moving.
    const start = () => {
      if (!visible) return;
      setNear(true);
      video.current?.play().catch(() => {});
    };
    const settle = () => {
      if (!visible) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 250);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        window.clearTimeout(timer);
        if (visible) settle();
        else video.current?.pause();
      },
      { threshold: 0.4 }
    );
    observer.observe(box.current);
    window.addEventListener("scroll", settle, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", settle);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={box} className={`overflow-hidden bg-[#001d52] ${className}`}>
      <Image src={`/videos/posters/${name}.jpg`} alt="" fill sizes="(min-width: 1024px) 420px, 280px" className="object-cover" />
      {near && (
        <video
          ref={video}
          src={`/videos/previews/${name}.mp4`}
          muted
          loop
          autoPlay
          playsInline
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
