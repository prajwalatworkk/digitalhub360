"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useState } from "react";
import { industries } from "@/content/home/industries";
import { LeadButton } from "@/components/ui/cta";
import { Stars } from "@/components/ui/stars";
import { SectionHeading } from "./section-heading";

const tints = ["svc-build", "svc-create", "svc-search", "svc-ads", "svc-create", "svc-build"];

/** The visitor finds their own trade, their own problem, and proof we know it. */
export function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section id="who-we-help" className="scroll-mt-16 px-5 py-9 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Does this sound like your business?">
          Pick your type of business and see how we help.
        </SectionHeading>

        <div role="group" aria-label="Type of business" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {industries.map((industry, index) => (
            <button
              key={industry.name}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`min-h-[48px] rounded-xl border-[1.5px] px-2 text-[15px] font-semibold leading-tight transition-colors sm:px-5 ${
                active === index
                  ? "border-brand bg-brand text-white"
                  : "border-transparent bg-surface text-foreground hover:border-brand"
              }`}
            >
              {industry.name}
            </button>
          ))}
        </div>

        {/* All panels share one cell, so changing trade never makes the page jump. */}
        <div className="mt-4 grid sm:mt-6">
          {industries.map((industry, index) => (
            <article
              key={industry.name}
              aria-hidden={active !== index}
              className={`col-start-1 row-start-1 grid overflow-hidden rounded-3xl bg-surface transition-[opacity,visibility] duration-300 lg:grid-cols-2 ${
                active === index ? "" : "invisible opacity-0"
              }`}
            >
              <div className={`trade-panel ${tints[index % tints.length]} lg:order-2`}>
                {industry.image && (
                  <span className="trade-art">
                    <Image src={industry.image.src} alt={industry.image.alt} fill sizes="300px" className="object-cover" />
                  </span>
                )}
                {industry.logos && (
                  <span className="flex shrink-0 flex-col justify-center gap-3">
                    {industry.logos.map((logo) => (
                      <span
                        key={logo.src}
                        className="flex h-[72px] w-[112px] items-center justify-center rounded-xl bg-white p-3 shadow-[0_10px_28px_rgba(16,32,96,0.18)] sm:h-[120px] sm:w-[190px] sm:p-5"
                      >
                        <Image src={logo.src} alt={logo.alt} width={260} height={140} loading="eager" className="max-h-full w-auto max-w-full object-contain" />
                      </span>
                    ))}
                  </span>
                )}
                {industry.quote && (
                  <figure className="min-w-0 flex-1 self-center text-[#001d52]">
                    <Stars size={16} />
                    <blockquote className="mt-1.5 text-[14px] font-medium leading-snug sm:text-[17px] sm:leading-normal">
                      &ldquo;{industry.quote.text}&rdquo;
                    </blockquote>
                    <figcaption className="mt-1.5 text-[13px] font-semibold sm:text-[15px]">{industry.quote.by}</figcaption>
                  </figure>
                )}
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
                <h3 className="font-display text-[1.4rem] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[2rem]">
                  {industry.problem}
                </h3>
                <p className="mt-3 font-semibold text-muted sm:mt-6">Here is what we do about it</p>
                <ul className="mt-2 space-y-2 sm:space-y-2.5">
                  {industry.plan.map((line) => (
                    <li key={line} className="flex gap-2.5 leading-snug sm:text-lg">
                      <Check size={20} strokeWidth={2.6} aria-hidden className="mt-0.5 shrink-0 text-accent-tertiary" />
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[15px] leading-snug text-muted sm:mt-6">
                  We have worked with{" "}
                  <span className="font-semibold text-foreground">{industry.clients.join(", ")}</span>
                </p>
                <LeadButton className="mt-7 !hidden self-start px-8 lg:!inline-flex" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
