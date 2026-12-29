import type { Metadata } from "next";
import { ProductGrid } from "@/components/products/product-grid";

export const metadata: Metadata = {
  title: "Our Software",
  description: "Software built by DigitalHub360 for small businesses: Weflux for WhatsApp, Local SEO Automation for Google Business Profile, SheetPilot, EmbedCMS and ShipTrack.",
  alternates: { canonical: "/products" }
};

export default function ProductsPage() {
  return (
    <main className="px-5 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h1 className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
            Our software
          </h1>
          <p className="mt-4 text-muted">Tools we built ourselves to save small businesses time.</p>
        </div>
        <ProductGrid />
      </div>
    </main>
  );
}
