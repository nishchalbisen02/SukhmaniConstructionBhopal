export type Lang = "en" | "hi";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sukhmani-construction-bhopal.vercel.app").replace(/\/$/, "");

export const BIZ = {
  name: "Sukhmani Construction",
  fullName: "Sukhmani Construction Bhopal",
  legalName: "Sukhmani Sales & Service",
  slogan: "Pehle Kaam, Phir Daam — No Advance",
  phone: "+919893116377",
  phoneDisplay: "98931 16377",
  phone2: "+917000847209",
  phone2Display: "70008 47209",
  whatsapp: "919893116377",
  street: "Sagar High Street, 04, Ayodhya Bypass Road, Opposite Minal Gate, Near Just One Bite Cafe, Ayodhya Nagar",
  city: "Bhopal",
  region: "Madhya Pradesh",
  postalCode: "462041",
  country: "IN",
  rate: 1900,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sagar+High+Street+Ayodhya+Bypass+Road+Opposite+Minal+Gate+Bhopal+462041",
  mapsEmbed:
    "https://www.google.com/maps?q=Sagar+High+Street+Ayodhya+Bypass+Road+opposite+Minal+Gate+Bhopal+462041&output=embed",
} as const;

export const BRANDS = [
  "Ultratech / ACC",
  "Goel TMT",
  "Havells",
  "Polycab",
  "Anchor",
  "Asian Paints",
  "Birla White",
  "Saint-Gobain",
  "Jindal SS 304",
];

export function waLink(text: string) {
  return `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** "/designs" -> "/hi/designs" for Hindi, unchanged for English. */
export function localePath(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/hi" : `/hi${path}`;
}
