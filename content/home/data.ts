export type IndustryKey = "realestate" | "edtech" | "healthcare" | "finance" | "hospitality" | "local";

export type IndustryInputs = {
  cpl: number;
  qualRate: number;
  closeRate: number;
  avgValue: number;
};

export const serviceGroups = [
  {
    title: "Get more leads",
    short: "More leads",
    panel: "panel-red",
    services: [
      { title: "Google & Meta Ads", copy: "Your ads on Google, Instagram and Facebook, shown to people likely to buy." },
      { title: "WhatsApp Marketing", copy: "Offers, automatic replies and follow-ups, sent from our own software, Weflux." },
      { title: "Marketing Automation & CRM", copy: "Every enquiry gets saved and followed up, so none is forgotten." }
    ]
  },
  {
    title: "Get found online",
    short: "Get found",
    panel: "panel-blue",
    services: [
      { title: "SEO Services", copy: "Show up on Google when people nearby search for what you sell." },
      { title: "Social Media Marketing", copy: "Instagram, Facebook and LinkedIn planned, made and managed." },
      { title: "E-commerce Marketing", copy: "Bring more buyers to your online store and get more orders." }
    ]
  },
  {
    title: "Get a website that sells",
    short: "Website & app",
    panel: "panel-orange",
    services: [
      { title: "Website Design & Development", copy: "Fast websites and landing pages, built for phones first." },
      { title: "App Development", copy: "Apps for Android, iPhone and the web." },
      { title: "Analytics & Reporting", copy: "See what your marketing money brought back, in plain numbers." }
    ]
  },
  {
    title: "Get noticed",
    short: "Videos & design",
    panel: "panel-purple",
    services: [
      { title: "AI Video Creation", copy: "Video ads and reels made in-house, without a shoot." },
      { title: "Branding & Creative Design", copy: "Logos, posters and a brand look people remember." },
      { title: "Digital Marketing Strategy", copy: "Where to spend, what to say and what to do first." }
    ]
  }
];

export const industryBenchmarks: Record<IndustryKey, { label: string } & IndustryInputs> = {
  realestate: { label: "Real Estate", cpl: 400, qualRate: 50, closeRate: 2, avgValue: 7500000 },
  edtech: { label: "Education / EdTech", cpl: 180, qualRate: 60, closeRate: 20, avgValue: 30000 },
  healthcare: { label: "Healthcare / Clinics", cpl: 180, qualRate: 70, closeRate: 30, avgValue: 5000 },
  finance: { label: "Finance / Insurance", cpl: 350, qualRate: 50, closeRate: 15, avgValue: 25000 },
  hospitality: { label: "Hospitality (Hotels/Cafes)", cpl: 150, qualRate: 65, closeRate: 20, avgValue: 8000 },
  local: { label: "Local Services (Salons/Gyms)", cpl: 120, qualRate: 70, closeRate: 25, avgValue: 3000 }
};

export const formatCurrency = (value: number) => `₹${value.toLocaleString("en-IN")}`;
