export type ServiceGroup = "build" | "create" | "ads" | "search";

export type ServiceItem = {
  slug: string;
  title: string;
  /** Short name for menus and small buttons. */
  short: string;
  group: ServiceGroup;
  line: string;
  points: [string, string, string];
  /** Has its own full page at /services/<slug>, written in content/service-pages.ts. */
  page?: true;
};

/** Every service has its own section on /services, in this order. Titles are the words people search. */
export const services: ServiceItem[] = [
  {
    slug: "website-development",
    title: "Website Development",
    short: "Websites",
    group: "build",
    line: "A fast, clean website that explains your business and brings enquiries.",
    points: ["Looks right on every phone", "WhatsApp, call and enquiry form", "Built to show up on Google"],
    page: true
  },
  {
    slug: "app-development",
    title: "App Development",
    short: "Apps",
    group: "build",
    line: "Your own app for customers or for your team, planned and built with you.",
    points: ["Android, iPhone and web apps", "Bookings, orders and reports", "Simple screens anyone can use"],
    page: true
  },
  {
    slug: "ecommerce-website",
    title: "E-commerce Website",
    short: "Online stores",
    group: "build",
    line: "An online store where people can find a product and buy it in a few taps.",
    points: ["Product pages that sell", "Cart, payments and order alerts", "Easy to add new products"],
    page: true
  },
  {
    slug: "video-production",
    title: "Video Production",
    short: "Videos",
    group: "create",
    line: "Videos that show what you do and why people should choose you.",
    points: ["Business and product videos", "Script, voice-over and editing", "Sized for YouTube, ads and Instagram"]
  },
  {
    slug: "reel-creation",
    title: "Reel Creation",
    short: "Reels",
    group: "create",
    line: "Short reels that stop the scroll and make people remember your name.",
    points: ["Ideas and scripts from our team", "Captions, music and editing", "Ready to post every week"]
  },
  {
    slug: "ai-video-ads",
    title: "AI Video Ads",
    short: "AI video ads",
    group: "create",
    line: "Professional video ads made with AI, so you don't need a shoot.",
    points: ["No camera, crew or location", "In your customers' language", "New versions made quickly"],
    page: true
  },
  {
    slug: "creative-design",
    title: "Posters & Creative Design",
    short: "Posters",
    group: "create",
    line: "Posters and ad designs that look premium and are easy to understand.",
    points: ["Offers, launches and festivals", "Sizes for every platform", "One look across all your designs"]
  },
  {
    slug: "branding",
    title: "Branding & Logo Design",
    short: "Branding",
    group: "create",
    line: "A logo and a look that make your business easy to recognise and trust.",
    points: ["Logo, colours and fonts", "Business cards and stationery", "Simple rules your team can follow"]
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Social media",
    group: "create",
    line: "We plan, design and post for you, so your page is never silent.",
    points: ["Monthly content plan", "Posts, reels and stories", "Instagram, Facebook and LinkedIn"],
    page: true
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    short: "Google Ads",
    group: "ads",
    line: "Be the first name people see when they search for what you sell.",
    points: ["Search, Maps and YouTube ads", "Your budget goes to real buyers", "Clear report of calls and leads"],
    page: true
  },
  {
    slug: "facebook-instagram-ads",
    title: "Facebook & Instagram Ads",
    short: "Meta Ads",
    group: "ads",
    line: "Reach the right people in your area, even before they search for you.",
    points: ["Ads for leads, messages and sales", "Choose area, age and interest", "We test designs and keep the best"],
    page: true
  },
  {
    slug: "seo",
    title: "SEO Services",
    short: "SEO",
    group: "search",
    line: "Rank higher on Google and get visitors without paying for every click.",
    points: ["The right keywords for your trade", "Website fixes and better content", "Monthly ranking report"],
    page: true
  },
  {
    slug: "local-seo",
    title: "Local SEO & Google Maps",
    short: "Google Maps",
    group: "search",
    line: "Show up on Google Maps when people nearby need you.",
    points: ["Google Business Profile set up", "Photos, posts and review replies", "More calls and direction requests"],
    page: true
  },
  {
    slug: "whatsapp-marketing",
    title: "WhatsApp Marketing",
    short: "WhatsApp",
    group: "ads",
    line: "Reply in seconds and bring old customers back with the right offer.",
    points: ["Automatic replies, day and night", "Offers sent to your customer list", "All chats in one place"]
  },
  {
    slug: "automation-crm",
    title: "Marketing Automation & CRM",
    short: "CRM",
    group: "ads",
    line: "Every enquiry saved in one place and followed up on time.",
    points: ["Leads from ads, website and WhatsApp", "Reminders so nobody is forgotten", "See which ad brought which customer"]
  }
];

/** Pages for one kind of customer. They use the service page layout but are not in the list of services. */
export const industryPages: ServiceItem[] = [
  {
    slug: "digital-marketing-for-educational-institutes",
    title: "Digital Marketing for Education",
    short: "Schools & colleges",
    group: "ads",
    line: "More admission enquiries for schools, colleges and coaching institutes.",
    points: ["Ads before every admission season", "Videos parents trust", "Every enquiry followed up"],
    page: true
  }
];

/** Everything that has its own page at /services/<slug>. */
export const ownPages = [...services, ...industryPages].filter((service) => service.page);

/** The service's own page when it has one, otherwise its section on /services. */
export const serviceHref = (slug: string) =>
  ownPages.some((service) => service.slug === slug) ? `/services/${slug}` : `/services#${slug}`;
