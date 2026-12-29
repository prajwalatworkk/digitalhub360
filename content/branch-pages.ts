import type { Faq } from "@/content/home/faqs";

export type BranchPageContent = {
  /** Same slug as the branch in content/branches.ts. */
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  /** Real directions to this office. */
  reach: { title: string; copy: string }[];
  nearby: { line: string; areas: string[] };
  faqs: Faq[];
  /** A review left on this branch's own Google listing. */
  review: string;
};

// Only offices with a full address and a Google listing get a page.
// Each page needs its own true details: a copy with the area name changed can hurt the whole site on Google.
export const branchPages: BranchPageContent[] = [
  {
    slug: "btm-1st-stage",
    metaTitle: "Digital Marketing Agency in BTM Layout",
    metaDescription:
      "Digital marketing agency in BTM Layout, Bangalore. Visit our head office in BTM 1st Stage, near BTM Layout Metro. SEO, Google Ads, Meta Ads and websites.",
    heading: "Digital marketing agency in BTM Layout",
    intro:
      "Our head office is in KEB Colony, BTM 1st Stage. Come and sit with us, show us your business, and we will tell you what to fix first to get more customers.",
    reach: [
      { title: "By Metro", copy: "Get down at BTM Layout station. It is about 900 metres from there, a 12-minute walk." },
      { title: "By road", copy: "We are on 10th Main Road, KEB Colony. Tap Directions and Google Maps will bring you to the door." },
      { title: "Before you come", copy: "Call once, so the right person is free to sit with you." }
    ],
    nearby: {
      line: "Close enough to meet in person. We work with businesses in the rest of Bangalore too.",
      areas: ["BTM Layout", "Jayanagar", "JP Nagar", "Koramangala", "Bannerghatta Road", "Madiwala"]
    },
    faqs: [
      {
        question: "Where is your BTM Layout office?",
        answer:
          "97, 10th Main Road, KEB Colony, BTM 1st Stage, Bengaluru 560029. It is about a 12-minute walk from BTM Layout Metro station. We are open Monday to Saturday, 9 AM to 9 PM, and closed on Sunday."
      },
      {
        question: "How do I choose the best digital marketing agency in BTM Layout?",
        answer:
          "Meet them, see the work they have done for businesses like yours, and ask who will really handle your account. Make sure your ad account, website and Google listing stay in your name."
      },
      {
        question: "Can we meet in the evening, after I close my shop?",
        answer: "Yes. This office is open until 9 PM from Monday to Saturday. Call us first and we will keep the time for you."
      },
      {
        question: "What does digital marketing cost for a small business in BTM?",
        answer:
          "It depends on what you need and your ad budget. We explain the full cost before any work starts, and you can begin with one service.",
        link: { label: "Open the ad budget calculator", href: "/roi-lab" }
      }
    ],
    review: "Shet Arpita"
  },
  {
    slug: "nagarbhavi",
    metaTitle: "Digital Marketing Agency in Nagarbhavi",
    metaDescription:
      "Digital marketing agency in Nagarbhavi, Bangalore. Visit us at KGS Arcade, 60 Feet Road, opposite Gold's Gym. SEO, Google Maps, ads, websites and videos.",
    heading: "Digital marketing agency in Nagarbhavi",
    intro:
      "Our Nagarbhavi office is at KGS Arcade on 60 Feet Road, opposite Gold's Gym. We help shops, clinics, schools and service businesses in West Bangalore get found on Google and get more calls.",
    reach: [
      { title: "Look for", copy: "KGS Arcade on 60 Feet Road, 11th Block. Gold's Gym is right opposite." },
      { title: "By Metro", copy: "Attiguppe and Vijayanagar are the nearest stations. Take an auto or cab from there." },
      { title: "Before you come", copy: "Call once, so the right person is free. On Saturday we close at 2 PM." }
    ],
    nearby: {
      line: "Close enough to meet in person. We work with businesses in the rest of Bangalore too.",
      areas: ["Nagarbhavi", "Vijayanagar", "Chandra Layout", "Kengeri", "RR Nagar", "Mallathahalli"]
    },
    faqs: [
      {
        question: "Where is your digital marketing company in Nagarbhavi?",
        answer:
          "KGS Arcade, 60 Feet Road, opposite Gold's Gym, 11th Block, Marilingappa Extension, Nagarbhavi, Bengaluru 560072. We are open Monday to Friday from 9 AM to 7 PM and Saturday from 9 AM to 2 PM."
      },
      {
        question: "Have you worked with businesses in Nagarbhavi?",
        answer:
          "Yes. Ideal Tech Elevators, a lift company in Nagarbhavi, worked with us on its Google Business Profile. You can read its review on our Google page.",
        link: { label: "See Local SEO and Google Maps", href: "/services/local-seo" }
      },
      {
        question: "My shop is in Nagarbhavi. Should I start with Google Maps or ads?",
        answer:
          "If people visit your shop, start with your Google Maps listing, because people nearby check it before they come. Add ads when you want more enquiries quickly."
      },
      {
        question: "Do you work with schools and coaching centres near Nagarbhavi?",
        answer: "Yes. We help preschools, schools, colleges and coaching institutes get admission enquiries.",
        link: { label: "See marketing for education", href: "/services/digital-marketing-for-educational-institutes" }
      }
    ],
    review: "Prashanth Malnad"
  }
];
