import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Ad Budget Calculator",
  description:
    "See roughly how many enquiries and customers your ad budget could bring on Google, Facebook or Instagram, and the cost of one customer. For businesses in India.",
  alternates: { canonical: "/roi-lab" }
};

export default function RoiLabLayout({ children }: { children: ReactNode }) {
  return children;
}
