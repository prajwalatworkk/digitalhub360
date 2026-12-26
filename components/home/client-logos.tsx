"use client";

import Image from "next/image";
import { useRef } from "react";
import { clients } from "@/content/clients/clients";
import { useDrift } from "./use-drift";

/** One quiet row of client logos that glides past. White tiles keep every logo true to its own colours. */
export function ClientLogos() {
  const strip = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useDrift(strip, track, false);

  return (
    <section aria-label="Businesses we have worked with" className="pb-5 pt-6 sm:py-10">
      <p className="px-5 text-center font-semibold text-muted">Businesses we have worked with</p>
      <div ref={strip} className="slide-strip mt-4 sm:mt-6">
        <div ref={track} className="slide-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-3 pr-3 sm:gap-8 sm:pr-8">
              {clients.map((client) => (
                <li
                  key={client.name}
                  className="flex h-16 w-[112px] shrink-0 items-center justify-center rounded-xl bg-white p-2.5 shadow-[0_2px_10px_var(--shadow-glow)] sm:h-20 sm:w-[190px]"
                >
                  {client.logoPath ? (
                    <Image
                      src={client.logoPath}
                      alt={copy === 0 ? client.name : ""}
                      width={200}
                      height={96}
                      loading="eager"
                      draggable={false}
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  ) : (
                    <span className="font-semibold text-[#001d52]">{client.name}</span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
