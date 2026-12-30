"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, type ComponentProps } from "react";

/** Colours the phone browser's own bar to match the page (--bg in globals.css). */
function BrowserBar() {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", resolvedTheme === "dark" ? "#1f2638" : "#ffffff");
  }, [resolvedTheme, pathname]);
  return null;
}

export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>
      <BrowserBar />
      {children}
    </NextThemesProvider>;
}
