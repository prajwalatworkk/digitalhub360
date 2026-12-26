import { reviews } from "@/content/reviews/reviews";

export type Industry = {
  name: string;
  /** What owners in this trade usually struggle with, in their words. */
  problem: string;
  plan: string[];
  /** Businesses of this kind we have really worked with. */
  clients: string[];
  quote?: { text: string; by: string };
  /** Real client work for this trade. Trades without one show the client logos. */
  image?: { src: string; alt: string };
  logos?: { src: string; alt: string }[];
};

const quote = (name: string) => {
  const review = reviews.find((r) => r.name === name);
  return review && { text: review.quote, by: review.business ? `${review.name}, ${review.business}` : review.name };
};

// Only real clients, real reviews and real work here. Never fill a gap with a made-up one.
export const industries: Industry[] = [
  {
    name: "Real estate",
    problem: "I get leads, but very few turn into site visits.",
    plan: ["Google and Meta ads for serious buyers", "A landing page for each project", "Quick WhatsApp follow-up on every lead"],
    clients: ["Aakarsh Developers", "De Terrain Estates"],
    quote: quote("manju r"),
    logos: [
      { src: "/logos/clients/akarsh-developers.png", alt: "Aakarsh Developers" },
      { src: "/logos/clients/terrain-estates.png", alt: "De Terrain Estates" }
    ]
  },
  {
    name: "Jewellery & retail",
    problem: "People like our posts, but they don't walk into the store.",
    plan: ["Instagram ads to people near your store", "Posters for every launch and festival", "Local SEO so you show up on Google Maps"],
    clients: ["Zaveri Bros", "Sri Ganesh Jewellers"],
    image: { src: "/creatives/img-3560.jpg", alt: "Mysore silk saree event poster designed for Zaveri Bros" }
  },
  {
    name: "Clinics",
    problem: "Patients nearby pick another clinic because they see it first.",
    plan: ["Local SEO and Google Maps", "Google ads for the treatments you offer", "A website that makes booking easy"],
    clients: ["Clara Dental", "Matangi Healings"],
    image: { src: "/creatives/img-3563.jpg", alt: "Dental care poster designed for a dental clinic" }
  },
  {
    name: "Restaurants & food",
    problem: "The food is good. Not enough people know about us.",
    plan: ["Reels and posts that show your food", "Ads to people close to your outlet", "Offers on WhatsApp to bring them back"],
    clients: ["Swagruha's Nati Style Biryani", "Shrego"],
    quote: quote("Vamshi Krishna"),
    image: { src: "/creatives/img-3569.jpg", alt: "Peanut butter ad designed for Shrego" }
  },
  {
    name: "Home & interiors",
    problem: "I depend on references. Some months are full, some are empty.",
    plan: ["Ads that bring enquiries every month", "Your best projects shown well online", "SEO for the areas you work in"],
    clients: ["Incept Living", "SPNS Furniture"],
    quote: quote("Sreenivaas Kalaivani"),
    image: { src: "/creatives/img-3565.jpg", alt: "Sofa ad designed for SPNS Furniture" }
  },
  {
    name: "Local services",
    problem: "Our service is good, but the phone doesn't ring enough.",
    plan: ["Google ads that bring calls", "A simple website that builds trust", "Video ads that explain what you do"],
    clients: ["Pets Unlimited", "Marga Cabs", "JR Enterprises", "Fact Insure"],
    quote: quote("Marga Cabs"),
    image: { src: "/creatives/pets-unlimited-ad-creatives-1.jpg", alt: "Pet care ad designed for Pets Unlimited" }
  }
];
