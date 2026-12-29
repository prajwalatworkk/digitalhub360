import { embedcms } from "./embedcms";
import { localSeoAutomation } from "./local-seo-automation";
import { sheetpilot } from "./sheetpilot";
import { shiptrack } from "./shiptrack";
import { websiteSeoAutomation } from "./website-seo-automation";
import { weflux } from "./weflux";
import type { Product } from "./types";

export const products: Product[] = [
  weflux,
  localSeoAutomation,
  websiteSeoAutomation,
  sheetpilot,
  embedcms,
  shiptrack
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export type { Product } from "./types";
