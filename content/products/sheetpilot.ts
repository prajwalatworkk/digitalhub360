import type { Product } from "./types";

export const sheetpilot: Product = {
  slug: "sheetpilot",
  name: "SheetPilot",
  tagline: "Automatic reports and reminders from your Google Sheet",
  domain: "sheetpilot.in",
  logo: "/logos/products/sheetpilot.png",
  description:
    "SheetPilot sends reports, stock alerts and payment reminders from the Google Sheets your business already uses. There is no new system to learn.",
  features: [
    "Automated daily reports delivered via email and WhatsApp on a schedule",
    "Stock alerts when inventory falls below a set threshold",
    "Payment reminders for unpaid invoices after 7, 15 and 30 days",
    "Dashboards that update by themselves",
    "One-click invoice generation and PDF delivery",
    "WhatsApp integration for critical, time-sensitive alerts"
  ],
  audience:
    "Bangalore SMEs across retail & garments, FMCG distribution, manufacturing, restaurants & hospitality, real estate, healthcare, e-commerce, and logistics.",
  pricing: [
    { plan: "One-time setup", price: "₹9,999 – ₹49,999", note: "One payment, no monthly fee" }
  ],
  status: "live"
};
