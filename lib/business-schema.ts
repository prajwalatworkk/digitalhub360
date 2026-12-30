import { branches, primaryBranch, telHref } from "@/content/branches";
import { branchSchema } from "@/lib/branch-schema";
import { SITE_URL, SOCIAL_LINKS } from "@/lib/site";

const phone = telHref(primaryBranch.phone).replace("tel:", "");
const head = branchSchema(primaryBranch);

/** The business as a whole, for Google and AI tools. Only offices with a full street address are listed. */
export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: head.name,
      alternateName: [head.alternateName, "digitalhub360.in"],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      description:
        "Digital marketing agency in Bangalore for SEO, Google Ads, Facebook and Instagram ads, websites, social media and AI video ads.",
      telephone: phone,
      email: primaryBranch.email,
      address: head.address,
      areaServed: head.areaServed,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: phone, email: primaryBranch.email },
      sameAs: Object.values(SOCIAL_LINKS),
      location: branches.filter((branch) => branch.addressLines.length > 0).map(branchSchema)
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "DigitalHub360",
      alternateName: "Digital Hub 360",
      publisher: { "@id": `${SITE_URL}/#organization` }
    }
  ]
};
