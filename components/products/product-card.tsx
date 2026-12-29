"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Flame, Sparkles } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/content/products/types";

export function ProductCard({ product, defaultOpen = false }: { product: Product; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const isPending = product.status === "content-pending";
  const isComing = product.status === "coming-soon";

  return (
    <div
      className={`glass overflow-hidden rounded-2xl border transition-colors ${
        product.badge ? "border-accent-secondary/60 " : "border-border"
      }`}
    >
      {product.badge && (
        <div className="flex items-center gap-2 bg-cta px-6 py-2 text-sm font-semibold text-cta-ink">
          <Flame size={14} /> {product.badge}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center gap-5 px-6 py-6 text-left sm:px-8"
      >
        <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-soft">
          {product.logo ? (
            <Image
              src={product.logo}
              alt={`${product.name} logo`}
              width={64}
              height={64}
              priority
              className="h-full w-auto object-contain"
            />
          ) : (
            <Sparkles size={24} className="text-accent-primary" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-xl font-bold text-foreground">{product.name}</span>
            <span className="rounded-full border border-border px-3 py-0.5 text-sm text-muted">
              {isComing ? "Coming soon" : product.domain}
            </span>
          </span>
          <span className="mt-1 block text-[15px] leading-snug text-muted">{product.tagline}</span>
        </span>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <ChevronDown size={18} />
        </span>
      </button>

      {open && (
        <div className="border-t border-border px-6 pb-8 pt-5 sm:px-8">
          <p className="text-base text-muted">{product.description}</p>

          {product.features.length > 0 && (
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-base">
                  <Sparkles size={14} className="mt-1 shrink-0 text-accent-secondary" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {product.pricing && product.pricing.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {product.pricing.map((tier) => (
                <div key={tier.plan} className="rounded-2xl border border-border bg-background/40 px-4 py-3">
                  <p className="text-sm text-muted">{tier.plan}</p>
                  <p className="mt-1 text-lg font-semibold text-foreground">{tier.price}</p>
                  {tier.note && <p className="mt-0.5 text-sm text-muted">{tier.note}</p>}
                </div>
              ))}
            </div>
          )}

          {isPending && (
            <p className="mt-4 text-sm text-muted">
              Full details coming soon — visit the live product site in the meantime.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-5">
            {product.status === "live" && product.features.length > 0 && (
              <Link href={`/products/${product.slug}`} className="btn btn-outline">
                Learn more <ArrowUpRight size={14} />
              </Link>
            )}
            {isComing ? (
              <Link href="/#contact" className="btn btn-outline">
                Tell me when it is ready
              </Link>
            ) : (
              <a href={`https://${product.domain}`} target="_blank" rel="noreferrer" className="btn btn-cta">
                Visit {product.domain} <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
