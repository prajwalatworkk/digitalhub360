"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, Phone, X } from "lucide-react";
import { LeadButton, PHONE_HREF, PHONE_TEXT, WhatsAppLink } from "@/components/ui/cta";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Budget Calculator", href: "/roi-lab" },
  { label: "Our Software", href: "/products" },
  { label: "Blog", href: "/knowledge-hub" },
  { label: "Branches", href: "/branches" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  // At the top of the home page the header is part of the hero; after that it is a white bar.
  const blended = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 12);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // The drawer is a full-height overlay on phones; lock the page behind it so
  // a stray scroll doesn't move the content underneath.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Turning a tablet sideways hides the drawer, so close it: otherwise the page stays locked.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    const onKey = (event: KeyboardEvent) => {
      // While the enquiry form is open on top, Escape belongs to the form.
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    wide.addEventListener("change", onWide);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      wide.removeEventListener("change", onWide);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close on navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const iconButton =
    "flex h-11 w-11 items-center justify-center rounded-xl text-foreground transition active:scale-95";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${
        blended ? "border-transparent bg-transparent" : "border-border bg-background"
      }`}
    >
      <div className="px-5 sm:px-6">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="DigitalHub360 home"
            className="shrink-0 rounded-lg"
          >
            <Image
              src="/logo-site.png"
              alt="DigitalHub360"
              width={339}
              height={108}
              priority
              unoptimized
              className="h-[42px] w-auto dark:hidden"
            />
            <Image
              src="/logo-site-dark.png"
              alt="DigitalHub360"
              width={339}
              height={108}
              loading="lazy"
              unoptimized
              className="hidden h-[42px] w-auto dark:block"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-5 text-[15px] font-medium lg:flex xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`border-b-2 py-1 transition-colors hover:text-foreground ${
                  isActive(link.href) ? "border-accent-primary text-foreground" : "border-transparent text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            {/* The hero already shows the main button, so up there the header offers the phone number instead. */}
            {blended ? (
              <a href={PHONE_HREF} className="flex h-11 w-[164px] items-center justify-end gap-2 text-[15px] font-semibold">
                <Phone size={17} /> {PHONE_TEXT}
              </a>
            ) : (
              <LeadButton className="!min-h-[44px] w-[164px] !px-0 !text-[15px]" />
            )}
          </div>

          <div className="-mr-2.5 flex items-center gap-1 lg:hidden">
            <a
              href={PHONE_HREF}
              aria-label="Call DigitalHub360"
              className={iconButton}
            >
              <Phone size={22} />
            </a>
            <button
              ref={menuButton}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={iconButton}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="menu-in h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-background px-5 pb-8 pt-2 lg:hidden"
        >
          <nav aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex min-h-[56px] items-center justify-between border-b border-border text-lg ${
                  isActive(link.href) ? "font-semibold text-accent-primary" : "font-medium text-foreground"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <ChevronRight size={18} aria-hidden className="text-muted" />
              </Link>
            ))}
          </nav>
          <div className="mt-6 grid grid-cols-2 gap-2">
            <LeadButton className="col-span-2" />
            <WhatsAppLink />
            <a href={PHONE_HREF} className="btn btn-outline">
              <Phone size={18} /> Call us
            </a>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="font-medium">Dark mode</span>
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
