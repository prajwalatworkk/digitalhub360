"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Swipe row whose items are sized to fit whole: at rest there is never half a
 * card on screen. Becomes a plain grid on large screens via `itemClassName`.
 */
export function SnapRow({
  children,
  label,
  className = "",
  itemClassName,
  controlsClassName = "lg:hidden",
  tone = "default"
}: {
  children: ReactNode;
  label: string;
  className?: string;
  itemClassName: string;
  controlsClassName?: string;
  tone?: "default" | "on-colour";
}) {
  const ref = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [range, setRange] = useState<[number, number]>([1, 1]);
  const frame = useRef(0);

  const measure = () => {
    const row = ref.current;
    const first = row?.children[0] as HTMLElement | undefined;
    if (!row || !first) return;
    const second = row.children[1] as HTMLElement | undefined;
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    if (step <= 0) return;
    const perView = Math.max(1, Math.round(row.clientWidth / step));
    const start = Math.round(row.scrollLeft / step);
    const end = Math.min(items.length, start + perView);
    setRange((prev) => (prev[0] === start + 1 && prev[1] === end ? prev : [start + 1, end]));
  };

  // Scrolling fires many times per frame; measure once per frame at most.
  const onScroll = () => {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      measure();
    });
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const move = (direction: 1 | -1) => {
    const row = ref.current;
    row?.scrollBy({ left: direction * row.clientWidth, behavior: "smooth" });
  };

  const button =
    tone === "on-colour"
      ? "border-white/50 text-white disabled:opacity-35"
      : "border-border text-foreground bg-surface disabled:opacity-35";

  return (
    <div role="region" aria-label={label}>
      <ul
        ref={ref}
        onScroll={onScroll}
        className={`snap-row flex snap-x snap-mandatory gap-3 overflow-x-auto ${className}`}
      >
        {items.map((item, index) => (
          <li key={index} className={`shrink-0 snap-start ${itemClassName}`}>
            {item}
          </li>
        ))}
      </ul>
      <div className={`mt-4 flex items-center justify-between ${controlsClassName}`}>
        <p className="font-medium tabular-nums" aria-live="polite">
          {range[0] === range[1] ? range[0] : `${range[0]}–${range[1]}`} of {items.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous"
            disabled={range[0] <= 1}
            onClick={() => move(-1)}
            className={`flex h-12 w-12 items-center justify-center rounded-xl border-[1.5px] transition active:scale-95 ${button}`}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Next"
            disabled={range[1] >= items.length}
            onClick={() => move(1)}
            className={`flex h-12 w-12 items-center justify-center rounded-xl border-[1.5px] transition active:scale-95 ${button}`}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
