import { useEffect, type RefObject } from "react";

const SPEED = 42; // px per second

/**
 * Slides `track` (two identical copies side by side) on its own, and lets a
 * finger or mouse push it: it follows the drag, then glides back to its normal
 * pace. Stops completely while off screen.
 */
export function useDrift(stripRef: RefObject<HTMLElement>, trackRef: RefObject<HTMLElement>, paused: boolean) {
  useEffect(() => {
    const strip = stripRef.current;
    const track = trackRef.current;
    if (!strip || !track || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // plain scrolling, see globals.css

    let loop = track.scrollWidth / 2;
    let x = Number(track.dataset.x ?? 0);
    let velocity = -SPEED;
    let held = false;
    let hovering = false;
    let focused = false;
    let drag: { id: number; startX: number; lastX: number; lastTime: number; moved: boolean } | null = null;
    let frame = 0;
    let last = 0;

    const place = () => {
      x = loop > 0 ? -(((-x % loop) + loop) % loop) : 0;
      track.dataset.x = String(x);
      track.style.transform = `translate3d(${x}px,0,0)`;
    };
    const tick = (time: number) => {
      const dt = Math.min(time - last, 50) / 1000;
      last = time;
      if (!held) {
        const goal = hovering || focused ? 0 : -SPEED;
        velocity += (goal - velocity) * (1 - Math.exp(-dt * 2.6));
        x += velocity * dt;
        place();
      }
      frame = requestAnimationFrame(tick);
    };

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    visible.observe(strip);
    const resized = new ResizeObserver(() => {
      loop = track.scrollWidth / 2;
    });
    resized.observe(track);

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      held = true;
      velocity = 0;
      drag = { id: event.pointerId, startX: event.clientX, lastX: event.clientX, lastTime: event.timeStamp, moved: false };
    };
    const move = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(event.clientX - drag.startX) < 6) return;
        drag.moved = true;
        drag.lastX = event.clientX;
        strip.setPointerCapture(event.pointerId);
      }
      const dx = event.clientX - drag.lastX;
      const dt = Math.max(event.timeStamp - drag.lastTime, 1) / 1000;
      velocity = velocity * 0.6 + (dx / dt) * 0.4;
      drag.lastX = event.clientX;
      drag.lastTime = event.timeStamp;
      x += dx;
      place();
    };
    const up = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (event.timeStamp - drag.lastTime > 90) velocity = 0; // finger stopped before lifting
      velocity = Math.max(-2600, Math.min(2600, velocity));
      held = false;
      drag = null;
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const leave = () => {
      hovering = false;
    };
    // Keyboard users: stop, and bring the focused tile into view.
    const focusIn = (event: FocusEvent) => {
      const tile = event.target as HTMLElement;
      if (!tile.matches(":focus-visible")) return;
      focused = true;
      velocity = 0;
      strip.scrollLeft = 0;
      x = -Math.max(0, tile.getBoundingClientRect().left - track.getBoundingClientRect().left - 20);
      place();
    };
    const focusOut = () => {
      focused = false;
    };

    strip.addEventListener("pointerdown", down);
    strip.addEventListener("pointermove", move);
    strip.addEventListener("pointerup", up);
    strip.addEventListener("pointercancel", up);
    strip.addEventListener("pointerenter", enter);
    strip.addEventListener("pointerleave", leave);
    strip.addEventListener("focusin", focusIn);
    strip.addEventListener("focusout", focusOut);
    // A press that ends outside the strip before it became a drag.
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      resized.disconnect();
      strip.removeEventListener("pointerdown", down);
      strip.removeEventListener("pointermove", move);
      strip.removeEventListener("pointerup", up);
      strip.removeEventListener("pointercancel", up);
      strip.removeEventListener("pointerenter", enter);
      strip.removeEventListener("pointerleave", leave);
      strip.removeEventListener("focusin", focusIn);
      strip.removeEventListener("focusout", focusOut);
      window.removeEventListener("pointerup", up);
    };
  }, [stripRef, trackRef, paused]);
}
