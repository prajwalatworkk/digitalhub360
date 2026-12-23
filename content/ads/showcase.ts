export type AdShowcaseItem = {
  id: string;
  brand: string;
  streamUrl?: string;
  posterUrl?: string;
  /** Small file: may play silently on its own while on screen. */
  preview?: boolean;
};

// Self-hosted clips (compressed 540p/640p H.264), lazy-loaded on scroll.
export const adShowcase: AdShowcaseItem[] = [
  {
    id: "pets-unlimited",
    brand: "Pets Unlimited",
    streamUrl: "/videos/pets-unlimited.mp4",
    posterUrl: "/videos/posters/pets-unlimited.jpg",
    preview: true
  },
  {
    id: "jr-enterprises",
    brand: "JR Enterprises",
    streamUrl: "/videos/jr-enterprises.mp4",
    posterUrl: "/videos/posters/jr-enterprises.jpg",
    preview: true
  },
  {
    id: "eduvyapar",
    brand: "EduVyapar",
    streamUrl: "/videos/edupyar.mp4",
    posterUrl: "/videos/posters/edupyar.jpg"
  },
  {
    id: "astro-siddhi",
    brand: "Astro Siddhi",
    streamUrl: "/videos/astro-siddhi.mp4",
    posterUrl: "/videos/posters/astro-siddhi.jpg"
  },
  {
    id: "boultar",
    brand: "Boultar",
    streamUrl: "/videos/boultar.mp4",
    posterUrl: "/videos/posters/boultar.jpg"
  }
];
