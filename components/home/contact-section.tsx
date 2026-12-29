import Link from "next/link";
import { ChevronRight, MapPin, Phone } from "lucide-react";
import { branches } from "@/content/branches";
import { PHONE_HREF, PHONE_TEXT, WhatsAppLink } from "@/components/ui/cta";
import { HeroLeadForm } from "./hero-lead-form";
import { SectionHeading } from "./section-heading";

const steps = [
  { title: "You tell us your goal", copy: "Fill the form or send a WhatsApp message." },
  { title: "We call you", copy: "Within one working day, to understand your business." },
  { title: "You get a plan", copy: "What to do first and where to spend your money. Then you decide." }
];

/** `service` or `branch` fills in the form and the WhatsApp message on their own pages. */
export function ContactSection({ service, branch }: { service?: string; branch?: string }) {
  return (
    <section id="contact" data-hides-cta className="panel-close scroll-mt-16 px-5 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1fr_1fr] lg:gap-x-12">
        <div className="lg:col-start-1 lg:row-start-1">
          <SectionHeading title="Tell us about your business" className="!mb-5">
            We will call you, understand what you need, and tell you what to do first.
          </SectionHeading>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <HeroLeadForm defaultService={service} branchName={branch} />
        </div>
        <div className="mt-8 lg:col-start-1 lg:row-start-2 lg:mt-4">
          <div className="grid grid-cols-2 gap-2 lg:max-w-md">
            <a href={PHONE_HREF} className="btn btn-whatsapp">
              <Phone size={18} /> <span className="sm:hidden">Call us</span>
              <span className="hidden sm:inline">{PHONE_TEXT}</span>
            </a>
            <WhatsAppLink
              message={
                service
                  ? `Hi DigitalHub360, I want to know about ${service}.`
                  : branch && `Hi DigitalHub360, I want to talk to your ${branch} office.`
              }
              className="tiny:!px-3"
            >
              WhatsApp
            </WhatsAppLink>
          </div>
          <h3 className="mt-9 text-xl font-bold">What happens next</h3>
          <ol className="mt-3 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">
                  {index + 1}
                </span>
                <span>
                  <span className="block text-[17px] font-semibold leading-snug">{step.title}</span>
                  <span className="mt-0.5 block text-muted">{step.copy}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link
            href="/branches"
            className="mt-7 flex min-h-[60px] items-center gap-3 rounded-xl border-[1.5px] border-[var(--field-border)] bg-surface px-4 py-3 transition-colors hover:border-foreground"
          >
            <MapPin size={20} className="shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold leading-snug">Visit our {branches.length} Bengaluru offices</span>
              <span className="block text-[15px] text-muted">{branches.map((b) => b.name).join(", ")}</span>
            </span>
            <ChevronRight size={20} className="shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
