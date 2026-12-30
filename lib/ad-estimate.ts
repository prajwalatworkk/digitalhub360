import type { Range } from "@/content/ad-costs";

/** The middle of a range where the top is several times the bottom (geometric mean). */
const middleOf = ([low, high]: Range) => Math.sqrt(low * high);

/** `enquiryCost` is before GST and `buyers` is customers per 100 enquiries. Both are monthly, before rounding. */
export function estimateAds(budget: number, enquiryCost: Range, buyers: Range) {
  const enquiries = budget / middleOf(enquiryCost);
  const customers = (enquiries * middleOf(buyers)) / 100;
  return { enquiries, customers, costPerCustomer: budget / customers };
}

/** Two leading digits, so an estimate never looks more exact than it is. */
function roughly(value: number) {
  if (value < 10) return Math.round(value);
  const unit = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / unit) * unit;
}

export const rupees = (value: number) => `₹${Math.round(value).toLocaleString("en-IN")}`;

export const aboutRupees = (value: number) => `About ${rupees(roughly(value))}`;

/** "About 120 a month", or "About 1 in 3 months" when a month brings less than one. */
export function aboutPerMonth(value: number) {
  const months = Math.round(1 / value);
  if (months > 12) return "Less than 1 a year";
  if (months > 1) return `About 1 in ${months} months`;
  return `About ${roughly(Math.max(value, 1)).toLocaleString("en-IN")} a month`;
}
