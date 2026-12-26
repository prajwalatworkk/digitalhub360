export type AdShowcaseItem = {
  id: string;
  brand: string;
  streamUrl?: string;
  posterUrl?: string;
  /** 6 s silent clip, plays by itself on screen. Must be 60 fps: a 24 fps one drops the whole page to 30 fps in Chrome. */
  previewUrl?: string;
};

// Self-hosted H.264. The full video loads only when someone taps it.
export const adShowcase: AdShowcaseItem[] = [
  {
    id: "pets-unlimited",
    brand: "Pets Unlimited",
    streamUrl: "/videos/pets-unlimited.mp4",
    previewUrl: "/videos/previews/pets-unlimited.mp4",
    posterUrl: "/videos/posters/pets-unlimited.jpg"
  },
  {
    id: "grow-inn-steps",
    brand: "Grow Inn Steps",
    streamUrl: "/videos/grow-inn-steps.mp4",
    previewUrl: "/videos/previews/grow-inn-steps.mp4",
    posterUrl: "/videos/posters/grow-inn-steps.jpg"
  },
  {
    id: "jr-enterprises",
    brand: "JR Enterprises",
    streamUrl: "/videos/jr-enterprises.mp4",
    previewUrl: "/videos/previews/jr-enterprises.mp4",
    posterUrl: "/videos/posters/jr-enterprises.jpg"
  },
  {
    id: "eduvyapar",
    brand: "EduVyapar",
    streamUrl: "/videos/edupyar.mp4",
    previewUrl: "/videos/previews/edupyar.mp4",
    posterUrl: "/videos/posters/edupyar.jpg"
  },
  {
    id: "astro-siddhi",
    brand: "Astro Siddhi",
    streamUrl: "/videos/astro-siddhi.mp4",
    previewUrl: "/videos/previews/astro-siddhi.mp4",
    posterUrl: "/videos/posters/astro-siddhi.jpg"
  },
  {
    id: "boultar",
    brand: "Boultar",
    streamUrl: "/videos/boultar.mp4",
    previewUrl: "/videos/previews/boultar.mp4",
    posterUrl: "/videos/posters/boultar.jpg"
  }
];
