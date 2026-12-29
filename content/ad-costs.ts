/*
 * Figures behind the ad budget calculator (/roi-lab). Collected 29 Dec 2026. Review every six months.
 *
 * enquiryCost: rupees for one enquiry, before 18% GST. This is where most published Indian ranges overlap.
 *   growthsparx.com/blog/cost-per-lead-benchmarks-india.html
 *   upsocially.in/google-ads-cost-per-lead-india/
 *   360digitalidea.com/average-cost-per-lead-in-india-by-industry-google-and-meta-ads-benchmarks/
 *   iconicmoney.com/meta-ads-cost-per-lead-india-by-industry/
 *   itsanay.com/blog/meta-ads-cost-in-india
 *   digitaladvantagemedia.com/blog-posts/lead-cost-bangalore-cpc-cpl-benchmarks-by-industry
 *
 * buyers: customers from every 100 enquiries. Far less is published, so these are planning ranges:
 *   realEstate  3-10% of enquiries visit, 5-15% of visits book (betadigitalmarketing.com, Bangalore); Google visits 15-25% (codingclave.com)
 *   education   15-25% visit, 50-70% of visits join (brandchanakya.in, schools); 3% for study abroad (growthsparx.com)
 *   clinics     5-12% of Facebook and 15-25% of Google enquiries book (getdentra.com, US), 55-70% turn up (Indian dental guide)
 *   interiors   15-30% meet, 15-30% of meetings sign (betadigitalmarketing.com, Bangalore); 1-3% for cold social enquiries
 *   fitness     3-6% of paid enquiries join (keepme.ai), about 10% for small studios; Google set higher by our judgement
 *   insurance   2-5% for digital enquiries (convin.ai), 5-10% (upGrowth)
 *   saas        about 1.2% from paid search (revopsforb2bsaas.com), 2.6% for small-business software (thebuildersclub.me, global),
 *               4% (growthsparx.com example); Facebook set lower by our judgement. Costs: upsocially.in, leads24.biz,
 *               digital-advertisers.com. Indian buyers take about 5.6 months to choose software (Capterra 2025).
 *
 * No official body publishes these numbers. Real results from our own campaigns are better: replace when we have them.
 */
export type Range = readonly [low: number, high: number];
export type Platform = "google" | "meta";
export type Industry = keyof typeof industries;

export const platforms: Record<Platform, { label: string; company: string }> = {
  google: { label: "Google search", company: "Google" },
  meta: { label: "Facebook and Instagram", company: "Meta" }
};

type Costs = { enquiryCost: Range; buyers: Range };

type Business = { label: string; profitLabel?: string; note?: string } & Record<Platform, Costs>;

const define = <K extends string>(list: Record<K, Business>): Record<K, Business> => list;

export const industries = define({
  education: {
    label: "School, preschool or coaching",
    google: { enquiryCost: [300, 1000], buyers: [5, 15] },
    meta: { enquiryCost: [100, 450], buyers: [3, 10] }
  },
  clinics: {
    label: "Clinic, dentist or skin care",
    google: { enquiryCost: [300, 800], buyers: [8, 20] },
    meta: { enquiryCost: [150, 600], buyers: [3, 10] }
  },
  interiors: {
    label: "Interior design or renovation",
    google: { enquiryCost: [400, 1200], buyers: [3, 9] },
    meta: { enquiryCost: [200, 600], buyers: [1, 4] }
  },
  fitness: {
    label: "Gym, salon or spa",
    google: { enquiryCost: [100, 400], buyers: [5, 12] },
    meta: { enquiryCost: [80, 300], buyers: [3, 8] }
  },
  realEstate: {
    label: "Real estate",
    google: { enquiryCost: [800, 2500], buyers: [0.5, 2] },
    meta: { enquiryCost: [300, 1200], buyers: [0.2, 1] }
  },
  insurance: {
    label: "Insurance or loans",
    google: { enquiryCost: [500, 2000], buyers: [4, 10] },
    meta: { enquiryCost: [350, 1200], buyers: [2, 5] }
  },
  saas: {
    label: "SaaS or software product",
    profitLabel: "Your profit from one customer in the first year (₹)",
    note: "Businesses often take months to choose software, so these customers may join later. An enquiry here means a demo request or a sign-up.",
    google: { enquiryCost: [1000, 3500], buyers: [1, 4] },
    meta: { enquiryCost: [800, 2000], buyers: [0.5, 2] }
  }
});
