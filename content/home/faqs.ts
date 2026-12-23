import { branches } from "@/content/branches";

export type Faq = { question: string; answer: string; link?: { label: string; href: string } };

// Questions owners ask before they enquire. Keep answers short, true and free of promises.
export const faqs: Faq[] = [
  {
    question: "What does DigitalHub360 do?",
    answer:
      "We help businesses get found, get enquiries and get customers. That means Google and Meta ads, SEO, social media, websites, apps, videos and design, all handled by one team."
  },
  {
    question: "How much does digital marketing cost?",
    answer:
      "It depends on the services you pick and your ad budget. Tell us your goal, and we will explain the cost on a call before any work starts.",
    link: { label: "Open the ad budget calculator", href: "/roi-lab" }
  },
  {
    question: "How soon will I see results?",
    answer:
      "Ads can start bringing enquiries soon after they go live. SEO takes longer, usually a few months, but it keeps bringing visitors without paying for every click."
  },
  {
    question: "Can I take only one service?",
    answer: "Yes. Start with what you need most, such as a website or Google Ads, and add more later if you want to."
  },
  {
    question: "Which businesses do you work with?",
    answer:
      "We have worked with real estate, jewellery, healthcare, insurance, education, pet care, restaurants, interior design and cab services."
  },
  {
    question: "Where is your office?",
    answer: `We have ${branches.length} offices in Bengaluru: ${branches.map((branch) => branch.name).join(", ")}.`,
    link: { label: "See our branches", href: "/branches" }
  }
];
