"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LeadButton, PHONE_HREF, WHATSAPP_HREF, WhatsAppIcon, whatsappHref } from "@/components/ui/cta";
import { branches } from "@/content/branches";
import { ownPages } from "@/content/services";

/**
 * Phone-only action bar, docked full width at the bottom. It stays away while
 * the page already shows the same buttons (first screen, contact form, footer).
 */
export function MobileCtaBar() {
  const pathname = usePathname();
  const service = ownPages.find(({ slug }) => pathname === `/services/${slug}`)?.title;
  const branch = branches.find(({ slug }) => pathname === `/branches/${slug}`)?.name;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = new Set<Element>();
    const blockers = document.querySelectorAll("[data-hides-cta]");
    let past = false;
    const update = () => setVisible(past && seen.size === 0);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)));
      update();
    });
    blockers.forEach((el) => observer.observe(el));
    const onScroll = () => {
      const next = window.scrollY > 320;
      if (next === past) return;
      past = next;
      update();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <div
      inert={visible ? undefined : ("" as unknown as boolean)}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] after:absolute after:inset-x-0 after:top-full after:h-24 after:bg-background sideways:hidden lg:hidden ${
        visible ? "translate-y-0" : "translate-y-[calc(100%+7rem)]"
      }`}
    >
      <div className="mx-auto flex max-w-xl gap-2">
        <a href={PHONE_HREF} aria-label="Call DigitalHub360" className="btn btn-outline w-14 shrink-0 !px-0">
          <Phone size={20} />
        </a>
        <a
          href={
            service
              ? whatsappHref(`Hi DigitalHub360, I want to know about ${service}.`)
              : branch
                ? whatsappHref(`Hi DigitalHub360, I want to talk to your ${branch} office.`)
                : WHATSAPP_HREF
          }
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp DigitalHub360"
          className="btn btn-whatsapp w-14 shrink-0 !px-0"
        >
          <WhatsAppIcon size={22} />
        </a>
        <LeadButton service={service} branch={branch} className="min-w-0 flex-1" />
      </div>
    </div>
  );
}
