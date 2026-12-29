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
 *   hotel       one Indian resort, all of 2026: Google 331 rupees a lead and 5.6% booked, Meta 1.7% booked (vishnums.com)
 *   travel      2-5% (tourify.in); 47 bookings from 1,840 leads (codingclave.com)
 *   shop        cost is per click, buyers are orders per 100 visitors: 1-3% overall, paid traffic 0.6-2% (makemeconvert.com, customfit.ai, coact.biz)
 *               Facebook clicks 4-15 rupees (itsanay.com). Checked against 502 rupees an order on Meta and 650 on Google (clickpost.ai)
 *   solar       quickestimate.co and solarcalculators.in: Google 400-1,500 rupees, 10-18% buy; Meta 150-600, 5-10% buy.
 *               Lowered because mocaup.in gives 2-5% for paid ads
 *   events      20-35% meet, 20-30% of meetings book (betadigitalmarketing.com, Bangalore)
 *   repairs     15% Google and 8% Facebook example (pipelineon.com, US), plumbing 30-45% (contractormag.com, US)
 *   studyAbroad 3% (growthsparx.com); immigration leads 46-120 rupees on Meta (socialmasla.com)
 *   b2b         14-22% reach a meeting (stepupdigiworld.com), 19-30% of quotes win (automate.org and others, US)
 *   vehicles    8-15% in the US (clickem.io); set lower for India by our judgement
 *   restaurant  costs from adsmg.ai, digiflyover.com, shreyasbagal.in; no published rate, buyers is our judgement
 *   other       a wide range across all the types above
 * `rough: true` marks the types where the buyers range rests mostly on judgement. The page says so.
 *
 * Lawyers are left out on purpose: Bar Council of India Rule 36 bars advocates from advertising for work.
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

/** What the page calls an enquiry and a customer for this business. */
export type Words = { enquiry: string; enquiries: string; customer: string; customers: string };

type Business = {
  label: string;
  group: string;
  words?: Partial<Words>;
  profitLabel?: string;
  note?: string;
  rough?: boolean;
} & Record<Platform, Costs>;

const booking = { customer: "booking", customers: "bookings" };

const define = <K extends string>(list: Record<K, Business>): Record<K, Business> => list;

