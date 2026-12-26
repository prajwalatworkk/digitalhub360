"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { showcase } from "@/content/home/showcase";
import { Modal } from "@/components/ui/modal";

const COUNT = showcase.length;
const HOLD_MS = 3200;
const wrap = (value: number) => ((value % COUNT) + COUNT) % COUNT;

/** Where a card stands in the room, from its distance to the front. Percentages are of its own width. */
function pose(i: number, position: number): CSSProperties {
  let d = wrap(i - position);
  if (d > COUNT / 2) d -= COUNT;
  const far = Math.abs(d);
  const near = Math.min(far, 1);
  const rest = Math.max(far - 1, 0);
  const side = Math.sign(d);
  return {
    transform: `translate3d(${(-50 + side * (near * 80 + rest * 54)).toFixed(2)}%,0,${(-near * 150 - rest * 95).toFixed(1)}px) rotateY(${(-side * near * 40).toFixed(2)}deg)`,
    zIndex: 100 - Math.round(far * 10),
    opacity: Math.max(0, Math.min(1, 3.9 - far)),
    visibility: far > 3.85 ? "hidden" : "visible",
    ["--shade" as string]: Math.min(0.62, near * 0.3 + rest * 0.16).toFixed(3)
  };
}

/**
 * Our clients' work as solid cards in a room. It moves on by itself, follows a
 * finger or the mouse, and stops completely when off screen. Only the cards move.
 */
