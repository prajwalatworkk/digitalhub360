import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { HeroLeadForm } from "./hero-lead-form";
import { Reveal } from "./reveal";
import { branches } from "@/content/branches";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-28 px-5 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted sm:text-xs sm:tracking-[0.4em]">
            Start Here
          </p>
          <h2 className="mt-3 font-display text-[1.6rem] leading-tight text-foreground sm:text-4xl">
            Hire the Best Digital Marketing Agency in Bangalore
          </h2>
          <span
            aria-hidden
            className="mt-4 block h-0.5 w-12 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
          />
          <p className="mt-4 text-sm text-muted sm:text-base">
            Get a free strategy session — tell us your goal and we&apos;ll map the fastest path to
            leads, sales, and growth.
          </p>
          <div className="mt-8 space-y-5 text-sm">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary/15 to-accent-secondary/15 text-accent-primary">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">Email</p>
                <a href="mailto:info@digitalhub360.in" className="inline-flex min-h-[40px] items-center text-foreground hover:text-accent-primary">
                  info@digitalhub360.in
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary/15 to-accent-secondary/15 text-accent-primary">
                <Phone size={18} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">Phone</p>
                <a href="tel:+917892218476" className="inline-flex min-h-[40px] items-center text-foreground hover:text-accent-primary">
                  +91 78922 18476
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary/15 to-accent-secondary/15 text-accent-primary">
                <MapPin size={18} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">Offices</p>
                <p className="text-foreground">
                  {branches.map((b) => b.name).join(" · ")}
                </p>
                <Link href="/branches" className="inline-flex min-h-[40px] items-center text-xs text-accent-primary hover:underline">
                  View both branches →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <HeroLeadForm />
        </Reveal>
      </div>
    </section>
  );
}
