import type { Metadata } from "next";
import { localSeoAutomation } from "@/content/products/local-seo-automation";
import { ProductDetail } from "@/components/products/product-detail";

export const metadata: Metadata = {
  title: "Local SEO Automation Tool",
  description:
    "Local SEO automation for your Google Business Profile. Posts written, designed and published on the days you choose, with your logo, colours and keywords.",
  alternates: { canonical: "/products/local-seo-automation" }
};

export default function LocalSeoAutomationPage() {
  return <ProductDetail product={localSeoAutomation} />;
}
