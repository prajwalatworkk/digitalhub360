"use client";

import { useEffect } from "react";
import Script from "next/script";
import { track } from "@/lib/track";

/** Google Analytics, plus a count of every call and WhatsApp tap on the site. */
export function Analytics({ id }: { id: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("https://wa.me/")) track("whatsapp_click");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script id="ga-init">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${id}");`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
    </>
  );
}
