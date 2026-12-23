"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const deck = [
  { client: "Pets Unlimited", src: "/creatives/pets-unlimited-ad-creatives-1.jpg" },
  { client: "Zaveri Bros", src: "/creatives/img-3560.jpg" },
  { client: "Shrego", src: "/creatives/img-3569.jpg" },
  { client: "Incept Living", src: "/creatives/img-3564.jpg" },
  { client: "Finesse", src: "/creatives/img-3568.jpg" },
  { client: "SPNS Furniture", src: "/creatives/img-3565.jpg" }
];

const STYLES: Record<string, string> = {
  front: "z-30 translate-x-[-50%] rotate-0 scale-100 opacity-100",
  right: "z-20 translate-x-[-4%] rotate-[7deg] scale-[0.84] opacity-100",
  left: "z-20 translate-x-[-96%] rotate-[-7deg] scale-[0.84] opacity-100",
  back: "z-10 translate-x-[-50%] rotate-0 scale-[0.7] opacity-0"
};

/** Real client ads as a hand of cards. Every card is fully on screen at every width. */
export function WorkDeck({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const count = deck.length;

  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = true;
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    if (ref.current) observer.observe(ref.current);
    const timer = window.setInterval(() => {
      if (onScreen && !document.hidden) setIndex((i) => (i + 1) % count);
    }, 3400);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [touched, count]);

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <button
        ref={ref}
        type="button"
        aria-label={`Ad we made for ${deck[index].client}. Show the next one.`}
        onClick={() => {
          setTouched(true);
          setIndex((i) => (i + 1) % count);
        }}
        className="relative min-h-0 w-full flex-1 cursor-pointer"
      >
        {deck.map((item, i) => {
          const offset = (i - index + count) % count;
          const slot = offset === 0 ? "front" : offset === 1 ? "right" : offset === count - 1 ? "left" : "back";
          return (
            <span
              key={item.src}
              className={`absolute bottom-[4%] left-1/2 top-[2%] aspect-[4/5] overflow-hidden rounded-xl border-[3px] border-white bg-white shadow-[0_14px_30px_-10px_rgba(4,10,50,0.65)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${STYLES[slot]}`}
            >
              <Image
                src={item.src}
                alt={slot === "front" ? `Ad designed for ${item.client}` : ""}
                fill
                unoptimized
                priority={i < 2 || i === count - 1}
                sizes="(min-width: 1024px) 380px, 220px"
                className="object-cover"
              />
            </span>
          );
        })}
      </button>
      <p className="mt-2 shrink-0 text-center short:hidden text-[15px] text-white/90">
        Made for <span className="font-semibold text-white">{deck[index].client}</span>
      </p>
    </div>
  );
}
