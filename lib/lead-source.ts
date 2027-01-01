/**
 * Where a visitor first came from, so each enquiry in the lead sheet says "Google search", "Instagram" and so on.
 * The last real source is kept for 90 days: someone who finds us on Google and comes back directly still counts as Google.
 */
type LeadSource = { source: string; page: string; at: number };

const KEY = "dh360-lead-source";
const KEEP_FOR = 90 * 24 * 60 * 60 * 1000;
export const DIRECT = "Direct or unknown";

const SITES: [RegExp, string][] = [
  [/(^|\.)gemini\.google\.com$/, "Gemini"],
  [/(^|\.)mail\.google\.com$/, "Email"],
  [/(^|\.)(chatgpt|openai)\.com$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/(^|\.)claude\.ai$/, "Claude"],
  [/(^|\.)copilot\.microsoft\.com$/, "Copilot"],
  [/(^|\.)google\.[a-z]{2,3}(\.[a-z]{2})?$|googlequicksearchbox$/, "Google search"],
  [/(^|\.)(bing|duckduckgo)\.com$|(^|\.)yahoo\.com$/, "Other search engine"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)(facebook|fb)\.com$/, "Facebook"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "LinkedIn"],
  [/(^|\.)youtube\.com$/, "YouTube"],
  [/(^|\.)justdial\.com$/, "Justdial"]
];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

function siteName(host: string): string {
  return SITES.find(([pattern]) => pattern.test(host))?.[1] ?? host.replace(/^www\./, "");
}

/** Names the source from the page address and the page that linked here. */
export function readSource(pageUrl: string, referrer: string): string {
  const { searchParams: params, hostname } = new URL(pageUrl);
  const source = (params.get("utm_source") ?? "").toLowerCase();
  const medium = (params.get("utm_medium") ?? "").toLowerCase();
  const campaign = (params.get("utm_campaign") ?? "").toLowerCase();
  const paid = /cpc|ppc|paid/.test(medium);

  if (params.has("gclid") || params.has("gbraid") || params.has("wbraid") || (source === "google" && paid)) return "Google ad";
  if (/^(gbp|gmb)/.test(source) || /^(gbp|gmb)/.test(campaign)) return "Google listing (Maps)";
  if (source) {
    const name = source.includes(".") ? siteName(source) : source.charAt(0).toUpperCase() + source.slice(1);
    return paid ? `${name} ad` : name;
  }

  const host = hostOf(referrer);
  const ownSite = host.replace(/^www\./, "") === hostname.replace(/^www\./, "");
  if (host && !ownSite) return siteName(host);
  // Facebook and Instagram apps often hide themselves but add this to the link.
  if (params.has("fbclid")) return "Facebook or Instagram";
  return DIRECT;
}

function load(): LeadSource | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as LeadSource | null;
    return saved && Date.now() - saved.at < KEEP_FOR ? saved : null;
  } catch {
    return null;
  }
}

// Private windows can refuse storage; this keeps the answer for as long as the page is open.
let thisVisit: LeadSource | null = null;

/** Call once when the site opens. */
export function rememberSource() {
  const source = readSource(window.location.href, document.referrer);
  const saved = load();
  if (source === DIRECT && saved) {
    thisVisit = saved;
    return;
  }
  thisVisit = { source, page: window.location.pathname, at: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(thisVisit));
  } catch {
    // Storage is blocked; thisVisit still has it.
  }
}

export function leadSource(): { source: string; firstPage: string } {
  const found = thisVisit ?? load();
  return { source: found?.source ?? DIRECT, firstPage: found?.page ?? "" };
}
