// Real reviews from our two Google Business Profiles, copied word for word
// (shortened with … where cut). Read on 29 Dec 2026: Nagarbhavi 5.0 from 34,
// BTM 1st Stage 5.0 from 6. Update the counts when new reviews come in.

const NAGARBHAVI = "https://share.google/c5AXq6kxwGveXOKTs";
const BTM = "https://share.google/QT7P8w3jhjwsZ1woW";

export const googleRating = { score: "5.0", count: 40, url: NAGARBHAVI };

export type Review = {
  /** Our short summary of the result, shown above the client's own words. */
  result: string;
  quote: string;
  name: string;
  business?: string;
  url: string;
};

export const reviews: Review[] = [
  {
    result: "More footfall and orders",
    quote:
      "…campaigns that actually brought in more footfall and orders, their team was super responsive, creative, and understood our brand perfectly.",
    name: "Vamshi Krishna",
    business: "Swagruha's Nati Style Biryani",
    url: NAGARBHAVI
  },
  {
    result: "More than 3x return on ad spend",
    quote: "Consistently gave us more than 3x ROAS and they have the best team. I'd give it a 10/10.",
    name: "Afthaz Mohammed",
    url: NAGARBHAVI
  },
  {
    result: "Revenue increasing steadily",
    quote: "I run an interior design company. Revenue has been increasing steadily, and I'm happy with the service.",
    name: "Sreenivaas Kalaivani",
    business: "Interior design company",
    url: NAGARBHAVI
  },
  {
    result: "Better SEO rankings and lead quality",
    quote:
      "I personally saw improvement in SEO rankings and lead quality within a short time.",
    name: "Srujan M",
    url: NAGARBHAVI
  },
  {
    result: "A professional new website",
    quote:
      "We at Marga Cabs are extremely happy with the professional and well-designed website created by Digital Hub 360. Excellent work and great support throughout the project.",
    name: "Marga Cabs",
    business: "Cab service",
    url: NAGARBHAVI
  },
  {
    result: "Qualified leads, site visits and closures",
    quote: "…team gave me qualified leads got huge site visits and few closures in very short period of time.",
    name: "manju r",
    business: "Real estate",
    url: NAGARBHAVI
  },
  {
    result: "Better visibility on Google",
    quote:
      "Their team helped us with Google Business Profile SEO and improving our online visibility. They are professional, supportive and responsive.",
    name: "Prashanth Malnad",
    business: "Ideal Tech Elevators",
    url: NAGARBHAVI
  },
  {
    result: "More leads for a tourism agency",
    quote: "We run a tourism agency in Dandeli, and Digital Hub 360 played a key role in boosting our leads and visibility.",
    name: "Shet Arpita",
    business: "Tourism agency",
    url: BTM
  }
];
