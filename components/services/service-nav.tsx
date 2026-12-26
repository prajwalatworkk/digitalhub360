"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";

/** Always shows where you are: a sliding bar on phones, a list beside the page on laptops. */
export function ServiceNav() {
  const [active, setActive] = useState(services[0].slug);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = services.map((s) => document.getElementById(s.slug)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
      className="svc-nav sticky top-16 z-20 -mx-5 flex gap-1.5 overflow-x-auto border-b border-border bg-background px-5 py-1.5 sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:flex-col lg:gap-0.5 lg:self-start lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0"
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
