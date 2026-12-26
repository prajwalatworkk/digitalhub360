import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceHref, services } from "@/content/services";
import { ServiceVisual } from "@/components/services/visuals";
import { SectionHeading } from "./section-heading";

// Shown on the home page. The phone-only one keeps the two-column grid full. `wide` ones take two columns on laptops and a full row on phones.
const featured: { slug: string; wide?: boolean; phoneOnly?: boolean }[] = [
  { slug: "website-development", wide: true },
  { slug: "reel-creation" },
  { slug: "google-ads" },
  { slug: "social-media-marketing" },
  { slug: "app-development" },
  { slug: "local-seo" },
  { slug: "creative-design", phoneOnly: true },
  { slug: "ai-video-ads", wide: true }
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 px-5 py-9 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading title="What can we do for you?">Tap a service to see what you get.</SectionHeading>
          <Link href="/services" className="btn btn-outline mb-9 !hidden shrink-0 lg:!inline-flex">
            See all {services.length} services
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5">
          {featured.map(({ slug, wide, phoneOnly }) => {
            const service = services.find((s) => s.slug === slug)!;
            return (
              <li key={slug} className={wide ? "col-span-2" : phoneOnly ? "lg:hidden" : ""}>
                <Link
                  href={serviceHref(slug)}
                  className={`tile group flex h-full flex-col overflow-hidden rounded-3xl bg-surface ${wide ? "tile-wide" : ""}`}
                >
                  <ServiceVisual slug={slug} group={service.group} />
                  <span className="flex flex-1 items-center gap-2 px-3.5 py-3.5 sm:gap-4 sm:p-6">
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.05rem] font-bold leading-tight tracking-[-0.01em] sm:text-2xl">
                        <span className={wide ? "hidden" : "sm:hidden"}>{service.short}</span>
                        <span className={wide ? "" : "hidden sm:inline"}>{service.title}</span>
                      </span>
                      <span className={`mt-1 text-[15px] leading-snug text-muted sm:mt-1.5 sm:block sm:text-base ${wide ? "block" : "hidden"}`}>
                        {service.line}
                      </span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft text-accent-tertiary transition-colors group-hover:bg-brand group-hover:text-white sm:h-11 sm:w-11">
                      <ArrowRight size={18} aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/services" className="btn btn-outline mt-4 w-full lg:!hidden">
          See all {services.length} services
        </Link>
      </div>
    </section>
  );
}
