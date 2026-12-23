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
const EDGES = [
  { depth: 5, colour: "#c9d3ee" },
  { depth: 10, colour: "#8d9cc9" }
];

const SWIPE = 36;

/** Real client ads as solid 3D cards. They follow the mouse or a finger; a swipe or tap changes the ad. */
export function WorkDeck({ className = "" }: { className?: string }) {
  const stageRef = useRef<HTMLButtonElement>(null);
  const tiltRef = useRef<HTMLSpanElement>(null);
  const press = useRef<{ x: number; swiped: boolean } | null>(null);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const count = deck.length;

  const step = (by: 1 | -1) => {
    setTouched(true);
    setIndex((i) => (i + by + count) % count);
  };

  // Tilt eases towards the pointer once per frame, and the loop stops when it arrives.
  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    const hero = stage?.closest("section");
    if (!stage || !tilt || !hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const draw = (time: number) => {
      const ease = 1 - Math.exp(-Math.min(time - last, 50) / 110);
      last = time;
      now.x += (goal.x - now.x) * ease;
      now.y += (goal.y - now.y) * ease;
      tilt.style.transform = `rotateX(${now.y * -9}deg) rotateY(${now.x * 16}deg)`;
      const settled = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const aim = (x: number, y: number) => {
      goal.x = Math.max(-1, Math.min(1, x));
      goal.y = Math.max(-1, Math.min(1, y));
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    const follow = (event: PointerEvent) => {
      // A finger only turns the cards while it is on them; elsewhere it is scrolling.
      if (event.pointerType !== "mouse" && !stage.contains(event.target as Node)) return;
      const box = stage.getBoundingClientRect();
      aim(
        (event.clientX - box.left - box.width / 2) / (box.width / 2),
        (event.clientY - box.top - box.height / 2) / (box.height / 2)
      );
    };
    const rest = () => aim(0, 0);

    hero.addEventListener("pointermove", follow);
    hero.addEventListener("pointerleave", rest);
    hero.addEventListener("pointercancel", rest);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", follow);
      hero.removeEventListener("pointerleave", rest);
      hero.removeEventListener("pointercancel", rest);
    };
  }, []);

  // Nothing here runs once the cards are scrolled away.
  useEffect(() => {
    if (!stageRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (touched || !onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [touched, onScreen, count]);

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <button
        ref={stageRef}
        type="button"
        aria-label={`Ad we made for ${deck[index].client}. Show the next one.`}
        onPointerDown={(event) => {
          press.current = { x: event.clientX, swiped: false };
        }}
        onPointerMove={(event) => {
          const start = press.current;
          if (!start || start.swiped || Math.abs(event.clientX - start.x) < SWIPE) return;
          start.swiped = true;
          step(event.clientX < start.x ? 1 : -1);
        }}
        onPointerCancel={() => {
          press.current = null;
        }}
        onClick={() => {
          const swiped = press.current?.swiped;
          press.current = null;
          if (!swiped) step(1);
        }}
        className="deck-stage relative min-h-0 w-full flex-1 cursor-pointer select-none"
      >
        <span className="deck-floor" />
        <span className="deck-sway" style={{ animationPlayState: onScreen ? "running" : "paused" }}>
          <span ref={tiltRef} className="deck-tilt">
            {deck.map((item, i) => {
              const offset = (i - index + count) % count;
              const slot = offset === 0 ? "front" : offset === 1 ? "right" : offset === count - 1 ? "left" : "back";
              return (
                <span
                  key={item.src}
                  className="deck-card"
                  style={{ ...SLOTS[slot], visibility: slot === "back" ? "hidden" : "visible" }}
                >
                  {EDGES.map(({ depth, colour }) => (
                    <span
                      key={depth}
                      className="deck-edge"
                      style={{ transform: `translateZ(-${depth}px)`, background: colour }}
                    />
                  ))}
                  <span className="deck-face">
                    <Image
                      src={item.src}
                      alt={slot === "front" ? `Ad designed for ${item.client}` : ""}
                      fill
                      draggable={false}
                      priority={i < 2 || i === count - 1}
                      loading={i < 2 || i === count - 1 ? undefined : "eager"}
                      sizes="(min-width: 1024px) 340px, 240px"
                      className="object-cover"
                    />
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
