import { branchPages } from "@/content/branch-pages";
import type { Branch } from "@/content/branches";
import { SITE_URL } from "@/lib/site";

/** One office for Google. The name, address, phone and hours must match the branch's Google listing. */
export function branchSchema(branch: Branch) {
  const hasPage = branchPages.some((page) => page.slug === branch.slug);
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/branches#${branch.slug}`,
    name: "Digital Hub 360",
    alternateName: "DigitalHub360",
    description: `Digital marketing agency in ${branch.name}, Bengaluru, for SEO, Google and Meta ads, social media, websites and AI videos.`,
    url: hasPage ? `${SITE_URL}/branches/${branch.slug}` : `${SITE_URL}/branches`,
    telephone: branch.phone,
    email: branch.email,
    image: `${SITE_URL}/logo-transparent.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.addressLines.filter((line) => line !== "Digital Hub 360").join(", ") || branch.locality,
      addressLocality: branch.city,
      addressRegion: branch.state,
      ...(branch.postalCode ? { postalCode: branch.postalCode } : {}),
      addressCountry: "IN"
    },
    areaServed: { "@type": "City", name: "Bengaluru" },
    ...(branch.geo ? { geo: { "@type": "GeoCoordinates", ...branch.geo } } : {}),
    ...(branch.openingHours ? { openingHours: branch.openingHours } : {}),
    ...(branch.gmbUrl ? { hasMap: branch.gmbUrl, sameAs: [branch.gmbUrl] } : {})
  };
}
