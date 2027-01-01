import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Figtree, Manrope } from "next/font/google";
import { Analytics } from "@/components/layout/analytics";
import { RememberSource } from "@/components/layout/remember-source";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { LeadModalProvider } from "@/components/layout/lead-modal";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SITE_URL } from "@/lib/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-heading" });

// Only the live site counts visitors; local and preview builds stay out of the numbers.
const GA_ID = process.env.VERCEL_ENV === "production" ? process.env.NEXT_PUBLIC_GA_ID : undefined;

export const viewport: Viewport = {
  themeColor: "#ffffff"
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digital Marketing Agency in Bangalore | SEO, Ads, Websites | DigitalHub360",
    template: "%s | DigitalHub360"
  },
  description:
    "Digital marketing agency in Bangalore for SEO, Google Ads, Facebook and Instagram ads, website design, social media and AI video ads. Rated 5 stars on Google."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${figtree.variable} font-body bg-background text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange={false}>
          <LeadModalProvider>
            <SiteHeader />
            <div className="pt-16">{children}</div>
            <SiteFooter />
            <MobileCtaBar />
          </LeadModalProvider>
        </ThemeProvider>
        <RememberSource />
        {GA_ID && <Analytics id={GA_ID} />}
      </body>
    </html>
  );
}
