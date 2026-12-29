import type { Metadata } from "next";
import {
  AppWindow, Bot, Brush, ChartNoAxesColumn, Clapperboard, Film, Globe, Image as ImageIcon, MapPin, MessageCircle,
  ArrowRight, Search, Share2, ShoppingBag, Smartphone, Target, Users, type LucideIcon
} from "lucide-react";
import { ContactSection } from "@/components/home/contact-section";
import Link from "next/link";
import { ServiceNav } from "@/components/services/service-nav";
import { ServiceSection } from "@/components/services/service-section";
import { industryPages, serviceHref, services } from "@/content/services";

export const metadata: Metadata = {
  title: "Digital Marketing Services in Bangalore",
  description:
    "Website development, app development, video production, reel creation, AI video ads, Google Ads, Facebook and Instagram ads, SEO, branding and social media marketing in Bangalore.",
  alternates: { canonical: "/services" }
};

const icons: Record<string, LucideIcon> = {
  "website-development": Globe,
  "app-development": Smartphone,
  "ecommerce-website": ShoppingBag,
  "video-production": Clapperboard,
  "reel-creation": Film,
  "ai-video-ads": Bot,
  "creative-design": ImageIcon,
  branding: Brush,
  "social-media-marketing": Share2,
  "google-ads": Target,
  "facebook-instagram-ads": AppWindow,
  seo: ChartNoAxesColumn,
  "local-seo": MapPin,
  "whatsapp-marketing": MessageCircle,
  "automation-crm": Users
};

export default function ServicesPage() {
  return (
    <main className="shades shades-services">
      <div className="mx-auto max-w-6xl px-5 pt-7 text-center sm:px-6 sm:pt-14">
        <h1 className="font-display text-[1.9rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[3.4rem]">
          Digital marketing services in Bangalore
        </h1>
        <p className="mt-2.5 text-muted sm:mt-4 sm:text-xl">Tap what you need.</p>
        <ul className="mt-5 grid grid-cols-2 gap-2 text-left sm:mt-9 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3">
          {services.map((service, i) => {
            const Icon = icons[service.slug] ?? Search;
            return (
              <li key={service.slug} className={i === services.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
                <a
                  href={`#${service.slug}`}
                  className="flex min-h-[48px] items-center gap-2.5 rounded-xl bg-surface px-3 text-[15px] font-semibold leading-tight shadow-[0_2px_10px_var(--shadow-glow)] transition-transform hover:-translate-y-0.5 tiny:gap-2 tiny:px-2.5 tiny:text-sm sm:min-h-[60px] sm:px-4"
                >
                  <Icon size={19} aria-hidden className="shrink-0 text-accent-tertiary" />
                  {service.short}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-5 pb-14 sm:mt-16 sm:px-6 sm:pb-24 lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-8">
        <ServiceNav />
        <div className="mt-4 grid gap-5 sm:gap-8 lg:mt-0">
          {services.map((service) => (
            <ServiceSection key={service.slug} service={service} />
          ))}
          {industryPages.map((page) => (
            <Link
              key={page.slug}
              href={serviceHref(page.slug)}
              className="flex min-h-[72px] items-center gap-4 rounded-3xl bg-surface p-5 sm:p-7 lg:p-9"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-display text-xl font-bold leading-snug sm:text-2xl">{page.title}</span>
                <span className="mt-1 block leading-snug text-muted sm:text-lg">{page.line}</span>
              </span>
              <ArrowRight size={22} aria-hidden className="shrink-0 text-accent-tertiary" />
            </Link>
          ))}
        </div>
      </div>
      <ContactSection />
    </main>
  );
}
