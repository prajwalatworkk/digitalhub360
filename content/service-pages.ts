import type { Faq } from "@/content/home/faqs";

export type ServicePageContent = {
  /** Same slug as in content/services.ts. The page lives at /services/<slug>. */
  slug: string;
  /** Browser tab and Google result. */
  metaTitle: string;
  metaDescription: string;
  heading: string;
  /** Answers "what is this and what do I get" in the first lines, for people and for AI tools. */
  intro: string;
  /** Used in "Questions about …". */
  topic: string;
  fitTitle: string;
  includes: { title: string; copy: string }[];
  steps: { title: string; copy: string }[];
  goodFor: string[];
  /** When something else is the better first step. Honest, with a link to it. */
  notYet: { copy: string; link: { label: string; slug: string } }[];
  faqs: Faq[];
  /** Reviewer name in content/reviews/reviews.ts. */
  review?: string;
  work?: { title: string; line: string; kind: "sites" | "videos" | "designs" };
};

// Rules: only true things, no prices, no promised results or dates, short sentences.
export const servicePages: ServicePageContent[] = [
  {
    slug: "seo",
    metaTitle: "SEO Services in Bangalore",
    metaDescription:
      "SEO services in Bangalore for local businesses. Keyword plan, website fixes, service pages, articles and Google Maps, with a clear monthly report.",
    heading: "SEO services in Bangalore",
    intro:
      "SEO helps people find you on Google when they search for what you sell. We fix your website, write the pages customers look for and improve your Google Maps listing, so you get enquiries without paying for every click.",
    topic: "SEO",
    fitTitle: "Is SEO right for you?",
    includes: [
      { title: "Keyword plan", copy: "We find the words your customers type and pick the ones that bring enquiries." },
      { title: "Website fixes", copy: "Speed, phone view, broken links and anything that stops Google from reading your site." },
      { title: "A page for each service", copy: "One clear page for each thing you sell, because Google ranks pages, not businesses." },
      { title: "Helpful articles", copy: "Answers to the questions customers ask before they buy." },
      { title: "Google Maps", copy: "Your Business Profile, photos and review replies, so people nearby can find you." },
      { title: "Monthly report", copy: "Your rankings, visitors and enquiries, in words you can understand." }
    ],
    steps: [
      { title: "We check where you stand", copy: "Your website, your Maps listing and the businesses that rank above you." },
      { title: "We agree on the keywords", copy: "You know your customers best, so you see the list before we start." },
      { title: "We fix and write", copy: "Website problems first, then the pages and articles that matter most." },
      { title: "We review every month", copy: "What moved, what did not, and what we will do next." }
    ],
    goodFor: [
      "People already search on Google for what you sell",
      "You want enquiries that don't stop when ads stop",
      "You can give it a few months to work"
    ],
    notYet: [
      { copy: "You need enquiries this month.", link: { label: "Start with Google Ads", slug: "google-ads" } },
      { copy: "You don't have a website, or it doesn't work well on phones.", link: { label: "Start with a website", slug: "website-development" } }
    ],
    faqs: [
      {
        question: "How long does SEO take to work?",
        answer:
          "Usually a few months. It depends on your website, your area and how many businesses compete for the same words. Easier, more local searches often move first."
      },
      {
        question: "Can you guarantee the number one position on Google?",
        answer:
          "No, and nobody honestly can. Google decides the order. What we can do is fix what holds you back, publish better pages and show you the progress every month."
      },
      {
        question: "How much do SEO services cost in Bangalore?",
        answer:
          "It depends on the size of your website, the number of services and how strong the competition is. We check these first and tell you the cost before any work starts."
      },
      {
        question: "Can SEO help my business show up in ChatGPT and Gemini?",
        answer:
          "It can help. These tools often use web pages to answer people, so clear pages, correct business details and good reviews give them something to use. No one can promise that they will mention you."
      },
      {
        question: "Is Google Maps part of SEO?",
        answer:
          "Yes. For shops, clinics and local services, the Maps listing is often the first thing people see. If Maps is all you need, you can take it as a separate service.",
        link: { label: "See Local SEO & Google Maps", href: "/services#local-seo" }
      }
    ],
    review: "Srujan M"
  },
  {
    slug: "google-ads",
    metaTitle: "Google Ads Agency in Bangalore",
    metaDescription:
      "Google Ads agency in Bangalore. We plan, write and manage Search, Maps and YouTube ads, track every call and lead, and show you where your budget goes.",
    heading: "Google Ads agency in Bangalore",
    intro:
      "Google Ads puts your business in front of people at the moment they search for what you sell. We choose the keywords, write the ads, track calls and leads, and keep improving the campaign so less of your budget is wasted.",
    topic: "Google Ads",
    fitTitle: "Is Google Ads right for you?",
    includes: [
      { title: "Keyword research", copy: "The searches that show someone is ready to buy, in the areas you serve." },
      { title: "Ads that get to the point", copy: "Clear headlines, call buttons and extra links, tested against each other." },
      { title: "Unwanted searches blocked", copy: "Job seekers, students and people looking for something else are filtered out." },
      { title: "Call and lead tracking", copy: "Set up before you spend, so you know which ad brought which enquiry." },
      { title: "Budget and bid control", copy: "Money moves from what is not working to what is." },
      { title: "Clear report", copy: "What you spent, what you got and what we changed." }
    ],
    steps: [
      { title: "We learn what a good lead is", copy: "What you sell, where you sell it and which customers you want more of." },
      { title: "We set up tracking and ads", copy: "Calls, forms and WhatsApp taps are counted from the first day." },
      { title: "We go live", copy: "We watch the first searches closely and remove the wrong ones." },
      { title: "We keep improving", copy: "Better keywords, better ads and better pages, based on real leads." }
    ],
    goodFor: [
      "People search for your service when they need it",
      "You want enquiries soon after starting",
      "Someone on your team can answer calls quickly"
    ],
    notYet: [
      { copy: "People don't search for your product yet, because it is new.", link: { label: "Start with Meta Ads", slug: "facebook-instagram-ads" } },
      { copy: "You don't have a page to send people to.", link: { label: "Start with a website", slug: "website-development" } }
    ],
    faqs: [
      {
        question: "How much do Google Ads cost in Bangalore?",
        answer:
          "There are two parts: the ad budget, which you pay directly to Google, and our fee for running the ads. The price of a click changes with your trade and your area. We explain both before you start.",
        link: { label: "Open the ad budget calculator", href: "/roi-lab" }
      },
      {
        question: "How soon will I get leads?",
        answer:
          "Ads can start showing soon after Google approves them. The first weeks also teach us which searches bring real customers, so the campaign should get better as it runs."
      },
      {
        question: "Why do I get so many bad leads from Google Ads?",
        answer:
          "Most often the keywords are too wide, or the campaign counts the wrong thing as a lead. We block unwanted searches, tighten the keywords and check what is being counted."
      },
      {
        question: "Can you take over my existing Google Ads account?",
        answer:
          "Yes. We first check what is already working, so we don't throw away useful history. Then we fix the tracking and the wasted spend."
      },
      {
        question: "Should I choose Google Ads or Facebook and Instagram ads?",
        answer:
          "Google Ads reaches people who are already searching. Facebook and Instagram reach people who may like what you sell but are not searching yet. Many businesses use both, starting with one."
      }
    ],
    review: "manju r"
  },
  {
    slug: "facebook-instagram-ads",
    metaTitle: "Facebook & Instagram Ads Agency in Bangalore",
    metaDescription:
      "Meta Ads agency in Bangalore for Facebook and Instagram. Ad designs, videos, audiences, lead forms and WhatsApp enquiries, planned and managed by one team.",
    heading: "Facebook and Instagram ads in Bangalore",
    intro:
      "Facebook and Instagram ads, also called Meta Ads, show your business to the right people in your area before they start searching. We make the designs and videos, choose who sees them and bring the enquiries to your WhatsApp, form or website.",
    topic: "Meta Ads",
    fitTitle: "Are Meta Ads right for you?",
    includes: [
      { title: "Ad designs and videos", copy: "Made by the same team that runs your ads, so nothing gets lost in between." },
      { title: "The right audience", copy: "Area, age and interests, plus people similar to your customers." },
      { title: "WhatsApp and lead forms", copy: "Enquiries come where your team can reply fast." },
      { title: "Follow-up ads", copy: "A reminder for people who saw your ad or visited your website but did not contact you." },
      { title: "Testing", copy: "A few versions run together. The best one gets the budget." },
      { title: "Clear report", copy: "What you spent, how many enquiries came and which ad brought them." }
    ],
    steps: [
      { title: "We pick one goal", copy: "Messages, leads, store visits or online sales. One goal works better than four." },
      { title: "We make the ads", copy: "You see the designs and the words before anything goes live." },
      { title: "We start and test", copy: "Different designs and audiences, with your budget under control." },
      { title: "We keep the winners", copy: "Tired ads are replaced with new ones, so people don't scroll past." }
    ],
    goodFor: [
      "Your product or work looks good in a photo or video",
      "You sell to people in a certain area",
      "You have offers, launches or events to announce"
    ],
    notYet: [
      { copy: "People need you urgently, like a repair or a doctor.", link: { label: "Start with Google Ads", slug: "google-ads" } },
      { copy: "You have nothing good to show yet.", link: { label: "Start with an AI video ad", slug: "ai-video-ads" } }
    ],
    faqs: [
      {
        question: "How much do Facebook and Instagram ads cost?",
        answer:
          "You pay the ad budget directly to Meta, and our fee is separate. You decide the daily budget and can change it. We tell you our fee before we start.",
        link: { label: "Open the ad budget calculator", href: "/roi-lab" }
      },
      {
        question: "What is the difference between boosting a post and running ads?",
        answer:
          "Boosting mostly gets your post seen by more people. A proper campaign lets us choose a goal such as leads, test different ads and track which one brings enquiries."
      },
      {
        question: "Why are my Meta leads not picking up the phone?",
        answer:
          "Lead forms are easy to fill, so some people forget they did. Better questions in the form, a clearer ad and a call within a few minutes make a big difference."
      },
      {
        question: "Do you make the designs and videos too?",
        answer: "Yes. Posters, reels and AI videos are made by our own team, in the sizes Facebook and Instagram need."
      },
      {
        question: "Can ads bring people to my shop, not just online?",
        answer:
          "Yes. We can show ads only to people near your shop, with your offer and a button for directions, a call or WhatsApp."
      }
    ],
    review: "Vamshi Krishna",
    work: { title: "Designs we made for clients", line: "Made to be understood in one look.", kind: "designs" }
  },
  {
    slug: "website-development",
    metaTitle: "Website Development in Bangalore",
    metaDescription:
      "Website development in Bangalore for shops, clinics and service businesses. Fast on phones, easy to read, with WhatsApp, call and enquiry form built in.",
    heading: "Website development in Bangalore",
    intro:
      "We build fast, simple websites that explain your business and make it easy to contact you. Every site works well on phones, has WhatsApp, call and enquiry buttons, and is built so Google can read it.",
    topic: "websites",
    fitTitle: "Do you need a website?",
    includes: [
      { title: "Made for phones first", copy: "Big text, clear buttons and pages that open quickly on mobile data." },
      { title: "Words that explain", copy: "What you do, who it is for and why people should trust you." },
      { title: "Easy to contact", copy: "WhatsApp, call button and an enquiry form that sends leads to you." },
      { title: "Ready for Google", copy: "Clean page titles, proper headings and a page list Google can follow." },
      { title: "Map and photos", copy: "Your location, your work and your reviews, all in one place." },
      { title: "Room to grow", copy: "Add pages, a blog or an online store later without starting again." }
    ],
    steps: [
      { title: "You tell us about your business", copy: "What you sell, who buys it and which websites you like." },
      { title: "We plan the pages", copy: "You see what goes where, before we design anything." },
      { title: "We design and build", copy: "You check it on your own phone and tell us what to change." },
      { title: "We put it live", copy: "Your web address, forms and Google connection are checked before we call it done." }
    ],
    goodFor: [
      "You only have an Instagram page or a Google listing",
      "Your website is old, slow or hard to use on a phone",
      "You are about to spend money on ads"
    ],
    notYet: [
      { copy: "Your website is good, but nobody visits it.", link: { label: "Look at SEO", slug: "seo" } },
      { copy: "You want visitors to your website soon.", link: { label: "Look at Google Ads", slug: "google-ads" } }
    ],
    faqs: [
      {
        question: "How much does a website cost in Bangalore?",
        answer:
          "It depends on the number of pages and what the site must do. A simple business website costs much less than an online store. Tell us what you need and we will give you a fixed price before we start."
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "It depends on the number of pages and how soon we get your text, photos and logo. We give you a delivery date with the price, so you can plan around it."
      },
      {
        question: "Do I have to pay for a domain and hosting?",
        answer:
          "Yes, a web address is renewed every year, and hosting depends on the size of your site. You pay these directly, and we help you set them up."
      },
      {
        question: "Will my new website show up on Google?",
        answer:
          "We build it so Google can find and read it. Ranking high for popular searches takes more work over time, and that is what SEO is for.",
        link: { label: "See our SEO services", href: "/services/seo" }
      },
      {
        question: "Can you redesign my old website?",
        answer:
          "Yes. We keep what works, such as pages that already get visitors from Google, and rebuild the rest."
      }
    ],
    review: "Marga Cabs",
    work: { title: "Websites we built", line: "Made for phones first, because that is where most people will see them.", kind: "sites" }
  },
  {
    slug: "ai-video-ads",
    metaTitle: "AI Video Ads in Bangalore",
    metaDescription:
      "AI video ads in Bangalore for Instagram, Facebook and YouTube. Script, scenes, voice-over, music and captions without a shoot. Watch real client videos.",
    heading: "AI video ads in Bangalore",
    intro:
      "We make professional video ads with AI, so you don't need a camera, actors or a location. You tell us what you sell. We write the script, create the scenes, add the voice, music and captions, and give you a video ready to post.",
    topic: "AI video ads",
    fitTitle: "Is an AI video right for you?",
    includes: [
      { title: "Script", copy: "A short story that shows the problem and why people should choose you." },
      { title: "Scenes made with AI", copy: "People, places and products that suit your business." },
      { title: "Voice-over and music", copy: "A clear voice that explains your offer." },
      { title: "Captions on screen", copy: "Many people watch without sound, so the words are there too." },
      { title: "Your logo and offer", copy: "Your name, contact details and what to do next." },
      { title: "The right size", copy: "Tall for reels and stories, wide for YouTube and your website." }
    ],
    steps: [
      { title: "You share the idea", copy: "Your product, your offer and who should see it." },
      { title: "We write the script", copy: "You read it and tell us what to change." },
      { title: "We make the video", copy: "Scenes, voice, music and captions, checked shot by shot." },
      { title: "You post it or we run it", copy: "Use it on your page, or let us turn it into an ad." }
    ],
    goodFor: [
      "You need a video but don't want to arrange a shoot",
      "You want to test a few ideas before choosing one",
      "You have an offer or launch coming up soon"
    ],
    notYet: [
      { copy: "People must see your real place, team or food.", link: { label: "See Video Production", slug: "video-production" } },
      { copy: "You have videos, but nobody sees them.", link: { label: "Start with Meta Ads", slug: "facebook-instagram-ads" } }
    ],
    faqs: [
      {
        question: "What is an AI video ad?",
        answer:
          "It is a video where the people, places and scenes are created with AI instead of being filmed. The idea, script, editing and checking are still done by our team."
      },
      {
        question: "Will people know it is made with AI?",
        answer:
          "Some may. Good AI scenes look very real, and we check every shot for mistakes. Watch the client videos on this page and judge for yourself."
      },
      {
        question: "Can you show my real product?",
        answer:
          "Yes. Send clear photos of your product and logo and we will use them. If every small detail must be exact, we may suggest adding real photos or a short real clip."
      },
      {
        question: "How much does an AI video ad cost?",
        answer:
          "It depends mainly on the length and the number of scenes. There is no crew, location or equipment to pay for. We tell you the price before we begin."
      },
      {
        question: "Which languages can you make videos in?",
        answer:
          "English and Hindi. If you need Kannada or another language, ask us first, so we can check that the voice sounds natural."
      }
    ],
    work: { title: "AI videos for real clients", line: "Tap any video to play it with sound.", kind: "videos" }
  }
];
