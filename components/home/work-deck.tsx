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

const SLOTS: Record<string, { transform: string; opacity: number }> = {
  front: { transform: "translateX(-50%) translateZ(70px)", opacity: 1 },
  right: { transform: "translateX(2%) translateZ(-70px) rotateY(-32deg)", opacity: 1 },
  left: { transform: "translateX(-102%) translateZ(-70px) rotateY(32deg)", opacity: 1 },
  back: { transform: "translateX(-50%) translateZ(-260px)", opacity: 0 }
};

// Stacked behind the face, these give each card a real, visible thickness.
const EDGES = [3, 6, 9, 12];

/** Real client ads as solid 3D cards. They turn with the mouse, or a finger dragged across them. */
export function WorkDeck({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const count = deck.length;

  useEffect(() => {
    const stage = ref.current;
    const hero = stage?.closest("section");
    if (!stage || !hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const turn = (event: PointerEvent) => {
      // A finger only turns the cards while it is on them; elsewhere it is scrolling.
      if (event.pointerType !== "mouse" && !stage.contains(event.target as Node)) return;
      const box = stage.getBoundingClientRect();
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      const x = clamp((event.clientX - box.left - box.width / 2) / (box.width / 2));
      const y = clamp((event.clientY - box.top - box.height / 2) / (box.height / 2));
      stage.style.setProperty("--tilt-y", `${x * 16}deg`);
      stage.style.setProperty("--tilt-x", `${y * -9}deg`);
      stage.style.setProperty("--shine", `${x * 70}%`);
    };
    const rest = () => ["--tilt-x", "--tilt-y", "--shine"].forEach((name) => stage.style.removeProperty(name));

    hero.addEventListener("pointermove", turn);
    hero.addEventListener("pointerleave", rest);
    hero.addEventListener("pointercancel", rest);
    return () => {
      hero.removeEventListener("pointermove", turn);
      hero.removeEventListener("pointerleave", rest);
      hero.removeEventListener("pointercancel", rest);
    };
  }, []);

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
        className="deck-stage relative min-h-0 w-full flex-1 cursor-pointer"
      >
        <span className="deck-floor" />
        <span className="deck-sway">
          <span className="deck-tilt">
            {deck.map((item, i) => {
              const offset = (i - index + count) % count;
              const slot = offset === 0 ? "front" : offset === 1 ? "right" : offset === count - 1 ? "left" : "back";
              return (
                <span key={item.src} className="deck-card" style={SLOTS[slot]}>
                  {EDGES.map((depth) => (
                    <span
                      key={depth}
                      className="deck-edge"
                      style={{ transform: `translateZ(-${depth}px)`, background: depth === 12 ? "#8d9cc9" : "#c9d3ee" }}
                    />
                  ))}
                  <span className="deck-face">
                    <Image
                      src={item.src}
                      alt={slot === "front" ? `Ad designed for ${item.client}` : ""}
                      fill
                      unoptimized
                      priority={i < 2 || i === count - 1}
                      sizes="(min-width: 1024px) 380px, 220px"
                      className="object-cover"
                    />
                    {slot === "front" && <span className="deck-shine" />}
                  </span>
                </span>
              );
            })}
          </span>
        </span>
      </button>
      <p className="mt-2 shrink-0 text-center short:hidden text-[15px] text-white/90">
        Made for <span className="font-semibold text-white">{deck[index].client}</span>
      </p>
    </div>
  );
}
