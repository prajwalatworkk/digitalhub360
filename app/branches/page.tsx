import type { Metadata } from "next";
import { BranchCard } from "@/components/branches/branch-card";
import { ContactSection } from "@/components/home/contact-section";
import { branches } from "@/content/branches";
import { branchSchema } from "@/lib/branch-schema";

export const metadata: Metadata = {
  title: "Branches",
  description:
    "DigitalHub360 offices in Bengaluru: BTM 1st Stage, Nagarbhavi and HSR Layout. See addresses, opening hours and directions, or call us.",
  alternates: { canonical: "/branches" }
};

const COUNT_WORDS = ["", "One office", "Two offices", "Three offices", "Four offices"];

const localBusinessSchema = { "@context": "https://schema.org", "@graph": branches.map(branchSchema) };

export default function BranchesPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      <section className="px-5 pt-10 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
            Our branches
          </h1>
          <p className="mt-4 text-muted">
            {COUNT_WORDS[branches.length] ?? `${branches.length} offices`} across Bengaluru. Walk in, call, or send an
            enquiry to the branch nearest you. We reply within one working day.
          </p>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch) => (
            <BranchCard key={branch.slug} branch={branch} />
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-center text-muted">
          Prefer email? Write to{" "}
          <a href="mailto:info@digitalhub360.in" className="text-accent-primary hover:underline">
            info@digitalhub360.in
          </a>{" "}
          and we&apos;ll route your enquiry to the right team.
        </p>
      </section>

      <ContactSection />
    </main>
  );
}