export const industries = define({
  education: {
    label: "School, preschool or coaching",
    group: "Education",
    google: { enquiryCost: [300, 1000], buyers: [5, 15] },
    meta: { enquiryCost: [100, 450], buyers: [3, 10] }
  },
  clinics: {
    label: "Clinic, dentist or skin care",
    group: "Health and beauty",
    google: { enquiryCost: [300, 800], buyers: [8, 20] },
    meta: { enquiryCost: [150, 600], buyers: [3, 10] }
  },
  interiors: {
    label: "Interior design or renovation",
    group: "Home and property",
    google: { enquiryCost: [400, 1200], buyers: [3, 9] },
    meta: { enquiryCost: [200, 600], buyers: [1, 4] }
  },
  fitness: {
    label: "Gym, salon or spa",
    group: "Health and beauty",
    google: { enquiryCost: [100, 400], buyers: [5, 12] },
    meta: { enquiryCost: [80, 300], buyers: [3, 8] }
  },
  realEstate: {
    label: "Real estate",
    group: "Home and property",
    google: { enquiryCost: [800, 2500], buyers: [0.5, 2] },
    meta: { enquiryCost: [300, 1200], buyers: [0.2, 1] }
  },
  insurance: {
    label: "Insurance or loans",
    group: "Other services",
    google: { enquiryCost: [500, 2000], buyers: [4, 10] },
    meta: { enquiryCost: [350, 1200], buyers: [2, 5] }
  },
  saas: {
    label: "SaaS or software product",
    group: "Business and technology",
    profitLabel: "Your profit from one customer in the first year (₹)",
    note: "Businesses often take months to choose software, so these customers may join later. An enquiry here means a demo request or a sign-up.",
    google: { enquiryCost: [1000, 3500], buyers: [1, 4] },
    meta: { enquiryCost: [800, 2000], buyers: [0.5, 2] }
  },
  restaurant: {
    label: "Restaurant, cafe or bakery",
    group: "Food and travel",
    note: "One customer here means one visit or order. If people come back, each one is worth more than the first bill.",
    rough: true,
    google: { enquiryCost: [60, 300], buyers: [20, 50] },
    meta: { enquiryCost: [30, 200], buyers: [10, 30] }
  },
  hotel: {
    label: "Hotel, resort or homestay",
    group: "Food and travel",
    words: booking,
    google: { enquiryCost: [150, 700], buyers: [4, 10] },
    meta: { enquiryCost: [40, 350], buyers: [1.5, 6] }
  },
  travel: {
    label: "Travel agency or tour packages",
    group: "Food and travel",
    words: booking,
    google: { enquiryCost: [150, 700], buyers: [3, 8] },
    meta: { enquiryCost: [30, 200], buyers: [1, 5] }
  },
  events: {
    label: "Wedding, event or photography",
    group: "Other services",
    words: booking,
    google: { enquiryCost: [500, 1500], buyers: [5, 12] },
    meta: { enquiryCost: [200, 700], buyers: [3, 8] }
  },
  shop: {
    label: "Online shop",
    group: "Shops and showrooms",
    words: { enquiry: "visitor", enquiries: "visitors", customer: "order", customers: "orders" },
    note: "Cash on delivery returns are not counted, so take them out of your profit.",
    google: { enquiryCost: [6, 25], buyers: [1, 3] },
    meta: { enquiryCost: [4, 15], buyers: [0.6, 2] }
  },
  vehicles: {
    label: "Car or bike showroom",
    group: "Shops and showrooms",
    rough: true,
    google: { enquiryCost: [150, 800], buyers: [3, 10] },
    meta: { enquiryCost: [50, 400], buyers: [1, 5] }
  },
  repairs: {
    label: "Repairs, cleaning or moving",
    group: "Home and property",
    words: { customer: "job", customers: "jobs" },
    rough: true,
    google: { enquiryCost: [150, 600], buyers: [15, 35] },
    meta: { enquiryCost: [80, 250], buyers: [8, 20] }
  },
  solar: {
    label: "Solar panel installer",
    group: "Home and property",
    google: { enquiryCost: [400, 1400], buyers: [5, 15] },
    meta: { enquiryCost: [150, 600], buyers: [2, 8] }
  },
  studyAbroad: {
    label: "Study abroad or visa consultant",
    group: "Education",
    google: { enquiryCost: [300, 1000], buyers: [2, 6] },
    meta: { enquiryCost: [60, 400], buyers: [1, 4] }
  },
  b2b: {
    label: "Manufacturer or B2B supplier",
    group: "Business and technology",
    words: { customer: "order", customers: "orders" },
    note: "Large orders often take months to close, so these may come later.",
    google: { enquiryCost: [500, 3000], buyers: [2, 6] },
    meta: { enquiryCost: [500, 2000], buyers: [1, 3] }
  },
  other: {
    label: "Any other business",
    group: "Not in this list",
    note: "This range is wide because it covers many kinds of business. Add your own numbers for a better answer.",
    google: { enquiryCost: [300, 2000], buyers: [3, 10] },
    meta: { enquiryCost: [150, 1000], buyers: [1, 5] }
  }
});

/** The list for the drop-down, one entry per heading, in this order. */
export const industryGroups = [
  "Food and travel",
  "Health and beauty",
  "Education",
  "Home and property",
  "Shops and showrooms",
  "Business and technology",
  "Other services",
  "Not in this list"
].map((group) => ({
  group,
  keys: (Object.keys(industries) as Industry[]).filter((key) => industries[key].group === group)
}));
