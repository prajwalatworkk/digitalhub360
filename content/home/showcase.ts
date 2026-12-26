export type ShowcaseItem = {
  client: string;
  made: string;
  src: string;
  /** 60 fps silent preview; the full video opens on tap. */
  previewUrl?: string;
  videoUrl?: string;
};

// Real client work, in the order it appears in the 3D showcase. Images are 4:5 or are cropped to it.
export const showcase: ShowcaseItem[] = [
  {
    client: "Pets Unlimited",
    made: "AI video ad",
    src: "/videos/posters/pets-unlimited.jpg",
    previewUrl: "/videos/previews/pets-unlimited.mp4",
    videoUrl: "/videos/pets-unlimited.mp4"
  },
  { client: "Zaveri Bros", made: "Event poster", src: "/creatives/img-3560.jpg" },
  {
    client: "Grow Inn Steps",
    made: "AI video ad",
    src: "/videos/posters/grow-inn-steps.jpg",
    previewUrl: "/videos/previews/grow-inn-steps.mp4",
    videoUrl: "/videos/grow-inn-steps.mp4"
  },
  { client: "SPNS Furniture", made: "Social media post", src: "/creatives/img-3565.jpg" },
  { client: "Shrego", made: "Product ad", src: "/creatives/img-3569.jpg" },
  {
    client: "JR Enterprises",
    made: "AI video ad",
    src: "/videos/posters/jr-enterprises.jpg",
    previewUrl: "/videos/previews/jr-enterprises.mp4",
    videoUrl: "/videos/jr-enterprises.mp4"
  },
  { client: "Incept Living", made: "Social media post", src: "/creatives/img-3564.jpg" },
  { client: "Vanatva", made: "Product ad", src: "/creatives/img-3562.jpg" },
  {
    client: "Astro Siddhi",
    made: "AI video ad",
    src: "/videos/posters/astro-siddhi.jpg",
    previewUrl: "/videos/previews/astro-siddhi.mp4",
    videoUrl: "/videos/astro-siddhi.mp4"
  },
  { client: "Hanket", made: "Product ad", src: "/creatives/img-3561.jpg" }
];
