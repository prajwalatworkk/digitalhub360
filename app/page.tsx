import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { ClientLogos } from "@/components/home/client-logos";
import { ContactSection } from "@/components/home/contact-section";
import type { Creative } from "@/components/home/creative-strip";
import { Faq } from "@/components/home/faq";
import { GoogleReviews } from "@/components/home/google-reviews";
import { Hero } from "@/components/home/hero";
import { Industries } from "@/components/home/industries";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";
import { businessSchema } from "@/lib/business-schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" }
};

const CREATIVES_DIR = path.join(process.cwd(), "public", "creatives");

/** Width and height from a JPEG header, so the strip never jumps while loading. */
function jpegSize(file: Buffer): { width: number; height: number } | null {
  if (file.readUInt16BE(0) !== 0xffd8) return null;
  let i = 2;
  while (i + 9 < file.length && file[i] === 0xff) {
    const marker = file[i + 1];
    const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) return { height: file.readUInt16BE(i + 5), width: file.readUInt16BE(i + 7) };
    i += 2 + file.readUInt16BE(i + 2);
  }
  return null;
}

function getCreatives(): Creative[] {
  try {
    return fs
      .readdirSync(CREATIVES_DIR)
      .filter((file) => /\.(png|jpe?g|webp|avif|gif)$/i.test(file))
      .sort()
      .map((file) => ({
        src: `/creatives/${file}`,
        ...(jpegSize(fs.readFileSync(path.join(CREATIVES_DIR, file))) ?? { width: 512, height: 640 })
      }));
  } catch {
    return [];
  }
}

export default function Home() {
  return (
    <main className="shades home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      <Hero />
      <ClientLogos />
      <Services />
      <Work images={getCreatives()} />
      <Industries />
      <GoogleReviews />
      <Faq />
      <ContactSection />
    </main>
  );
}
