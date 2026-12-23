import type { Metadata } from "next";
import { ServicesGrid } from "@/components/home/services-grid";
import { ContactSection } from "@/components/home/contact-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Digital marketing services in Bangalore — SEO, performance ads, website & app development, social media, AI video creation, automation, and analytics."
};

export default function ServicesPage() {
  return (
    <main>
      <div className="mx-auto max-w-3xl px-5 pt-10 text-center sm:px-6 sm:pt-16 pb-10 sm:pb-14">
        <h1 className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
          Digital marketing services in Bangalore
        </h1>
        <p className="mt-4 text-lg text-muted">
          Everything you need to get found, get enquiries and grow, from one team.
        </p>
      </div>
      <ServicesGrid showAll />
      <ContactSection />
    </main>
  );
}
