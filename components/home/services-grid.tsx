"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  ChevronDown,
  Clapperboard,
  Compass,
  Globe,
  Megaphone,
  MessageCircle,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
  Sparkles,
  ThumbsUp,
  Workflow,
  type LucideIcon
} from "lucide-react";
import { services } from "@/content/home/data";
import { useLeadModal } from "@/components/layout/lead-modal";
import { Reveal } from "./reveal";

const serviceIcons: Record<string, LucideIcon> = {
  "Digital Marketing Strategy": Compass,
  "SEO Services": Search,
  "Social Media Marketing": ThumbsUp,
  "Google & Meta Ads": Megaphone,
  "Website Design & Development": Globe,
  "App Development": Smartphone,
  "AI Video Creation": Clapperboard,
  "WhatsApp Marketing": MessageCircle,
  "Branding & Creative Design": Palette,
  "Marketing Automation & CRM": Workflow,
  "Analytics & Reporting": BarChart3,
  "E-commerce Marketing": ShoppingCart
};

const DESKTOP = "(min-width: 640px)";

export function ServicesGrid() {
  const { open } = useLeadModal();
  const [expanded, setExpanded] = useState<string | null>(null);

  // One card, two behaviours. On desktop the whole card is a form trigger and
  // the copy is always visible. On mobile the list stays scannable — tapping a
  // row expands it in place, so twelve services fit in roughly two screens
  // instead of six.
  const handleCardClick = (title: string) => {
    const isDesktop = typeof window !== "undefined" && window.matchMedia(DESKTOP).matches;
    if (isDesktop) {
      open(title);
      return;
    }
    setExpanded((current) => (current === title ? null : title));
  };

  return (
    <section id="ecosystem" className="scroll-mt-28 bg-surface/40 px-5 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted sm:text-xs sm:tracking-[0.4em]">
            The 360&deg; Ecosystem
          </p>
          <h2 className="mt-3 font-display text-[1.6rem] leading-tight text-foreground sm:mt-4 sm:text-4xl">
            Digital Marketing Services That Drive Real Revenue
          </h2>
          <span
            aria-hidden
            className="mx-auto mt-4 block h-0.5 w-12 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
          />
          <p className="mt-4 text-sm text-muted sm:text-base">
            SEO, ads, social media, websites, video, and automation &mdash; everything your business
            needs to get found, get leads, and grow. One connected team, one accountable system.
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-accent-primary sm:hidden">
            Tap a service to read more
          </p>
        </Reveal>

        <div className="grid gap-2.5 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.title] ?? Sparkles;
            const isOpen = expanded === service.title;
            return (
              <Reveal key={service.title} delay={(index % 3) * 0.05}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass group h-full w-full overflow-hidden rounded-2xl text-left"
                >
                  <button
                    type="button"
                    onClick={() => handleCardClick(service.title)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center gap-3 p-4 text-left transition active:scale-[0.99] sm:block sm:p-6"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br transition group-hover:from-accent-primary group-hover:to-accent-secondary group-hover:text-white sm:h-12 sm:w-12 ${
                        isOpen
                          ? "from-accent-primary to-accent-secondary text-white"
                          : "from-accent-primary/15 to-accent-secondary/15 text-accent-primary"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1 sm:mt-4 sm:block">
                      <span className="block text-[15px] font-semibold leading-snug text-foreground sm:text-lg">
                        {service.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] uppercase tracking-[0.15em] text-accent-primary sm:hidden">
                        {service.tag}
                      </span>
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden
                      className={`shrink-0 text-muted transition-transform duration-300 sm:hidden ${
                        isOpen ? "rotate-180 text-accent-primary" : ""
                      }`}
                    />
                  </button>

                  {/* Desktop: copy is always part of the card. Mobile: it slides
                      open under the row that was tapped (below). */}
                  <div className="hidden sm:block sm:px-6 sm:pb-6">
                    <p className="text-sm text-muted">{service.copy}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-accent-primary">
                      {service.tag}
                      <span className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
                        &rarr;
                      </span>
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="overflow-hidden sm:hidden"
                      >
                        <div className="border-t border-border px-4 pb-4 pt-3">
                          <p className="text-sm leading-relaxed text-muted">{service.copy}</p>
                          <button
                            type="button"
                            onClick={() => open(service.title)}
                            className="mt-3 inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary px-5 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-glow transition active:scale-95"
                          >
                            Get a quote &rarr;
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
