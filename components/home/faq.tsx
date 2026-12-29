import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { faqs, type Faq as FaqItem } from "@/content/home/faqs";
import { SectionHeading } from "./section-heading";

export function Faq({
  items = faqs,
  title = "Questions you may have"
}: {
  items?: FaqItem[];
  title?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return (
    <section id="faq" className="scroll-mt-16 px-5 py-9 sm:px-6 sm:pb-24 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-6xl rounded-3xl bg-surface p-5 sm:p-10 lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-12 lg:p-14">
        <SectionHeading title={title}>Straight answers, before you call us.</SectionHeading>
        <div className="self-start">
          {items.map((faq) => (
            <details key={faq.question} className="faq border-b border-border last:border-0">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center gap-4 py-3.5 text-[17px] font-semibold leading-snug sm:text-lg">
                <span className="min-w-0 flex-1">
                  {/* Keeps "e-commerce" from breaking after the "e-". */}
                  {faq.question.split(/(e-commerce)/i).map((part, i) =>
                    i % 2 ? (
                      <span key={i} className="whitespace-nowrap">
                        {part}
                      </span>
                    ) : (
                      part
                    )
                  )}
                </span>
                <Plus size={22} aria-hidden className="faq-icon shrink-0 text-accent-tertiary" />
              </summary>
              <div className="pb-5">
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
