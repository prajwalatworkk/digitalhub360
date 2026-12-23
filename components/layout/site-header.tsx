"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "ROI Lab", href: "/roi-lab" },
  { label: "SaaS Products", href: "/products" },
  { label: "Knowledge Hub", href: "/knowledge-hub" },
  { label: "Branches", href: "/branches" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const resolveHref = (href: string) => (pathname === "/" ? href.replace("/#", "#") : href);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // The drawer is a full-height overlay on phones; lock the page behind it so
  // a stray scroll doesn't move the content underneath.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Close on navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-semibold text-foreground sm:gap-3"
        >
          <Image
            src="/logo-transparent.png"
            alt="DigitalHub360 logo"
            width={40}
            height={40}
            priority
            className="rounded-xl p-0.5 dark:bg-white"
          />
          <span className="hidden sm:inline">DigitalHub360</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={resolveHref(link.href)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`relative transition hover:text-accent-primary ${
                isActive(link.href) ? "text-foreground" : ""
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            className="rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
            href={resolveHref("/#contact")}
          >
            Book Strategy
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="tel:+917892218476"
            aria-label="Call DigitalHub360"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-accent-primary transition active:scale-95"
          >
            <Phone size={17} strokeWidth={2} />
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/80 transition active:scale-95"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto px-5 pb-5 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={resolveHref(link.href)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex min-h-[48px] items-center justify-between border-b border-border/60 text-[15px] transition active:scale-[0.99] ${
                    isActive(link.href) ? "font-semibold text-accent-primary" : "text-foreground/80"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                  <span aria-hidden className="text-muted">
                    &rsaquo;
                  </span>
                </Link>
              ))}
              <Link
                className="mt-4 flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary px-5 text-sm font-semibold text-white shadow-glow transition active:scale-95"
                href={resolveHref("/#contact")}
                onClick={() => setMenuOpen(false)}
              >
                Book Free Strategy Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
