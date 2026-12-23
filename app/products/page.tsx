import type { Metadata } from "next";
import { ProductGrid } from "@/components/products/product-grid";

export const metadata: Metadata = {
  title: "Our Products",
  description: "In-house SaaS products built by DigitalHub360 — SheetPilot, EmbedCMS, Weflux, and ShipTrack."
};

export default function ProductsPage() {
  return (
    <main className="px-5 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h1 className="font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground sm:text-5xl">
            Our Products
          </h1>
          <p className="mt-4 text-muted">We also build and run our own software for small businesses.</p>
        </div>
        <ProductGrid />
      </div>
    </main>
  );
}
