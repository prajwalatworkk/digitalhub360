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
  /** The different names people search for this service by. Only kinds of work we really do. */
  kinds: { title: string; items: { title: string; copy: string; link?: { label: string; slug: string } }[] };
  steps: { title: string; copy: string }[];
  goodFor: string[];
  /** When something else is the better first step. Honest, with a link to it. */
  notYet: { copy: string; link: { label: string; slug: string } }[];
  faqs: Faq[];
  /** Reviewer name in content/reviews/reviews.ts. */
  review?: string;
  work?: { title: string; line: string; kind: "sites" | "videos" | "designs" | "software"; /** Client or product names, in order. */ only?: string[] };
};

// Words come from Google's own search suggestions for Bangalore (Dec 2026). Use each one where it reads naturally;
// repeating them lowers the ranking. "Best" and "company" appear only as questions, never as claims about us.
// Rules: only true things, no prices, no promised results or dates, short sentences.
export const servicePages: ServicePageContent[] = [
  {
    slug: "seo",
    metaTitle: "SEO Services in Bangalore | SEO Agency",
    metaDescription:
      "SEO agency in Bangalore for small and local businesses. Local SEO, e-commerce SEO, website fixes, content and Google Maps, with a clear monthly report.",
    heading: "SEO services in Bangalore",
    intro:
      "We are an SEO agency in Bangalore that helps people find you on Google when they search for what you sell. We fix your website, write the pages customers look for and improve your Google Maps listing.",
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
    kinds: {
      title: "SEO for your kind of business",
      items: [
        { title: "Local SEO", copy: "For shops, clinics and services that want customers from nearby areas and Google Maps.", link: { label: "See Local SEO", slug: "local-seo" } },
        { title: "E-commerce SEO", copy: "Product and category pages that show up when people search for what you sell online." },
        { title: "Small business SEO", copy: "We start with the few searches that can bring enquiries, not a hundred that look good in a report." },
        { title: "AI search (AI SEO)", copy: "Clear answers and correct business details, so ChatGPT, Gemini and Google's AI answers can understand you." }
      ]
    },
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
        question: "How do I choose the best SEO company in Bangalore?",
        answer:
          "Ask to see their work, what they will do each month and how they report it. Be careful with anyone who promises the first position or a fixed date. A good SEO company also tells you when SEO is not what you need first."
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
        link: { label: "See Local SEO & Google Maps", href: "/services/local-seo" }
      }
    ],
    review: "Srujan M"
  },
  {
    slug: "google-ads",
    metaTitle: "Google Ads Agency in Bangalore | PPC Services",
    metaDescription:
      "Google Ads and PPC agency in Bangalore. Google Ads management for Search, Maps and YouTube, with lead generation, call tracking and clear reports.",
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
    kinds: {
      title: "Google Ads services we offer",
      items: [
        { title: "Search ads (PPC)", copy: "Text ads on Google Search. You pay per click, only when someone taps your ad." },
        { title: "Lead generation", copy: "Performance marketing built around calls, forms and WhatsApp enquiries, for services and real estate." },
        { title: "Maps and local ads", copy: "Show up when people nearby look for a business like yours." },
        { title: "YouTube ads", copy: "Short videos shown to people in the areas and age groups you choose.", link: { label: "We can make the video too", slug: "ai-video-ads" } }
      ]
    },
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
        question: "How do I choose the best Google Ads agency in Bangalore?",
        answer:
          "Ask how they track leads, how often they check the search terms and whether you can see where the money goes. A good Google Ads expert talks about enquiries and customers, not only clicks."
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
    metaTitle: "Meta Ads Agency in Bangalore | Facebook & Instagram",
    metaDescription:
      "Meta Ads agency in Bangalore. Facebook ads and Instagram ads for leads, WhatsApp enquiries and sales, with designs, videos and reports from one team.",
    heading: "Facebook and Instagram ads in Bangalore",
    intro:
      "We are a Meta Ads agency in Bangalore. We show your business to the right people on Facebook and Instagram, before they start searching. We make the designs and videos, choose who sees them and bring enquiries to your WhatsApp, form or website.",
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
    kinds: {
      title: "Facebook and Instagram ads we run",
      items: [
        { title: "Instagram ads", copy: "Reels, stories and posts that reach people beyond your followers." },
        { title: "Facebook ads", copy: "Good for local offers and for reaching families and older buyers." },
        { title: "Lead generation ads", copy: "A short form opens inside the app, so people can enquire in a few taps." },
        { title: "WhatsApp ads", copy: "One tap on the ad opens a chat with your business.", link: { label: "See WhatsApp marketing", slug: "whatsapp-marketing" } }
      ]
    },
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
        question: "How much do Facebook and Instagram ads cost in India?",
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
        question: "How do I choose the best Meta Ads agency in Bangalore?",
        answer:
          "Look at the ads they have made, ask how they test them and what they count as a result. Likes and views are nice, but enquiries and sales are what you are paying for."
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
    review: "Afthaz Mohammed",
    work: { title: "Designs we made for clients", line: "Made to be understood in one look.", kind: "designs" }
  },
  {
    slug: "website-development",
    metaTitle: "Website Design & Development in Bangalore",
    metaDescription:
      "Website design and development in Bangalore for small businesses, shops and clinics. Business websites, e-commerce stores, landing pages and redesigns.",
    heading: "Website design and development in Bangalore",
    intro:
      "We design and build fast, simple websites that explain your business and make it easy to contact you. Every site works well on phones, has WhatsApp, call and enquiry buttons, and is built so Google can read it.",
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
    kinds: {
      title: "Websites we design and develop",
      items: [
        { title: "Business websites", copy: "Your services, work, reviews and contact details on a few clear pages." },
        { title: "E-commerce websites", copy: "An online store with products, cart and payments.", link: { label: "See e-commerce websites", slug: "ecommerce-website" } },
        { title: "Landing pages", copy: "One page for one offer, made for your Google or Instagram ads." },
        { title: "Website redesign", copy: "A new design for an old website, without losing the pages that already work." }
      ]
    },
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
        question: "How much does website development cost in Bangalore?",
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
        question: "How do I choose the best website development company in Bangalore?",
        answer:
          "Open their websites on your phone first. Check that they load fast, read clearly and make it easy to call. Then ask who writes the content, what the price covers and who helps you after it goes live."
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
    slug: "app-development",
    metaTitle: "Mobile App Development in Bangalore | Android & iOS",
    metaDescription:
      "Mobile app development in Bangalore for small businesses and startups. Android, iPhone and web apps for bookings, orders and your team, planned with you.",
    heading: "Mobile app development in Bangalore",
    intro:
      "We plan, design and build Android, iPhone and web apps for small businesses and startups. Your app can take bookings and orders, or help your team with daily work. You see every screen before we build it.",
    topic: "app development",
    fitTitle: "Do you need an app?",
    includes: [
      { title: "Screens planned first", copy: "You see and approve a drawing of every screen before we write any code." },
      { title: "Easy to use", copy: "Big buttons, few steps and words your customers already know." },
      { title: "Login and alerts", copy: "People sign in with their phone or email and get a message when something changes." },
      { title: "Payments, if you need them", copy: "UPI, cards and wallets through a payment company you choose with us." },
      { title: "A control page for you", copy: "See bookings, orders and customers in one place, and change prices yourself." },
      { title: "Help with the app stores", copy: "We prepare the pictures, words and forms for Google Play and the App Store." }
    ],
    kinds: {
      title: "Apps we design and develop",
      items: [
        { title: "Booking apps", copy: "For salons, clinics, classes and services. Customers pick a time and get a reminder." },
        { title: "Ordering and shopping apps", copy: "For shops and restaurants with regular customers who order again and again.", link: { label: "See e-commerce websites", slug: "ecommerce-website" } },
        { title: "Apps for your team", copy: "Attendance, visits, stock, bills and reports, in place of paper and many Excel files." },
        { title: "First version for startups", copy: "Only the main feature, so real people can try your idea before you spend more." },
        { title: "Android and iPhone apps", copy: "One plan for both phones, or start with the one your customers use most." },
        { title: "Web apps", copy: "Opens in the browser on any phone or computer. Nothing to install." }
      ]
    },
    steps: [
      { title: "You tell us the problem", copy: "Who will use the app, and what they do today without it." },
      { title: "We list the features", copy: "What goes in now, what can wait, and one fixed price for the first version." },
      { title: "We design the screens", copy: "You tap through them on your phone and tell us what to change." },
      { title: "We build and you test", copy: "You use the app yourself while we fix what comes up." },
      { title: "We put it live", copy: "On Google Play, the App Store or only for your team, in your own accounts." }
    ],
    goodFor: [
      "The same customers book or order from you often",
      "Your team still works from paper, calls and Excel files",
      "You have a startup idea and want to test it with real people"
    ],
    notYet: [
      { copy: "Most people will visit you only once.", link: { label: "Start with a website", slug: "website-development" } },
      { copy: "You only need replies and offers on WhatsApp.", link: { label: "See WhatsApp marketing", slug: "whatsapp-marketing" } }
    ],
    faqs: [
      {
        question: "How much does app development cost in Bangalore?",
        answer:
          "It depends on the number of screens, whether you need Android, iPhone or both, and features like payments or maps. An app for one phone type with a few screens costs much less than a big one. Tell us what it must do and we will give you a fixed price before we start."
      },
      {
        question: "How long does it take to build an app?",
        answer:
          "It depends on the features. A small first version is much quicker than a full app. We give you a delivery date with the price. Google and Apple also check every app before it goes live, and that takes extra time."
      },
      {
        question: "Do I need an app or a website?",
        answer:
          "Start with a website if new customers must find you on Google. Choose an app if the same people will use it again and again. Many businesses need the website first.",
        link: { label: "See website development", href: "/services/website-development" }
      },
      {
        question: "Should I start with Android or iPhone?",
        answer:
          "Most phones in India are Android, so many businesses start there. If your customers mostly use iPhones, start with iPhone, or plan both together."
      },
      {
        question: "What do I pay after the app is live?",
        answer:
          "Google Play takes a one-time registration fee and Apple takes a yearly fee. You may also pay for the server that stores your data. Phones change every year, so an app needs updates too. We tell you these costs with the price."
      },
      {
        question: "Will the app be in my name?",
        answer: "Yes. It goes live from your own Google Play and Apple accounts, so it stays yours."
      },
      {
        question: "How do I choose the best mobile app development company in Bangalore?",
        answer:
          "Ask to use something they built, on your own phone. Then ask what the first version includes, whose name the app will be in, and who fixes problems after it goes live."
      }
    ],
    work: {
      title: "Software we built and run",
      line: "Our own tools, made for small businesses. Open one and have a look.",
      kind: "software",
      only: ["Weflux", "SheetPilot", "EmbedCMS"]
    }
  },
  {
    slug: "ai-video-ads",
    metaTitle: "AI Video Production & Ads in Bangalore",
    metaDescription:
      "AI video production agency in Bangalore. AI video ads, product videos, explainers and reels with script, voice-over and captions. Watch real client videos.",
    heading: "AI video ads in Bangalore",
    intro:
      "We are an AI video production agency in Bangalore. You tell us what you sell. We write the script, create the scenes with AI, add the voice, music and captions, and give you a video ready to post. No camera, actors or location needed.",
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
    kinds: {
      title: "AI videos we make",
      items: [
        { title: "AI ads for Instagram and Facebook", copy: "Short videos with one clear offer, made to stop the scroll." },
        { title: "AI product videos", copy: "Your product shown in use, in places that would be costly to film." },
        { title: "AI explainer videos", copy: "A simple story that explains your service or app." },
        { title: "AI reels", copy: "Regular videos for your page, in the same style and voice.", link: { label: "See reel creation", slug: "reel-creation" } }
      ]
    },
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
        question: "Do you make AI videos for businesses outside Bangalore?",
        answer:
          "Yes. There is no shoot, so everything can be shared online. We can make AI video ads for businesses anywhere in India."
      },
      {
        question: "Which languages can you make videos in?",
        answer:
          "English and Hindi. If you need Kannada or another language, ask us first, so we can check that the voice sounds natural."
      }
    ],
    work: { title: "AI videos for real clients", line: "Tap any video to play it with sound.", kind: "videos" }
  },
  {
    slug: "social-media-marketing",
    metaTitle: "Social Media Marketing Agency in Bangalore",
    metaDescription:
      "Social media marketing agency in Bangalore. Social media management for Instagram, Facebook and LinkedIn with content plan, designs, reels and captions.",
    heading: "Social media marketing agency in Bangalore",
    intro:
      "We plan, design and post for you on Instagram, Facebook and LinkedIn, so your page is never silent. You get one team for ideas, posters, reels and captions, and a page that makes people trust you before they call.",
    topic: "social media",
    fitTitle: "Is social media right for you?",
    includes: [
      { title: "Monthly content plan", copy: "You see what will be posted and when, before the month starts." },
      { title: "Posts and posters", copy: "Designs in your colours for offers, festivals and everyday posts." },
      { title: "Reels", copy: "Ideas, scripts, editing and captions, made for people who scroll fast." },
      { title: "Captions that sound human", copy: "Short, clear words that tell people what to do next." },
      { title: "A page that looks ready", copy: "Profile photo, bio, highlights and contact buttons set up properly." },
      { title: "Monthly report", copy: "What people liked, saved and asked about, and what we will do more of." }
    ],
    kinds: {
      title: "Social media services we offer",
      items: [
        { title: "Instagram marketing", copy: "Posts, reels and stories for shops, clinics, restaurants and brands." },
        { title: "Social media management", copy: "We look after the full calendar, so you don't have to think of a new post every day." },
        { title: "LinkedIn marketing", copy: "For companies that sell to other companies, and founders who want to be known." },
        { title: "Social media advertising", copy: "Paid ads that take your best posts to new people in your area.", link: { label: "See Facebook and Instagram ads", slug: "facebook-instagram-ads" } }
      ]
    },
    steps: [
      { title: "We learn your business", copy: "What you sell, who buys it and what they ask you every day." },
      { title: "We plan the month", copy: "You get the content plan and tell us what to change." },
      { title: "We design and post", copy: "You approve the designs, and we put them up on time." },
      { title: "We learn and improve", copy: "Next month has more of what worked and less of what did not." }
    ],
    goodFor: [
      "People check your Instagram before they buy from you",
      "You have good work to show, but no time to post",
      "You want people to remember your name"
    ],
    notYet: [
      { copy: "You need enquiries quickly. Posts alone are slow.", link: { label: "Start with Meta Ads", slug: "facebook-instagram-ads" } },
      { copy: "Customers search on Google when they need you.", link: { label: "Start with Local SEO", slug: "local-seo" } }
    ],
    faqs: [
      {
        question: "How much does social media marketing cost in India?",
        answer:
          "It depends on how many posts and reels you need each month, and on how many platforms. Tell us your goal and we will give you a clear monthly cost before we start. Ad budget, if you want ads, is separate."
      },
      {
        question: "How many posts should my business put up every month?",
        answer:
          "Fewer good posts are better than many weak ones. A steady plan you can keep for months works better than posting every day for two weeks and then stopping."
      },
      {
        question: "How do I choose the best social media marketing agency in Bangalore?",
        answer:
          "Look at the work they have done for other businesses and check that it does not all look the same. Ask who writes the content, who approves it and what the report will show."
      },
      {
        question: "Will social media bring me customers?",
        answer:
          "It builds trust and keeps your name in front of people, which helps them choose you later. For quick enquiries, posts work best together with ads."
      },
      {
        question: "Do I need to be in the videos?",
        answer:
          "No. We can use your products, your place, designs or AI videos. If you are happy to be on camera, even short clips from your phone help people trust you.",
        link: { label: "See AI video ads", href: "/services/ai-video-ads" }
      }
    ],
    review: "Vamshi Krishna",
    work: { title: "Posts we designed for clients", line: "Each brand has its own look.", kind: "designs", only: ["Vanatva", "Incept Living", "Hanket", "Astro Siddhi"] }
  },
  {
    slug: "local-seo",
    metaTitle: "Local SEO & Google Maps Services in Bangalore",
    metaDescription:
      "Local SEO services in Bangalore. Google Business Profile (Google My Business) setup, photos, posts and review replies, so nearby customers find you on Maps.",
    heading: "Local SEO services in Bangalore",
    intro:
      "Local SEO helps your business show up on Google Maps and in \"near me\" searches when people in your area need you. We set up and look after your Google Business Profile, your photos, your reviews and the pages on your website that Google checks.",
    topic: "local SEO",
    fitTitle: "Is local SEO right for you?",
    includes: [
      { title: "Google Business Profile", copy: "Right category, services, timings, area and contact details, filled in completely." },
      { title: "Photos that help people decide", copy: "Your place, your work and your team, added regularly." },
      { title: "Regular posts", copy: "Offers and updates on your profile, so it never looks closed." },
      { title: "Reviews and replies", copy: "A simple way to ask happy customers for a review, and a polite reply to each one." },
      { title: "Same details everywhere", copy: "Your name, address and phone number match on Google, your website and listing sites." },
      { title: "Pages for your areas", copy: "Website pages for the places you really serve, with useful details for each." }
    ],
    kinds: {
      title: "Local SEO for nearby customers",
      items: [
        { title: "Google Maps ranking", copy: "Google looks at how near you are, how well you match the search and how well known you are. We work on the last two." },
        { title: "Google My Business setup", copy: "It is now called Google Business Profile. We create it, or fix the one you have." },
        { title: "More than one branch", copy: "Each real office or shop gets its own profile, with its own photos and reviews." },
        { title: "Local website pages", copy: "Your website and your Maps listing support each other.", link: { label: "See SEO services", slug: "seo" } }
      ]
    },
    steps: [
      { title: "We check your listing", copy: "What is missing, what is wrong and who shows up above you nearby." },
      { title: "We fix the basics", copy: "Category, services, photos, timings and matching details everywhere." },
      { title: "We keep it active", copy: "New photos, posts and review replies, month after month." },
      { title: "We show you the result", copy: "Calls, direction requests and the searches that found you." }
    ],
    goodFor: [
      "You have a shop, clinic, office or restaurant people visit",
      "You serve certain areas, like repairs, cabs or home services",
      "Your competitors show up on Maps and you don't"
    ],
    notYet: [
      { copy: "You only sell online, all over India.", link: { label: "Look at SEO", slug: "seo" } },
      { copy: "You need calls this week.", link: { label: "Start with Google Ads", slug: "google-ads" } }
    ],
    faqs: [
      {
        question: "How do I get my business to the top of Google Maps?",
        answer:
          "Complete your profile, choose the right category, add real photos, collect genuine reviews and reply to them. How close the customer is also matters, so nobody can be first for every person in every area."
      },
      {
        question: "How much does local SEO cost?",
        answer:
          "It depends on the number of branches and what shape your profile and website are in. We check them first and tell you the monthly cost before we start."
      },
      {
        question: "Can you get me more Google reviews?",
        answer:
          "We make it easy for your real customers to leave one, with a link or QR code and a short message. We don't buy or write reviews. Google removes fake ones and can suspend the profile."
      },
      {
        question: "My Google listing is suspended or has the wrong details. Can you help?",
        answer:
          "Yes. We check the reason, correct the details and send the request to Google with the right papers. Google makes the final decision."
      },
      {
        question: "Do I need a website for local SEO?",
        answer:
          "You can start without one. But a simple website with your services and areas gives Google more to trust, and gives customers a reason to call you.",
        link: { label: "See website development", href: "/services/website-development" }
      }
    ],
    review: "Prashanth Malnad"
  },
  {
    slug: "ecommerce-website",
    metaTitle: "E-commerce Website Development in Bangalore",
    metaDescription:
      "E-commerce website design and development in Bangalore. Online stores with product pages, cart, payment gateway, order alerts and stock, made for phones.",
    heading: "E-commerce website development in Bangalore",
    intro:
      "We design and build online stores where people can find a product, trust it and buy it in a few taps. Your store comes with product pages, cart, online payments and order alerts, and you can add new products without calling us.",
    topic: "online stores",
    fitTitle: "Do you need an online store?",
    includes: [
      { title: "Product pages that sell", copy: "Clear photos, price, benefits and answers to the doubts people have before buying." },
      { title: "Cart and checkout", copy: "As few steps as possible, because every extra step loses buyers." },
      { title: "Payment gateway", copy: "UPI, cards and wallets, connected to your own account." },
      { title: "Orders and stock", copy: "See new orders, and stop selling what has run out." },
      { title: "Shipping settings", copy: "Delivery charges and areas set the way your business works." },
      { title: "Ready for Google and ads", copy: "Product pages that Google can read and your ads can send people to." }
    ],
    kinds: {
      title: "Online stores we design and build",
      items: [
        { title: "Single-product stores", copy: "One or two products with a strong story. Good for a new brand." },
        { title: "Full e-commerce websites", copy: "Many products with categories, search and filters." },
        { title: "Product catalogues", copy: "For wholesalers and manufacturers. Buyers pick a product and ask for a price on WhatsApp." },
        { title: "Marketing for your store", copy: "A store needs visitors. We can run the ads too.", link: { label: "See Facebook and Instagram ads", slug: "facebook-instagram-ads" } }
      ]
    },
    steps: [
      { title: "You show us your products", copy: "How many, how they are packed and sent, and who buys them." },
      { title: "We plan the store", copy: "Categories, product page and checkout, agreed before design starts." },
      { title: "We design and build", copy: "You try it on your phone and place a test order yourself." },
      { title: "We open the store", copy: "Payments, order alerts and delivery charges are tested before the first customer." }
    ],
    goodFor: [
      "You sell on Instagram or WhatsApp and orders are getting hard to manage",
      "You sell on marketplaces and want your own customers too",
      "Your product can be packed and delivered"
    ],
    notYet: [
      { copy: "You sell a service, not a product.", link: { label: "Look at a business website", slug: "website-development" } },
      { copy: "You want to test whether people want your product.", link: { label: "Start with Meta Ads", slug: "facebook-instagram-ads" } }
    ],
    faqs: [
      {
        question: "How much does an e-commerce website cost in India?",
        answer:
          "It depends on the number of products and the features you need. A store with a few products costs much less than one with hundreds. Tell us what you sell and we will give you a fixed price before we start."
      },
      {
        question: "Which payment gateway should I use?",
        answer:
          "The common ones in India support UPI, cards and wallets. They usually charge a small fee on each payment and need your business papers. We help you choose one and connect it."
      },
      {
        question: "Can I add products myself?",
        answer: "Yes. We show you how to add products, change prices and update stock. If you prefer, we can do it for you."
      },
      {
        question: "How do I choose the best e-commerce website development company in Bangalore?",
        answer:
          "Try to buy something on a store they built, using your phone. Then ask what happens after launch: who fixes problems, who adds products and what it costs every year."
      },
      {
        question: "Will I get orders as soon as the store is live?",
        answer:
          "Not by itself. A new store has no visitors, so plan for ads, Instagram or SEO from the start. We tell you honestly what your product needs first."
      }
    ],
    work: { title: "Selling online, three ways", line: "An online store, a product catalogue and a page that takes orders on WhatsApp.", kind: "sites", only: ["Espoir", "Xcellent Chairs", "Sattva Saara"] }
  },
  {
    slug: "digital-marketing-for-educational-institutes",
    metaTitle: "Digital Marketing for Educational Institutes",
    metaDescription:
      "Digital marketing for schools, preschools, colleges and coaching institutes in Bangalore. Admission enquiries from Google, Instagram, videos and website.",
    heading: "Digital marketing for educational institutes",
    intro:
      "We help schools, preschools, colleges and coaching institutes get more admission enquiries. Parents and students search on Google, check your Instagram and compare before they visit. We help them find you, trust you and book a visit.",
    topic: "admission marketing",
    fitTitle: "Is this right for your institute?",
    includes: [
      { title: "Admission ads", copy: "Google, Facebook and Instagram ads for parents and students in the areas you serve." },
      { title: "Admission page", copy: "One clear page with courses or classes, timings, location and a short enquiry form." },
      { title: "Campus and class videos", copy: "Short videos that answer what parents want to know: safety, teachers and a normal day." },
      { title: "Google Maps and reviews", copy: "Show up when parents search for a school nearby, with real reviews and photos." },
      { title: "Social media", copy: "Events, results, activities and admission dates, posted regularly." },
      { title: "Fast follow-up", copy: "Enquiries reach your team on WhatsApp or in a sheet, so nobody waits for a call." }
    ],
    kinds: {
      title: "Who we can help",
      items: [
        { title: "Preschools and schools", copy: "Parents choose with their heart and their map. We show your care, your safety and your location." },
        { title: "Colleges", copy: "Students compare courses, fees and placements. We answer these clearly before they ask." },
        { title: "Coaching institutes", copy: "Batches must fill on time. Ads run before each batch, in the right areas." },
        { title: "Academies and online courses", copy: "Music, art, skills and online classes, promoted to people who already show interest.", link: { label: "See AI video ads", slug: "ai-video-ads" } }
      ]
    },
    steps: [
      { title: "We understand your admissions", copy: "How many seats, which classes or courses, and where your students come from." },
      { title: "We plan the season", copy: "What runs before, during and after your admission dates." },
      { title: "We make and launch", copy: "Ads, videos and the admission page, approved by you first." },
      { title: "We track every enquiry", copy: "Which ad brought it, whether they visited and what to improve." }
    ],
    goodFor: [
      "You have seats to fill in the coming season",
      "Parents don't know about you, though those who visit like you",
      "Your team can call back every enquiry the same day"
    ],
    notYet: [
      { copy: "Your website does not show classes, location or contact clearly.", link: { label: "Start with a website", slug: "website-development" } },
      { copy: "Parents nearby can't find you on Google Maps.", link: { label: "Start with Local SEO", slug: "local-seo" } }
    ],
    faqs: [
      {
        question: "When should a school start its admission campaign?",
        answer:
          "Start before parents begin to compare, not when admissions open. A few months early gives you time to build trust, collect reviews and learn which ads bring real visits."
      },
      {
        question: "Which works better for schools, Google Ads or Instagram?",
        answer:
          "Google reaches parents who are already searching for a school. Instagram and Facebook show your school to parents nearby who have not started yet. Preschools often need both. Coaching institutes often start with Google."
      },
      {
        question: "How much does digital marketing for a school or college cost?",
        answer:
          "It depends on the number of seats, the area and how much work your website and videos need. Your ad budget is paid directly to Google or Meta. We explain the full cost before you start."
      },
      {
        question: "Can we show children in our ads?",
        answer:
          "Only with written permission from their parents. If you don't have it, we can show classrooms, teachers and activities, or use scenes made with AI."
      },
      {
        question: "We get many enquiries but few admissions. What is wrong?",
        answer:
          "Often it is slow follow-up, an unclear fee answer or ads shown in the wrong area. We look at the whole path from ad to visit, and fix the weakest step first."
      }
    ],
    work: { title: "Videos for education clients", line: "Made with AI for Grow Inn Steps, a preschool, and EduVyapar, an education platform. Tap to play with sound.", kind: "videos", only: ["Grow Inn Steps", "EduVyapar"] }
  }
];
