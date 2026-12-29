"use client";

import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, MessageSquare, Navigation, Phone, Star } from "lucide-react";
import { useLeadModal } from "@/components/layout/lead-modal";
import { telHref, type Branch } from "@/content/branches";
import { branchPages } from "@/content/branch-pages";

export function BranchCard({ branch }: { branch: Branch }) {
  const { open } = useLeadModal();
  const hasPage = branchPages.some((page) => page.slug === branch.slug);

  return (
    <article className="glass flex h-full flex-col rounded-2xl p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">{branch.name}</h2>
          <p className="mt-1 text-[15px] text-accent-primary">{branch.label}</p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft text-accent-primary">
          <MapPin size={20} />
        </span>
      </div>

      <address className="mt-6 not-italic text-[15px] leading-relaxed text-muted">
        {branch.addressLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <span className="block">
          {branch.locality}, {branch.city}
        </span>
        <span className="block">
          {branch.state}
          {branch.postalCode ? ` ${branch.postalCode}` : ""}, {branch.country}
        </span>
      </address>

      <ul className="mt-6 space-y-3 text-[15px]">
        <li>
          <a
            href={telHref(branch.phone)}
            className="flex min-h-[40px] items-center gap-3 text-foreground/85 transition hover:text-accent-primary"
          >
            <Phone size={16} className="shrink-0 text-accent-primary" />
            {branch.phone}
          </a>
        </li>
        <li>
          <a
            href={`mailto:${branch.email}`}
            className="flex min-h-[40px] items-center gap-3 text-foreground/85 transition hover:text-accent-primary"
          >
            <Mail size={16} className="shrink-0 text-accent-primary" />
            {branch.email}
          </a>
        </li>
        {branch.hours && (
          <li className="flex gap-3 py-2 leading-snug text-foreground/85">
            <Clock size={16} className="mt-0.5 shrink-0 text-accent-primary" />
            {branch.hours}
          </li>
        )}
      </ul>
      {hasPage && (
        <Link
          href={`/branches/${branch.slug}`}
          className="mt-2 inline-flex min-h-[44px] items-center gap-1 self-start font-semibold text-accent-tertiary underline underline-offset-4"
        >
          More about our {branch.name} office <ChevronRight size={18} aria-hidden className="shrink-0" />
        </Link>
      )}

      <div className="mt-auto flex flex-col gap-3 pt-6">
        <button type="button" onClick={() => open(undefined, branch.name)} className="btn btn-cta w-full">
          <MessageSquare size={16} /> Get my growth plan
        </button>
        {branch.mapsUrl && (
          <a href={branch.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline w-full">
            <Navigation size={16} /> Directions
          </a>
        )}
      </div>

      {branch.gmbUrl && (
        <a
          href={branch.gmbUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex min-h-[42px] items-center justify-center gap-1.5 text-[15px] text-muted transition hover:text-accent-primary"
        >
          <Star size={12} /> View on Google &amp; leave a review
        </a>
      )}
    </article>
  );
}
