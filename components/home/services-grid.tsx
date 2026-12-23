"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { serviceGroups } from "@/content/home/data";
import { useLeadModal } from "@/components/layout/lead-modal";
import { SectionHeading } from "./section-heading";

/**
 * Twelve services sorted by what the owner wants. Phones show one goal at a
 * time (`showAll` lists every group, used on /services); large screens show all.
 */
export function ServicesGrid({ showAll = false }: { showAll?: boolean }) {
  const { open } = useLeadModal();
  const [active, setActive] = useState(0);

  return (
    <section id="services" className={`scroll-mt-16 px-5 py-11 sm:px-6 sm:py-20 ${showAll ? "bg-soft" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={showAll ? "Pick what you need" : "What do you need help with?"}>
          Tap a service to ask us about it. We will call you within one working day.
        </SectionHeading>

        {!showAll && (
          <div className="mb-3 grid grid-cols-2 gap-2 lg:hidden">
            {serviceGroups.map((group, index) => (
              <button
                key={group.title}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`min-h-[52px] rounded-xl border-[1.5px] px-2 text-[15px] font-semibold leading-tight transition active:scale-[0.98] ${
                  active === index
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-foreground"
                }`}
              >
                {group.short}
              </button>
            ))}
          </div>
        )}

        <div className="rise grid gap-3 lg:grid-cols-2 lg:gap-4">
          {serviceGroups.map((group, index) => (
            <div
              key={group.title}
              className={`on-colour rounded-2xl p-5 sm:p-7 ${group.panel} ${
                showAll
                  ? ""
                  : `col-start-1 row-start-1 transition-[opacity,visibility,transform] duration-300 ease-out lg:visible lg:col-auto lg:row-auto lg:translate-y-0 lg:opacity-100 ${
                      active === index ? "" : "invisible translate-y-2 opacity-0"
                    }`
              }`}
            >
              <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">{group.title}</h3>
              <ul className="mt-3">
                {group.services.map((service) => (
                  <li
                    key={service.title}
                    className="border-t first:border-t-0 [border-color:color-mix(in_srgb,currentColor_24%,transparent)]"
                  >
                    <button
                      type="button"
                      onClick={() => open(service.title)}
                      className="group flex w-full items-center gap-4 py-3.5 text-left"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-semibold leading-snug">{service.title}</span>
                        <span className="mt-1 block text-[15px] leading-normal opacity-90">{service.copy}</span>
                      </span>
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 group-active:scale-95 ${
                          group.panel === "panel-orange" ? "bg-[#0a1130] text-white" : "bg-cta text-cta-ink"
                        }`}
                      >
                        <ArrowRight size={19} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
