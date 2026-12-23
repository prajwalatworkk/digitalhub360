import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { faqs } from "@/content/home/faqs";
import { SectionHeading } from "./section-heading";

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer }
  }))
};

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 bg-soft px-5 py-11 sm:px-6 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-12">
        <SectionHeading title="Questions people ask us">Tap a question to see the answer.</SectionHeading>
        <div className="grid gap-2.5">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq rounded-xl border border-border bg-surface">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center gap-4 px-4 py-3 text-[17px] font-semibold leading-snug sm:px-5">
                <span className="min-w-0 flex-1">{faq.question}</span>
                <Plus size={22} aria-hidden className="faq-icon shrink-0 text-accent-tertiary" />
              </summary>
              <div className="px-4 pb-5 sm:px-5">
                <p className="text-muted">{faq.answer}</p>
                {faq.link && (
                  <Link
                    href={faq.link.href}
                    className="mt-2 inline-flex min-h-[44px] items-center gap-1 font-semibold text-accent-tertiary"
                  >
                    {faq.link.label} <ChevronRight size={18} />
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
