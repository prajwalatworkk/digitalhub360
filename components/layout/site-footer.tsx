import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { industryPages, serviceHref, services } from "@/content/services";
import { branchPages } from "@/content/branch-pages";
import { branches, formatAddress, primaryBranch } from "@/content/branches";

// Brand icons inlined from Feather Icons (MIT) — this lucide-react version
// ships no social/brand glyphs.
type IconProps = { size?: number; strokeWidth?: number };

const brandSvgProps = (size: number, strokeWidth: number) =>
  ({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }) as const;

function InstagramIcon({ size = 17, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...brandSvgProps(size, strokeWidth)}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ size = 17, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...brandSvgProps(size, strokeWidth)}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon({ size = 17, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...brandSvgProps(size, strokeWidth)}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function GoogleBusinessIcon({ size = 17, strokeWidth = 1.8 }: IconProps) {
  return <MapPin size={size} strokeWidth={strokeWidth} />;
}

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/digitalhub360.in", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/digitalhub360in/", Icon: LinkedinIcon },
  { label: "Facebook", href: "https://www.facebook.com/digitalhub360.in", Icon: FacebookIcon },
  {
    label: "Google Business",
    href: primaryBranch.gmbUrl ?? "/branches",
    Icon: GoogleBusinessIcon
  }
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Budget Calculator", href: "/roi-lab" },
  { label: "Our Software", href: "/products" },
  { label: "Blog", href: "/knowledge-hub" },
  { label: "Branches", href: "/branches" }
];

const footerServices = [
  "website-development",
  "app-development",
  "video-production",
  "reel-creation",
  "ai-video-ads",
  "social-media-marketing",
  "google-ads",
  "facebook-instagram-ads",
  "seo",
  "local-seo"
];
const serviceLinks = [...services.filter((service) => footerServices.includes(service.slug)), ...industryPages];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Data Deletion", href: "/data-deletion" }
];

export function SiteFooter() {
  return (
    <footer data-hides-cta className="panel-foot on-colour px-5 pb-8 pt-12 sm:px-6 sm:pt-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-10">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label="DigitalHub360 home" className="inline-block rounded-lg">
            <Image src="/logo-site-dark.png" alt="DigitalHub360" width={339} height={108} unoptimized className="h-12 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-[15px] text-white/80">
            Digital marketing agency in Bangalore for SEO, Google Ads, Meta ads, websites, AI videos and social media.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 text-white transition-colors hover:bg-white hover:text-[#001d52]"
              >
                <Icon size={17} strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-base font-semibold text-white">Explore</p>
          <ul className="mt-3 text-[15px] sm:mt-4">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="flex min-h-[44px] items-center text-white/80 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <p className="text-base font-semibold text-white">Services</p>
          <ul className="mt-3 text-[15px] sm:mt-4">
            {serviceLinks.map((service) => (
              <li key={service.slug}>
                <Link href={serviceHref(service.slug)} className="flex min-h-[44px] items-center py-1.5 leading-snug text-white/80 transition-colors hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-2 lg:col-span-1">
          <p className="text-base font-semibold text-white">Get in touch</p>
          <ul className="mt-2 text-[15px] sm:mt-4 sm:space-y-3.5">
            <li>
              <a
                href="mailto:info@digitalhub360.in"
                className="flex min-h-[44px] items-center gap-3 text-white/80 transition-colors hover:text-white"
              >
                <Mail size={16} className="shrink-0 text-key" /> info@digitalhub360.in
              </a>
            </li>
            <li>
              <a
                href="tel:+917892218476"
                className="flex min-h-[44px] items-center gap-3 text-white/80 transition-colors hover:text-white"
              >
                <Phone size={16} className="shrink-0 text-key" /> +91 78922 18476
              </a>
            </li>
            <li className="sm:hidden">
              <Link href="/branches" className="flex min-h-[44px] items-center gap-3 text-white/80">
                <MapPin size={16} className="shrink-0 text-key" />
                {branches.map((branch) => branch.name).join(", ")}
              </Link>
            </li>
            {branches.map((branch) => (
              <li key={branch.slug} className="hidden gap-3 sm:flex text-white/80">
                <MapPin size={16} className="mt-0.5 shrink-0 text-key" />
                <span>
                  {branchPages.some((page) => page.slug === branch.slug) ? (
                    <Link href={`/branches/${branch.slug}`} className="font-medium text-white hover:underline">
                      {branch.name}
                    </Link>
                  ) : (
                    <span className="font-medium text-white">{branch.name}</span>
                  )}
                  <br />
                  <span className="text-sm leading-relaxed text-white/70">
                    {formatAddress(branch)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-7 max-w-6xl border-t border-white/20 pt-5 sm:mt-12 sm:pt-6">
        <nav
          aria-label="Legal"
          className="flex flex-wrap items-center gap-x-5 text-sm"
        >
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex min-h-[44px] items-center text-white/75 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-white/70">
          <p>© {new Date().getFullYear()} DigitalHub360. All rights reserved.</p>
          <p>Made in Bangalore</p>
        </div>
      </div>
    </footer>
  );
}
