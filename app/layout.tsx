import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Poppins, Unbounded } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { LeadModalProvider } from "@/components/layout/lead-modal";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-unbounded"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins"
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1130" }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL("https://digitalhub360.in"),
  title: {
    default: "DigitalHub360 — Best Digital Marketing Agency in Bangalore",
    template: "%s — DigitalHub360"
  },
  description:
    "DigitalHub360 is a Bangalore digital marketing agency for SEO, performance ads, websites, social media and AI video. Rated 5.0 on Google by our clients."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${unbounded.variable} ${poppins.variable} font-body bg-background text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          <LeadModalProvider>
            <SiteHeader />
            <div className="pt-16">{children}</div>
            <SiteFooter />
            <MobileCtaBar />
          </LeadModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
