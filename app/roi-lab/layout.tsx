import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Ad Budget Calculator",
  description:
    "See how many leads, customers and sales your monthly ad budget could bring. A simple ROI calculator for Google and Meta ads in India.",
  alternates: { canonical: "/roi-lab" }
};

export default function RoiLabLayout({ children }: { children: ReactNode }) {
  return children;
}
