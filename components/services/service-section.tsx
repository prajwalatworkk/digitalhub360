import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { serviceHref, type ServiceItem } from "@/content/services";
import { LeadButton, WhatsAppLink } from "@/components/ui/cta";
import { credits, ServiceVisual } from "./visuals";

/** One service, one section. Fits on one phone screen between the bars. */
export function ServiceSection({ service }: { service: ServiceItem }) {
  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="scroll-mt-[8rem] overflow-hidden rounded-3xl bg-surface shadow-[0_8px_30px_var(--shadow-glow)] lg:grid lg:scroll-mt-24 lg:grid-cols-2"
    >
      <div className="lg:order-2">
        <ServiceVisual slug={service.slug} group={service.group} />
      </div>
      <div className={`flex flex-col justify-center p-4 sm:p-7 lg:p-9 ${service.page ? "pb-0" : "pb-3"}`}>
        <h2
          id={`${service.slug}-title`}
          className="font-display text-[1.5rem] font-bold leading-tight tracking-[-0.02em] sm:text-3xl"
        >
          {service.title}
        </h2>
        <p className="mt-1.5 leading-snug text-muted sm:mt-3 sm:text-lg">{service.line}</p>
        <ul className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-2.5">
          {service.points.map((point) => (
            <li key={point} className="flex gap-2.5 leading-snug">
              <Check size={19} strokeWidth={2.6} aria-hidden className="mt-0.5 shrink-0 text-accent-tertiary" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-2 sm:mt-7">
          <LeadButton service={service.title} className="min-w-0 flex-1 !px-3 sm:flex-none sm:!px-7">
            Ask for a price
          </LeadButton>
          <WhatsAppLink
            message={`Hi DigitalHub360, I want to know about ${service.title}.`}
            className="!px-4 tiny:!px-3 tiny:[&>svg]:hidden"
          />
        </div>
        {service.page && (
          <Link
            href={serviceHref(service.slug)}
            className="inline-flex min-h-[44px] items-center gap-1 self-start font-semibold text-accent-tertiary sm:mt-3"
          >
            More about {service.short} <ChevronRight size={18} aria-hidden />
          </Link>
        )}
        {credits[service.slug] && (
          <p className={`text-[13px] leading-snug text-muted sm:text-sm ${service.page ? "hidden sm:mt-1 sm:block" : "mt-2 sm:mt-5"}`}>
            Made for {credits[service.slug]}
          </p>
        )}
      </div>
    </section>
  );
}
