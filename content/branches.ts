export type Branch = {
  slug: string;
  name: string;
  label: string;
  /** Street lines, printed in order above locality/city/state/pincode. */
  addressLines: string[];
  locality: string;
  city: string;
  state: string;
  postalCode?: string;
  country: string;
  phone: string;
  email: string;
  /** "Directions" button. destination_place_id opens the exact listing: the BTM address also has an empty duplicate. */
  mapsUrl?: string;
  /** Verified Google Business Profile — listing, photos, and reviews. */
  gmbUrl?: string;
  hours?: string;
  /** The same hours for Google, e.g. "Mo-Sa 09:00-21:00". */
  openingHours?: string[];
  /** The point on the map, from the branch's Google listing. */
  geo?: { latitude: number; longitude: number };
  isPrimary?: boolean;
};

const PHONE = "+91 78922 18476";
const EMAIL = "info@digitalhub360.in";

export const branches: Branch[] = [
  {
    slug: "btm-1st-stage",
    name: "BTM 1st Stage",
    label: "Head Office",
    addressLines: ["Digital Hub 360", "97, 10th Main Road", "KEB Colony, 1st Stage"],
    locality: "BTM 1st Stage",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560029",
    country: "India",
    phone: PHONE,
    email: EMAIL,
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Digital+Hub+360%2C+97%2C+10th+Main+Rd%2C+KEB+Colony%2C+1st+Stage%2C+BTM+1st+Stage%2C+Bengaluru%2C+Karnataka+560029&destination_place_id=ChIJ2xifa_YVrjsRk1MZscdZR3Y",
    gmbUrl: "https://share.google/QT7P8w3jhjwsZ1woW",
    hours: "Monday to Saturday, 9 AM to 9 PM",
    openingHours: ["Mo-Sa 09:00-21:00"],
    geo: { latitude: 12.9192593, longitude: 77.6072715 },
    isPrimary: true
  },
  {
    slug: "nagarbhavi",
    name: "Nagarbhavi",
    label: "Branch Office",
    addressLines: ["KGS Arcade, 60 Feet Road", "Opposite Gold's Gym", "11th Block, Marilingappa Extension"],
    locality: "Nagarbhavi",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560072",
    country: "India",
    phone: PHONE,
    email: EMAIL,
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=KGS+Arcade%2C+60+Feet+Rd%2C+11th+Block%2C+Marilingappa+Extension%2C+Nagarbhavi%2C+Bengaluru%2C+Karnataka+560072&destination_place_id=ChIJo90eW4A9rjsRSNVQCKJarL4",
    gmbUrl: "https://share.google/c5AXq6kxwGveXOKTs",
    hours: "Monday to Friday, 9 AM to 7 PM. Saturday, 9 AM to 2 PM",
    openingHours: ["Mo-Fr 09:00-19:00", "Sa 09:00-14:00"],
    geo: { latitude: 12.9733557, longitude: 77.5106694 },
  },
  {
    slug: "hsr-layout",
    name: "HSR Layout",
    label: "Branch Office",
    // TODO: full street address pending from owner — showing locality only for now.
    addressLines: [],
    locality: "HSR Layout",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    phone: PHONE,
    email: EMAIL
  }
];

export const primaryBranch = branches.find((b) => b.isPrimary) ?? branches[0];

/** Single-line address, used in the footer, legal pages, and JSON-LD. */
export function formatAddress(branch: Branch): string {
  return [...branch.addressLines, branch.locality, branch.city, branch.state, branch.postalCode]
    .filter(Boolean)
    .join(", ");
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
