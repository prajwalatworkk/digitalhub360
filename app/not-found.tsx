import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppLink } from "@/components/ui/cta";

export const metadata: Metadata = { title: "Page not found" };

const places = [
  { label: "Services", href: "/services" },
  { label: "Budget Calculator", href: "/roi-lab" },
  { label: "Blog", href: "/knowledge-hub" },
  { label: "Branches", href: "/branches" }
];

export default function NotFound() {
  return (
    <main>
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-xl flex-col items-center justify-center px-5 py-12 text-center sm:px-6">
        <h1 className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-5xl">
          We could not find this page
        </h1>
        <p className="mt-4 text-lg text-muted">The link may be old, or the address may have a typing mistake.</p>
        <div className="mt-7 flex w-full max-w-sm gap-2.5">
          <Link href="/" className="btn btn-cta flex-1">
            Go to home page
          </Link>
          <WhatsAppLink className="!px-4" message="Hi DigitalHub360, I could not find a page on your website." />
        </div>
        <nav aria-label="Popular pages" className="mt-8 grid w-full max-w-sm grid-cols-2 gap-2.5">
          {places.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-[52px] items-center justify-center rounded-xl border border-border bg-surface px-3 text-[15px] font-semibold"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
