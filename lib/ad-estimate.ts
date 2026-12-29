import type { Range } from "@/content/ad-costs";

export const GST = 0.18;

export type Estimate = { low: number; middle: number; high: number };

/** The middle of a range where the top is several times the bottom (geometric mean). */
const middleOf = ([low, high]: Range) => Math.sqrt(low * high);
const spreadOf = ([low, high]: Range) => Math.log(high / low) / 2;

const around = (middle: number, spread: number): Estimate => ({
  low: middle / Math.exp(spread),
  middle,
  high: middle * Math.exp(spread)
});

/**
 * `enquiryCost` is before GST and `buyers` is customers per 100 enquiries.
 * The two are uncertain for different reasons, so their spreads are combined as a
 * root of squares: multiplying worst by worst would give a range too wide to use.
 */
export function estimateAds(budget: number, enquiryCost: Range, buyers: Range) {
  const paid = budget * (1 + GST);
  const enquiries = around(budget / middleOf(enquiryCost), spreadOf(enquiryCost));
  const customers = around(
    (enquiries.middle * middleOf(buyers)) / 100,
    Math.hypot(spreadOf(enquiryCost), spreadOf(buyers))
  );
  const costPerCustomer: Estimate = {
    low: paid / customers.high,
    middle: paid / customers.middle,
    high: paid / customers.low
  };
  return { gst: budget * GST, paid, enquiries, customers, costPerCustomer };
}

/** Two leading digits, so an estimate never looks more exact than it is. */
export function roughly(value: number) {
  if (value < 10) return Math.round(value);
  const unit = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / unit) * unit;
}

export const rupees = (value: number) => `₹${Math.round(value).toLocaleString("en-IN")}`;

export function countRange({ low, high }: Estimate) {
  if (high < 1) return "Less than 1";
  const [from, to] = [roughly(low), roughly(high)];
  return from === to ? String(to) : `${from.toLocaleString("en-IN")} to ${to.toLocaleString("en-IN")}`;
}

export function rupeeRange({ low, high }: Estimate) {
  const [from, to] = [rupees(roughly(low)), rupees(roughly(high))];
  return from === to ? to : `${from} to ${to}`;
}
