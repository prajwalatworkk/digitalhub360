export type IndustryKey = "realestate" | "edtech" | "healthcare" | "finance" | "hospitality" | "local";

export type IndustryInputs = {
  cpl: number;
  qualRate: number;
  closeRate: number;
  avgValue: number;
};

export const industryBenchmarks: Record<IndustryKey, { label: string } & IndustryInputs> = {
  realestate: { label: "Real Estate", cpl: 400, qualRate: 50, closeRate: 2, avgValue: 7500000 },
  edtech: { label: "Education / EdTech", cpl: 180, qualRate: 60, closeRate: 20, avgValue: 30000 },
  healthcare: { label: "Healthcare / Clinics", cpl: 180, qualRate: 70, closeRate: 30, avgValue: 5000 },
  finance: { label: "Finance / Insurance", cpl: 350, qualRate: 50, closeRate: 15, avgValue: 25000 },
  hospitality: { label: "Hospitality (Hotels/Cafes)", cpl: 150, qualRate: 65, closeRate: 20, avgValue: 8000 },
  local: { label: "Local Services (Salons/Gyms)", cpl: 120, qualRate: 70, closeRate: 25, avgValue: 3000 }
};

export const formatCurrency = (value: number) => `₹${value.toLocaleString("en-IN")}`;
