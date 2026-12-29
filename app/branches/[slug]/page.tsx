import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { ContactSection } from "@/components/home/contact-section";
import { Faq } from "@/components/home/faq";
import { SectionHeading } from "@/components/home/section-heading";
import { LeadButton, WhatsAppLink } from "@/components/ui/cta";
import { Stars } from "@/components/ui/stars";
import { branchPages } from "@/content/branch-pages";
import { branches, telHref } from "@/content/branches";
import { reviews } from "@/content/reviews/reviews";
import { ownPages, serviceHref } from "@/content/services";
import { branchSchema } from "@/lib/branch-schema";
import { SITE_URL } from "@/lib/site";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => branchPages.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const page = branchPages.find((p) => p.slug === params.slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/branches/${page.slug}` }
  };
}

export default function BranchPage({ params }: Props) {
  const page = branchPages.find((p) => p.slug === params.slug);
  const branch = branches.find((b) => b.slug === params.slug);
  if (!page || !branch) notFound();

  const review = reviews.find((r) => r.name === page.review);
  const others = branches.filter((b) => b.slug !== branch.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      branchSchema(branch),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Branches", item: `${SITE_URL}/branches` },
          { "@type": "ListItem", position: 3, name: branch.name, item: `${SITE_URL}/branches/${branch.slug}` }
        ]
      }
    ]
  };

  return (
    <main className="shades">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="px-5 pb-9 pt-3 sm:px-6 sm:pb-16 sm:pt-8">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-[15px] font-medium text-muted">
              <li>
                <Link href="/branches" className="inline-flex min-h-[44px] items-center hover:text-foreground">
                  Branches
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight size={16} />
              </li>
              <li aria-current="page" className="text-foreground">
                {branch.name}
              </li>
            </ol>
          </nav>
          <div className="mt-1 grid gap-7 sm:mt-4 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
            <div>
              <h1 className="font-display text-[2.15rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[3.6rem]">
                {page.heading}
              </h1>
              <p className="mt-3.5 text-[17px] leading-relaxed text-muted sm:mt-6 sm:text-xl sm:leading-relaxed">{page.intro}</p>
              <div data-hides-cta className="mt-5 flex gap-2 sm:mt-8">
                <LeadButton branch={branch.name} className="min-w-0 flex-1 !px-3 sm:flex-none sm:!px-7" />
                <WhatsAppLink
                  message={`Hi DigitalHub360, I want to talk to your ${branch.name} office.`}
                  className="!px-4 tiny:!px-3 tiny:[&>svg]:hidden"
                />
              </div>
              <p className="mt-4 flex items-center gap-2 text-[15px] font-medium">
                <Stars size={17} /> 5-star rating on Google
              </p>
            </div>

            <div className="panel-work rounded-3xl p-3 sm:p-5">
              <div className="rounded-2xl bg-surface p-5 sm:p-8">
                <h2 className="font-display text-xl font-bold sm:text-2xl">Visit our {branch.name} office</h2>
                <address className="mt-4 flex gap-3 not-italic leading-relaxed sm:text-lg">
                  <MapPin size={20} aria-hidden className="mt-1 shrink-0 text-accent-tertiary" />
                  <span>
                    {branch.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    <span className="block">
                      {branch.locality}, {branch.city} {branch.postalCode}
                    </span>
                  </span>
                </address>
                {branch.hours && (
                  <p className="mt-3 flex gap-3 leading-relaxed sm:text-lg">
                    <Clock size={20} aria-hidden className="mt-1 shrink-0 text-accent-tertiary" />
                    <span>
                      {branch.hours.split(". ").map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                      <span className="block text-muted">Closed on Sunday</span>
                    </span>
                  </p>
                )}
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <a href={telHref(branch.phone)} className="btn btn-outline !px-3">
                    <Phone size={18} aria-hidden /> Call us
                  </a>
                  <a href={branch.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline !px-3">
                    <Navigation size={18} aria-hidden /> Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-9 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="How to reach us" />
          <ul className="rounded-3xl bg-surface px-5 py-2 sm:px-10 sm:py-6 lg:grid lg:grid-cols-3 lg:gap-x-10 lg:py-10">
            {page.reach.map((item) => (
              <li key={item.title} className="border-b border-border py-4 last:border-0 sm:py-6 lg:border-0 lg:py-0">
                <h3 className="font-display text-lg font-bold leading-snug sm:text-xl">{item.title}</h3>
                <p className="mt-0.5 leading-snug text-muted sm:mt-1 sm:text-lg">{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-9 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="What we can do for you">Pick one to see what you get and how we work.</SectionHeading>
          <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-4">
            {ownPages.map((service) => (
              <li key={service.slug}>
                <Link
                  href={serviceHref(service.slug)}
                  className="group flex h-full min-h-[64px] items-center gap-4 rounded-2xl bg-surface px-4 py-3.5 sm:px-6 sm:py-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug sm:text-lg">{service.title}</span>
                    <span className="mt-0.5 hidden text-muted sm:block">{service.line}</span>
                  </span>
                  <ArrowRight size={20} aria-hidden className="shrink-0 text-accent-tertiary transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {review && (
        <section className="px-5 py-9 sm:px-6 sm:py-14">
          <figure className="panel-rating mx-auto max-w-6xl rounded-3xl p-6 sm:p-12">
            <Stars size={20} className="text-[#001d52]" />
            <blockquote className="mt-3 max-w-4xl font-display text-[1.35rem] font-bold leading-snug tracking-[-0.01em] sm:mt-5 sm:text-[2.1rem]">
              &ldquo;{review.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 font-medium sm:mt-6 sm:text-lg">
              {review.name}, {review.business}
              <a
                href={review.url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] w-fit items-center text-base underline underline-offset-4"
              >
                Read the {branch.name} reviews on Google
              </a>
            </figcaption>
          </figure>
        </section>
      )}

      <section className="px-5 py-9 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="Areas near this office">{page.nearby.line}</SectionHeading>
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 sm:gap-x-12">
            {page.nearby.areas.map((area) => (
              <li key={area} className="border-t-2 border-foreground pb-5 pt-3 font-display text-lg font-bold leading-snug sm:pb-8 sm:text-2xl">
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-muted sm:text-lg">
            Our other offices:{" "}
            {others.map((other, index) => (
              <span key={other.slug}>
                {index > 0 && " and "}
                <Link
                  href={branchPages.some((p) => p.slug === other.slug) ? `/branches/${other.slug}` : "/branches"}
                  className="inline-block py-2 font-semibold text-accent-tertiary underline underline-offset-4"
                >
                  {other.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <Faq items={page.faqs} title={`Questions about our ${branch.name} office`} />
      <ContactSection branch={branch.name} />
    </main>
  );
}
