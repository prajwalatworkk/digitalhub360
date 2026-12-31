import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { ContactSection } from "@/components/home/contact-section";
import { Faq } from "@/components/home/faq";
import { SectionHeading } from "@/components/home/section-heading";
import { ServiceVisual } from "@/components/services/visuals";
import { LeadButton, WhatsAppLink } from "@/components/ui/cta";
import { SnapRow } from "@/components/ui/snap-row";
import { Stars } from "@/components/ui/stars";
import { LazyVideo } from "@/components/video/lazy-video";
import { adShowcase } from "@/content/ads/showcase";
import { branches, primaryBranch, telHref } from "@/content/branches";
import { products } from "@/content/products";
import { reviews } from "@/content/reviews/reviews";
import { servicePages, type ServicePageContent } from "@/content/service-pages";
import { ownPages, serviceHref, services } from "@/content/services";
import { SITE_URL } from "@/lib/site";

type Props = { params: { slug: string } };

// Only the services written in content/service-pages.ts have a page; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const page = servicePages.find((p) => p.slug === params.slug);
  if (!page) return {};
  return {
    // Long titles go out without the brand name, so Google does not cut them.
    title: page.metaTitle.length > 45 ? { absolute: page.metaTitle } : page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/services/${page.slug}` }
  };
}

// Real client work only.
const sites = [
  { src: "/work/site-sattva.webp", name: "Sattva Saara" },
  { src: "/work/site-xcellent.webp", name: "Xcellent Chairs" },
  { src: "/work/site-espoir.webp", name: "Espoir" }
];
const designs = [
  { src: "/creatives/img-3565.jpg", name: "SPNS Furniture" },
  { src: "/creatives/img-3569.jpg", name: "Shrego" },
  { src: "/creatives/pets-unlimited-ad-creatives-1.jpg", name: "Pets Unlimited" },
  { src: "/creatives/img-3560.jpg", name: "Zaveri Bros" },
  { src: "/creatives/img-3562.jpg", name: "Vanatva" },
  { src: "/creatives/img-3564.jpg", name: "Incept Living" },
  { src: "/creatives/img-3561.jpg", name: "Hanket" },
  { src: "/creatives/creative-4.jpg", name: "Astro Siddhi" }
];
/** The clients a page asks for, in its own order; otherwise the first few. */
const pick = <T,>(items: T[], nameOf: (item: T) => string, only?: string[], count = 4) =>
  only
    ? only.map((name) => items.find((item) => nameOf(item) === name)).filter((item): item is T => !!item)
    : items.slice(0, count);

function WorkRow({ work }: { work: NonNullable<ServicePageContent["work"]> }) {
  const pictures = pick(work.kind === "sites" ? sites : designs, (item) => item.name, work.only);
  const videos = pick(adShowcase, (item) => item.brand, work.only, adShowcase.length);
  const tools = pick(products, (item) => item.name, work.only);
  const few = work.kind === "videos" && videos.length < 3;
  return (
    <section className="sm:px-4">
      <div className="panel-work mx-auto max-w-[88rem] px-5 py-11 sm:rounded-[2.5rem] sm:px-6 sm:py-20">
        <div className={`mx-auto max-w-6xl ${few ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-16" : ""}`}>
          <SectionHeading title={work.title}>{work.line}</SectionHeading>
          {work.kind === "software" ? (
            <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <a
                    href={`https://${tool.domain}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-full items-center gap-4 rounded-2xl bg-surface p-4 sm:flex-col sm:items-start sm:p-7"
                  >
                    {tool.logo && (
                      <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white sm:h-16 sm:w-16">
                        <Image src={tool.logo} alt="" fill sizes="64px" className="object-contain p-1" />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block font-display text-lg font-bold leading-snug sm:text-2xl">{tool.name}</span>
                      <span className="mt-0.5 block leading-snug text-muted sm:mt-1.5 sm:text-lg">{tool.tagline}</span>
                      <span className="mt-1.5 block break-words font-semibold text-accent-tertiary underline underline-offset-4 sm:mt-3">
                        {tool.domain}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : few ? (
            <ul className="grid max-w-[560px] grid-cols-2 gap-3 sm:gap-5">
              {videos.map((item) => (
                <li key={item.id}>
                  <LazyVideo item={item} />
                </li>
              ))}
            </ul>
          ) : work.kind === "videos" ? (
            <SnapRow
              label={work.title}
              className="lg:gap-4"
              itemClassName="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-5rem)/6)]"
            >
              {videos.map((item) => (
                <LazyVideo key={item.id} item={item} />
              ))}
            </SnapRow>
          ) : (
            <ul className={`grid gap-3 sm:gap-6 ${work.kind === "sites" ? "grid-cols-3" : "grid-cols-2 lg:grid-cols-4"}`}>
              {pictures.map((picture) => (
                <li key={picture.src}>
                  <span
                    className={`relative block overflow-hidden rounded-xl bg-white shadow-[0_12px_28px_rgba(16,32,96,0.18)] sm:rounded-2xl ${
                      work.kind === "sites" ? "aspect-[412/845] sm:aspect-[3/4]" : "aspect-[4/5]"
                    }`}
                  >
                    <Image
                      src={picture.src}
                      alt={work.kind === "sites" ? `Website built for ${picture.name}` : `Ad designed for ${picture.name}`}
                      fill
                      sizes="(min-width: 640px) 370px, 45vw"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="mt-2.5 block text-[15px] font-semibold leading-snug sm:text-base">{picture.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ServicePage({ params }: Props) {
  const page = servicePages.find((p) => p.slug === params.slug);
  const service = ownPages.find((s) => s.slug === params.slug);
  if (!page || !service) notFound();

  const url = `${SITE_URL}/services/${page.slug}`;
  const review = reviews.find((r) => r.name === page.review);
  const others = ownPages.filter((s) => s.slug !== page.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.heading,
        serviceType: service.title,
        description: page.metaDescription,
        url,
        areaServed: { "@type": "City", name: "Bengaluru" },
        provider: {
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/branches#${primaryBranch.slug}`,
          name: "DigitalHub360",
          url: SITE_URL,
          telephone: telHref(primaryBranch.phone).replace("tel:", ""),
          address: {
            "@type": "PostalAddress",
            streetAddress: primaryBranch.addressLines.join(", "),
            addressLocality: primaryBranch.city,
            addressRegion: primaryBranch.state,
            postalCode: primaryBranch.postalCode,
            addressCountry: "IN"
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url }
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
                <Link href="/services" className="inline-flex min-h-[44px] items-center hover:text-foreground">
                  Services
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight size={16} />
              </li>
              <li aria-current="page" className="text-foreground">
                {service.short}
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
                <LeadButton service={service.title} className="min-w-0 flex-1 !px-3 sm:flex-none sm:!px-7" />
                <WhatsAppLink
                  message={`Hi DigitalHub360, I want to know about ${service.title}.`}
                  className="!px-4 tiny:!px-3 tiny:[&>svg]:hidden"
                />
              </div>
              <p className="mt-4 flex items-center gap-2 text-[15px] font-medium">
                <Stars size={17} /> 5-star rating on Google
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl">
              <ServiceVisual slug={service.slug} group={service.group} />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-9 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title="What you get" />
          <ul className="grid gap-x-12 rounded-3xl bg-surface px-5 py-2 sm:grid-cols-2 sm:px-10 sm:py-6">
            {page.includes.map((item) => (
              <li
                key={item.title}
                className="flex gap-3.5 border-b border-border py-4 last:border-0 sm:py-6 sm:[&:nth-last-child(2)]:border-0"
              >
                <Check size={22} strokeWidth={2.6} aria-hidden className="mt-0.5 shrink-0 text-accent-tertiary" />
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug sm:text-xl">{item.title}</h3>
                  <p className="mt-0.5 leading-snug text-muted sm:mt-1">{item.copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.work && <WorkRow work={page.work} />}

      <section className="px-5 py-9 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title={page.kinds.title}>
            Across Bengaluru, from our{" "}
            <Link href="/branches" className="font-semibold underline underline-offset-4">
              offices in {branches.map((branch) => branch.name).join(", ").replace(/, ([^,]*)$/, " and $1")}
            </Link>
            .
          </SectionHeading>
          <ul className="grid gap-x-12 gap-y-6 sm:grid-cols-2 sm:gap-y-10">
            {page.kinds.items.map((item) => (
              <li key={item.title} className="border-t-2 border-foreground pt-3.5 sm:pt-5">
                <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">{item.title}</h3>
                <p className="mt-1 leading-snug text-muted sm:mt-2 sm:text-lg">{item.copy}</p>
                {item.link && (
                  <Link
                    href={serviceHref(item.link.slug)}
                    className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-accent-tertiary underline underline-offset-4"
                  >
                    {item.link.label} <ChevronRight size={18} aria-hidden />
                  </Link>
                )}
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
              {review.business && review.business !== review.name ? `${review.name}, ${review.business}` : review.name}
              <a
                href={review.url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] w-fit items-center text-base underline underline-offset-4"
              >
                Read our reviews on Google
              </a>
            </figcaption>
          </figure>
        </section>
      )}

      <section className="px-5 py-9 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title="How we work" />
            <ol className="space-y-5 sm:space-y-7">
              {page.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold leading-snug sm:text-xl">{step.title}</h3>
                    <p className="mt-0.5 text-muted">{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading title={page.fitTitle} />
            <div className="rounded-3xl bg-surface p-5 sm:p-8">
              <h3 className="font-display text-lg font-bold sm:text-xl">Yes, if</h3>
              <ul className="mt-3 space-y-2.5">
                {page.goodFor.map((line) => (
                  <li key={line} className="flex gap-2.5 leading-snug sm:text-lg">
                    <Check size={20} strokeWidth={2.6} aria-hidden className="mt-0.5 shrink-0 text-accent-tertiary" />
                    {line}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 border-t border-border pt-5 font-display text-lg font-bold sm:text-xl">
                Start somewhere else, if
              </h3>
              <ul className="mt-2 space-y-2">
                {page.notYet.map((item) => (
                  <li key={item.copy} className="leading-snug sm:text-lg">
                    {item.copy}
                    <Link
                      href={serviceHref(item.link.slug)}
                      className="flex min-h-[44px] items-center gap-1 text-base font-semibold text-accent-tertiary underline underline-offset-4"
                    >
                      {item.link.label} <ChevronRight size={18} aria-hidden className="shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Faq items={page.faqs} title={`Questions about ${page.topic}`} />

      <section className="px-5 pb-12 pt-3 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] sm:text-3xl">Other services</h2>
          <ul className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={serviceHref(other.slug)}
                  className="group flex h-full min-h-[64px] items-center gap-4 rounded-2xl bg-surface px-4 py-3.5 sm:px-6 sm:py-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug sm:text-lg">{other.title}</span>
                    <span className="mt-0.5 hidden text-muted sm:block">{other.line}</span>
                  </span>
                  <ArrowRight size={20} aria-hidden className="shrink-0 text-accent-tertiary transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="btn btn-outline mt-4 w-full sm:mt-6 sm:w-auto">
            See all {services.length} services
          </Link>
        </div>
      </section>

      <ContactSection service={service.title} />
    </main>
  );
}
