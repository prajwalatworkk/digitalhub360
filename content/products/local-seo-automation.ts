import type { Product } from "./types";

export const localSeoAutomation: Product = {
  slug: "local-seo-automation",
  name: "Local SEO Automation",
  tagline: "Google Business Profile posts, written and posted for you",
  domain: "justautomate.si",
  logo: "/logos/products/justautomate.png",
  description:
    "Local SEO Automation keeps your Google Business Profile active. It writes a post about your business, designs the picture in your colours and puts it on Google on the days you choose. It runs on LocalPulse, our tool at justautomate.si.",
  features: [
    "Posts written from your website, services and industry",
    "The words your customers search for, used in every post",
    "A picture with your logo and colours",
    "Goes out on the days and time you pick",
    "A button in every post that opens your website",
    "Works for many branches, each with its own plan",
    "No password sharing: you add us as a manager and stay the owner"
  ],
  audience:
    "Local businesses that want customers from Google Maps: clinics, restaurants, salons, gyms, shops, coaching centres, home services, and companies with many branches.",
  pricing: [
    { plan: "Standard", price: "₹2,999 a month", note: "Starts with a 30-day trial. Taxes extra, if they apply." },
    { plan: "Premium", price: "₹4,999 a month", note: "Better writing and an AI photo in every post. Starts with a 15-day trial. Taxes extra, if they apply." }
  ],
  status: "live"
};
