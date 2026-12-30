"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";

/** Always shows where you are: a sliding bar on phones, a list beside the page on laptops. */
export function ServiceNav() {
  const [active, setActive] = useState(services[0].slug);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = services.map((s) => document.getElementById(s.slug)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    // The last section whose top has passed the reading line; the first one while above them all.
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const passed = sections.filter((el) => el.getBoundingClientRect().top <= line);
      setActive((passed[passed.length - 1] ?? sections[0]).id);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    if (!sections.length) return;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const box = bar.current;
    const link = box?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (!box || !link || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: link.offsetLeft - (box.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      ref={bar}
      aria-label="All services"
      className="svc-nav sticky top-16 z-20 sideways:static -mx-5 flex gap-1.5 overflow-x-auto border-b border-border bg-background px-5 py-1.5 sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:flex-col lg:gap-0.5 lg:self-start lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0"
    >
      {services.map((service) => (
        <a
          key={service.slug}
          href={`#${service.slug}`}
          data-slug={service.slug}
          aria-current={active === service.slug ? "true" : undefined}
          className={`flex min-h-[44px] shrink-0 items-center rounded-full px-4 text-[15px] font-semibold transition-colors lg:min-h-[38px] lg:rounded-lg lg:px-3 ${
            active === service.slug ? "bg-brand text-white" : "text-muted hover:text-foreground"
          }`}
        >
          {service.short}
        </a>
      ))}
    </nav>
  );
}
