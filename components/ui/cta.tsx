"use client";

import type { ReactNode } from "react";
import { useLeadModal } from "@/components/layout/lead-modal";

export const CTA_LABEL = "Get my growth plan";
export const PHONE_HREF = "tel:+917892218476";
export const PHONE_TEXT = "+91 78922 18476";
export const whatsappHref = (message: string) => `https://wa.me/917892218476?text=${encodeURIComponent(message)}`;
export const WHATSAPP_HREF = whatsappHref("Hi DigitalHub360, I want a growth plan for my business.");

/** The one main action on the site. Always yellow, always these words. */
export function LeadButton({
  service,
  branch,
  className = "",
  children = CTA_LABEL
}: {
  service?: string;
  branch?: string;
  className?: string;
  children?: ReactNode;
}) {
  const { open } = useLeadModal();
  return (
    <button type="button" onClick={() => open(service, branch)} className={`btn btn-cta ${className}`}>
      {children}
    </button>
  );
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.3.18-1.42-.07-.12-.27-.2-.57-.34zM12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.71.97 1-3.62-.24-.37a9.8 9.8 0 1 1 8.32 4.6zm8.35-18.15A11.73 11.73 0 0 0 12.05.2C5.53.2.22 5.5.22 12.02c0 2.09.55 4.12 1.58 5.92L.12 24l6.2-1.63a11.8 11.8 0 0 0 5.72 1.46h.01c6.52 0 11.83-5.3 11.83-11.82a11.75 11.75 0 0 0-3.48-8.36z" />
    </svg>
  );
}

export function WhatsAppLink({
  className = "",
  message,
  children = "WhatsApp"
}: {
  className?: string;
  message?: string;
  children?: ReactNode;
}) {
  return (
    <a href={message ? whatsappHref(message) : WHATSAPP_HREF} target="_blank" rel="noreferrer" className={`btn btn-whatsapp ${className}`}>
      <WhatsAppIcon /> {children}
    </a>
  );
}