export function Showcase({ className = "" }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const at = useRef({ position: 0, goal: 0, speed: 0, frame: 0, last: 0 });
  const drag = useRef<{ id: number; x: number; from: number; lastX: number; lastT: number; v: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [front, setFront] = useState(0);
  const [auto, setAuto] = useState(true);
  const [onScreen, setOnScreen] = useState(true);
  const [open, setOpen] = useState<number | null>(null);

  const paint = useCallback(() => {
    cards.current.forEach((card, i) => {
      if (!card) return;
      const { transform, zIndex, opacity, visibility, ...rest } = pose(i, at.current.position);
      card.style.transform = String(transform);
      card.style.zIndex = String(zIndex);
      card.style.opacity = String(opacity);
      card.style.visibility = String(visibility);
      card.style.setProperty("--shade", String((rest as Record<string, string>)["--shade"]));
    });
  }, []);

  // A damped spring towards the goal. The loop ends when it arrives.
  const run = useCallback(() => {
    const s = at.current;
    if (s.frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.position = s.goal;
      paint();
      return;
    }
    s.last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - s.last, 40) / 1000;
      s.last = now;
      s.speed += ((s.goal - s.position) * 46 - s.speed * 12.5) * dt;
      s.position += s.speed * dt;
      const there = Math.abs(s.goal - s.position) < 0.0015 && Math.abs(s.speed) < 0.01;
      if (there) {
        s.position = s.goal;
        s.speed = 0;
      }
      paint();
      s.frame = there ? 0 : requestAnimationFrame(tick);
    };
    s.frame = requestAnimationFrame(tick);
  }, [paint]);

  const goTo = useCallback(
    (goal: number) => {
      at.current.goal = goal;
      setFront(wrap(goal));
      run();
    },
    [run]
  );
  const step = (by: number) => {
    setAuto(false);
    goTo(Math.round(at.current.goal) + by);
  };

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(stage.current);
    const state = at.current;
    return () => {
      observer.disconnect();
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    };
  }, []);

  useEffect(() => {
    if (!auto || !onScreen || open !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(Math.round(at.current.goal) + 1);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, [auto, onScreen, open, goTo]);

  const cardWidth = () => cards.current[front]?.offsetWidth ?? 240;

  const down = (event: PointerEvent) => {
    if (event.button !== 0) return;
    dragged.current = false;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      from: at.current.position,
      lastX: event.clientX,
      lastT: event.timeStamp,
      v: 0,
      moved: false
    };
  };
  const move = (event: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) {
      // Mouse passing by: the whole room leans a little towards it.
      if (event.pointerType === "mouse" && stage.current && room.current) {
        const box = stage.current.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        room.current.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
      }
      return;
    }
    if (!d.moved) {
      if (Math.abs(event.clientX - d.x) < 6) return;
      d.moved = true;
      dragged.current = true;
      setAuto(false);
      cancelAnimationFrame(at.current.frame);
      at.current.frame = 0;
      stage.current?.setPointerCapture(event.pointerId);
    }
    const dt = Math.max(event.timeStamp - d.lastT, 1) / 1000;
    const span = cardWidth() * 0.8;
    d.v = d.v * 0.6 + (-(event.clientX - d.lastX) / span / dt) * 0.4;
    d.lastX = event.clientX;
    d.lastT = event.timeStamp;
    at.current.position = d.from - (event.clientX - d.x) / span;
    paint();
  };
  const up = (event: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const v = event.timeStamp - d.lastT > 90 ? 0 : Math.max(-9, Math.min(9, d.v));
    at.current.speed = v;
    goTo(Math.round(at.current.position + v * 0.16));
  };

  const item = showcase[front];
  const shown = open === null ? null : showcase[open];
  const arrow =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--stage-button)] text-current transition active:scale-95";

  return (
    <div role="region" aria-label="Work we made for our clients" className={`flex min-h-0 flex-col ${className}`}>
      <div
        ref={stage}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={() => {
          if (room.current) room.current.style.transform = "";
        }}
        className="stage relative min-h-0 flex-1 select-none"
      >
        <span aria-hidden className="stage-floor" />
        <div ref={room} className="stage-room">
          {showcase.map((entry, i) => (
            <button
              key={entry.src}
              ref={(node) => {
                cards.current[i] = node;
              }}
              type="button"
              tabIndex={i === front ? 0 : -1}
              aria-hidden={i !== front}
              aria-label={`Open the ${entry.made.toLowerCase()} we made for ${entry.client}`}
              onClick={() => {
                if (dragged.current) return;
                if (i === front) {
                  setOpen(i);
                  return;
                }
                setAuto(false);
                let by = wrap(i - front);
                if (by > COUNT / 2) by -= COUNT;
                goTo(Math.round(at.current.goal) + by);
              }}
              className="stage-card"
              style={pose(i, 0)}
            >
              <span aria-hidden className="stage-edge" />
              <span className="stage-face">
                <Image
                  src={entry.src}
                  alt=""
                  fill
                  draggable={false}
                  priority={i < 2 || i === COUNT - 1}
                  loading={i < 2 || i === COUNT - 1 ? undefined : "eager"}
                  sizes="(min-width: 1024px) 340px, 230px"
                  className="object-cover"
                />
                {entry.previewUrl && i === front && onScreen && <Preview src={entry.previewUrl} />}
                {entry.videoUrl && (
                  <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#001d52]">
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-2 flex w-full max-w-[360px] shrink-0 items-center justify-between gap-3 sm:mt-4">
        <button type="button" aria-label="Previous client" onClick={() => step(-1)} className={arrow}>
          <ChevronLeft size={20} />
        </button>
        <p className="min-w-0 text-center leading-tight">
          <span className="block text-[17px] font-bold">{item.client}</span>
          <span className="mt-0.5 block text-[15px] font-medium opacity-90">{item.made}</span>
        </p>
        <button type="button" aria-label="Next client" onClick={() => step(1)} className={arrow}>
          <ChevronRight size={20} />
        </button>
      </div>

      <Modal
        open={shown !== null}
        onClose={() => setOpen(null)}
        label={shown ? `${shown.made} for ${shown.client}` : "Client work"}
        className="!w-auto"
      >
        {shown?.videoUrl ? (
          <video
            className="mx-auto block aspect-[9/16] h-[min(calc(100dvh-2rem),calc((100vw-2rem)*16/9))] rounded-2xl bg-black"
            src={shown.videoUrl}
            poster={shown.src}
            controls
            autoPlay
            playsInline
          />
        ) : shown ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={shown.src}
            alt={`${shown.made} designed for ${shown.client}`}
            className="mt-16 block h-auto max-h-[calc(100dvh-6rem)] w-auto max-w-full rounded-2xl"
          />
        ) : null}
      </Modal>
    </div>
  );
}

function Preview({ src }: { src: string }) {
  const [playing, setPlaying] = useState(false);
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Let the card arrive first; the clip starts once it is at the front.
    const timer = window.setTimeout(() => setAllowed(true), 650);
    return () => window.clearTimeout(timer);
  }, []);
  if (!allowed) return null;
  return (
    <video
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "" : "opacity-0"}`}
      src={src}
      onPlaying={() => setPlaying(true)}
      autoPlay
      playsInline
      muted
      loop
    />
  );
}
