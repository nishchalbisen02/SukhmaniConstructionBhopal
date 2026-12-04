export type Channel = "AI" | "Search" | "Maps" | "Social" | "WhatsApp" | "Ads" | "Referral" | "Direct";

export interface SourceInfo {
  source: string;
  channel: Channel;
}

const AI_NAMES: [RegExp, string][] = [
  [/chatgpt|openai/, "ChatGPT"],
  [/perplexity/, "Perplexity"],
  [/gemini|bard/, "Gemini"],
  [/copilot/, "Copilot"],
  [/claude|anthropic/, "Claude"],
  [/meta\.ai|metaai/, "Meta AI"],
  [/deepseek/, "DeepSeek"],
  [/grok/, "Grok"],
];

const AI_HOSTS: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/^(gemini|bard)\.google\.com$/, "Gemini"],
  [/^copilot\.microsoft\.com$|^edgeservices\.bing\.com$/, "Copilot"],
  [/(^|\.)claude\.ai$/, "Claude"],
  [/(^|\.)meta\.ai$/, "Meta AI"],
  [/(^|\.)deepseek\.com$/, "DeepSeek"],
  [/(^|\.)grok\.com$/, "Grok"],
];

const SOCIAL: [RegExp, string][] = [
  [/facebook\.com$|fb\.com$|fb\.me$/, "Facebook"],
  [/instagram\.com$/, "Instagram"],
  [/youtube\.com$|youtu\.be$/, "YouTube"],
  [/linkedin\.com$|lnkd\.in$/, "LinkedIn"],
  [/(^|\.)x\.com$|twitter\.com$|(^|\.)t\.co$/, "X (Twitter)"],
  [/pinterest\./, "Pinterest"],
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Works out where a visitor came from: AI assistants (ChatGPT, Perplexity, Gemini…),
 * Google Search, Google Maps / Business Profile, social media, WhatsApp, or direct.
 * UTM tags win over the referrer (ChatGPT search adds utm_source=chatgpt.com itself).
 */
export function classifySource(referrer: string, utmSource = "", utmMedium = "", ownHost = ""): SourceInfo {
  const u = utmSource.toLowerCase().trim();
  const m = utmMedium.toLowerCase().trim();

  if (u) {
    for (const [re, name] of AI_NAMES) if (re.test(u)) return { source: name, channel: "AI" };
    if (/gbp|gmb|google_business|business_profile|googlemaps|maps/.test(u))
      return { source: "Google Business Profile", channel: "Maps" };
    if (/cpc|ppc|paid|ads/.test(m)) return { source: `${cap(u)} Ads`.slice(0, 40), channel: "Ads" };
    if (/whatsapp|^wa$/.test(u)) return { source: "WhatsApp", channel: "WhatsApp" };
    for (const [re, name] of SOCIAL) if (re.test(u)) return { source: name, channel: "Social" };
    if (/^(fb|ig|insta)$/.test(u)) return { source: u === "fb" ? "Facebook" : "Instagram", channel: "Social" };
    if (/google|bing|yahoo|duckduckgo/.test(u)) return { source: cap(u), channel: "Search" };
    return { source: utmSource.slice(0, 40), channel: "Referral" };
  }

  let host = "";
  let path = "";
  try {
    const url = new URL(referrer);
    host = url.hostname.replace(/^www\./, "");
    path = url.pathname;
  } catch {
    /* empty or invalid referrer */
  }
  const own = ownHost.replace(/^www\./, "");
  if (!host || (own && host === own)) return { source: "Direct", channel: "Direct" };

  for (const [re, name] of AI_HOSTS) if (re.test(host)) return { source: name, channel: "AI" };
  if (/^maps\.google\./.test(host) || (/(^|\.)google\.[a-z.]+$/.test(host) && path.startsWith("/maps")))
    return { source: "Google Maps", channel: "Maps" };
  if (/(^|\.)google\.[a-z.]+$/.test(host) || host.startsWith("com.google.android.googlequicksearchbox"))
    return { source: "Google Search", channel: "Search" };
  if (/bing\.com$|yahoo\.|duckduckgo\.com$|yandex\./.test(host)) return { source: cap(host.split(".")[0]), channel: "Search" };
  for (const [re, name] of SOCIAL) if (re.test(host)) return { source: name, channel: "Social" };
  if (/whatsapp\.com$|(^|\.)wa\.me$/.test(host)) return { source: "WhatsApp", channel: "WhatsApp" };
  return { source: host.slice(0, 60), channel: "Referral" };
}

export function deviceFromUA(ua: string) {
  if (/iPad|Tablet/i.test(ua)) return "tablet";
  if (/Mobi|Android|iPhone/i.test(ua)) return "mobile";
  return "desktop";
}

export const BOT_RE =
  /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|lighthouse|headless|curl|wget|python|axios|node-fetch/i;
