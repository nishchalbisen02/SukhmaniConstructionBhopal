/**
 * Search landing pages: one page per service, per Bhopal area and per plot size,
 * so each common search ("renovation contractor Bhopal", "Kolar Road house construction",
 * "30x40 ghar banane ka kharcha") has its own page with its own title.
 */
import type { Lang } from "@/lib/site";

type T = Record<Lang, string>;
export type Faq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  need: string;
  title: T;
  h1: T;
  intro: T;
  points: Record<Lang, string[]>;
  faqs: Record<Lang, Faq[]>;
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "house-construction-contractor-bhopal",
    need: "new_house",
    title: {
      en: "House Construction Contractor in Bhopal | From ₹575/sq.ft | 100% Vastu",
      hi: "Bhopal me Ghar Banane Wala Thekedar | Makan Construction ₹575/sq.ft se",
    },
    h1: { en: "House construction contractor in Bhopal", hi: "Bhopal me ghar banane wala bharosemand thekedar" },
    intro: {
      en: "Building a new house in Bhopal? Sukhmani Construction builds your home from foundation to final paint — Vastu planning, architect, engineer and contractor under one roof, and work starts with 0 advance.",
      hi: "Bhopal me naya makan banwana hai? Sukhmani Construction neev se final paint tak poora ghar banata hai — Vastu planning, architect, engineer aur thekedar ek hi chhat ke niche, aur kaam 0 advance ke saath start.",
    },
    points: {
      en: ["Turnkey house construction — material + labour", "Fixed rate in writing, all taxes included", "Free 2D + 3D design and elevation", "Pay only after each stage is complete"],
      hi: ["Turnkey construction — material + labour dono", "Rate likhit me fixed, saare tax shamil", "Free 2D + 3D design aur elevation", "Har stage pura hone ke baad hi payment"],
    },
    faqs: {
      en: [
        { q: "What is the house construction rate per sq.ft in Bhopal?", a: "Structure only from ₹575 per sq.ft; house packages at ₹1,050, ₹1,500, ₹1,800 and ₹2,200 per sq.ft of built-up area." },
        { q: "Do you take an advance?", a: "No. Work starts with 0 advance and you pay stage by stage after each stage is complete." },
      ],
      hi: [
        { q: "Bhopal me ghar banane ka rate per sq.ft kitna hai?", a: "Sirf structure ₹575 per sq.ft se; ghar ke package ₹1,050, ₹1,500, ₹1,800 aur ₹2,200 per sq.ft (built-up area)." },
        { q: "Kya aap advance lete ho?", a: "Nahi. Kaam 0 advance ke saath start hota hai, aur har stage pura hone ke baad payment." },
      ],
    },
  },
  {
    slug: "home-renovation-bhopal",
    need: "renovation",
    title: {
      en: "Home Renovation in Bhopal | Add a Floor, Repair, Remodel | Sukhmani",
      hi: "Bhopal me Purane Ghar ka Renovation | Nayi Manzil, Repair | Sukhmani",
    },
    h1: { en: "Home renovation & new floor in Bhopal", hi: "Bhopal me ghar ka renovation aur nayi manzil" },
    intro: {
      en: "Add a floor, rebuild a kitchen or bathroom, fix seepage or give your old house a new look. Our engineer checks the structure first so the new work is safe.",
      hi: "Upar nayi manzil, naya kitchen ya bathroom, seelan ka ilaaj ya purane ghar ko naya look — hamare engineer pehle structure check karte hain taaki naya kaam safe rahe.",
    },
    points: {
      en: ["Extra floor on existing house", "Kitchen, bathroom, flooring, plaster, paint", "Waterproofing and seepage repair", "Structural check before work"],
      hi: ["Purane ghar par nayi manzil", "Kitchen, bathroom, flooring, plaster, paint", "Waterproofing aur seelan repair", "Kaam se pehle structure check"],
    },
    faqs: {
      en: [{ q: "Can you add a floor to my old house?", a: "Yes, after our engineer checks the columns and foundation. We tell you honestly if it is safe." }],
      hi: [{ q: "Kya purane ghar par nayi manzil ban sakti hai?", a: "Haan, engineer columns aur neev check karte hain. Safe hai ya nahi, hum seedha batate hain." }],
    },
  },
  {
    slug: "interior-designer-bhopal",
    need: "interior",
    title: {
      en: "Interior Designer & Interior Work in Bhopal | Modular Kitchen, False Ceiling",
      hi: "Bhopal me Interior Design | Modular Kitchen, False Ceiling, Almari",
    },
    h1: { en: "Interior design & interior work in Bhopal", hi: "Bhopal me interior design aur interior kaam" },
    intro: {
      en: "Modular kitchen, wardrobes, false ceiling, TV unit, lighting and paint — designed in 3D first, then built by our own team.",
      hi: "Modular kitchen, almari, false ceiling, TV unit, lighting aur paint — pehle 3D design, phir hamari apni team banati hai.",
    },
    points: {
      en: ["Free 3D interior design", "Modular kitchen and wardrobes", "False ceiling and lighting", "Branded plywood and hardware"],
      hi: ["Free 3D interior design", "Modular kitchen aur almari", "False ceiling aur lighting", "Branded plywood aur hardware"],
    },
    faqs: {
      en: [{ q: "Do you do interiors for flats too?", a: "Yes — flats, independent houses and shops." }],
      hi: [{ q: "Kya aap flat ka interior bhi karte ho?", a: "Haan — flat, independent ghar aur dukaan sab." }],
    },
  },
  {
    slug: "farm-house-construction-bhopal",
    need: "farm_house",
    title: {
      en: "Farm House Construction in Bhopal | Design + Build | Sukhmani",
      hi: "Bhopal me Farm House Banwayein | Design + Construction | Sukhmani",
    },
    h1: { en: "Farm house construction near Bhopal", hi: "Bhopal ke paas farm house construction" },
    intro: {
      en: "Weekend home or farm house on your land around Bhopal — boundary wall, rooms, verandah, lawn and borewell planning, all Vastu-compliant.",
      hi: "Bhopal ke aas-paas apni zameen par weekend ghar ya farm house — boundary wall, kamre, baramda, lawn aur borewell planning, sab Vastu ke according.",
    },
    points: {
      en: ["Boundary wall and gate", "Rooms, verandah, kitchen", "Lawn and parking layout", "Free 3D design"],
      hi: ["Boundary wall aur gate", "Kamre, baramda, kitchen", "Lawn aur parking layout", "Free 3D design"],
    },
    faqs: {
      en: [{ q: "Do you build outside Bhopal city?", a: "Yes, on farm land around Bhopal. Call us with the location." }],
      hi: [{ q: "Kya aap Bhopal shahar ke bahar bhi banate ho?", a: "Haan, Bhopal ke aas-paas ki zameen par. Location ke saath call karein." }],
    },
  },
  {
    slug: "structure-design-bhopal",
    need: "structure_design",
    title: {
      en: "Structural Design & Drawings in Bhopal | Engineer-Checked | Sukhmani",
      hi: "Bhopal me Structure Design aur Structural Drawing | Sukhmani",
    },
    h1: { en: "Structural design for your house in Bhopal", hi: "Bhopal me ghar ka structure design" },
    intro: {
      en: "Column, beam, footing and slab drawings by a qualified engineer, so your house is strong today and ready for floors you add later.",
      hi: "Qualified engineer se column, beam, footing aur slab ki drawing — taaki ghar aaj mazboot ho aur baad me manzil badhane ke liye bhi tayyar.",
    },
    points: {
      en: ["Footing, column, beam and slab design", "Ready for future floors", "Steel and concrete quantities", "Site supervision available"],
      hi: ["Footing, column, beam aur slab design", "Aage manzil badhane ke hisaab se", "Steel aur concrete ki quantity", "Site supervision bhi"],
    },
    faqs: {
      en: [{ q: "Why do I need a structure design?", a: "Without it, column and steel sizes are guessed. A proper design keeps the house safe and avoids wasting steel." }],
      hi: [{ q: "Structure design kyon zaroori hai?", a: "Iske bina column aur sariya andaaze se lagte hain. Sahi design se ghar safe rehta hai aur sariya bhi bekar nahi jaata." }],
    },
  },
  {
    slug: "building-permission-bhopal",
    need: "building_permission",
    title: {
      en: "Building Permission & Map Approval in Bhopal | Help from Sukhmani",
      hi: "Bhopal me Building Permission aur Naksha Pass | Sukhmani Madad Karega",
    },
    h1: { en: "Building permission & map approval help in Bhopal", hi: "Bhopal me building permission aur map approval me madad" },
    intro: {
      en: "We prepare the drawings and help you through the building permission process for your plot in Bhopal, so construction starts without trouble.",
      hi: "Aapke plot ke liye drawing tayyar karke building permission ki process me poori madad — taaki construction bina pareshani start ho.",
    },
    points: {
      en: ["Drawings for approval", "Guidance on documents", "Setbacks and rules checked in design", "Then construction by us"],
      hi: ["Approval ke liye drawing", "Documents ki jaankari", "Design me setback aur niyam ka dhyaan", "Phir construction bhi hum"],
    },
    faqs: {
      en: [{ q: "Do I need permission to build a house in Bhopal?", a: "Yes, a house in the city needs an approved building plan. Call us and we will explain the steps for your plot." }],
      hi: [{ q: "Bhopal me ghar banane ke liye permission chahiye?", a: "Haan, shahar me ghar ke liye approved plan chahiye. Call karein, hum aapke plot ke steps batayenge." }],
    },
  },
  {
    slug: "commercial-construction-bhopal",
    need: "commercial",
    title: {
      en: "Shop & Commercial Construction in Bhopal | Shop + House | Sukhmani",
      hi: "Bhopal me Dukaan aur Commercial Construction | Dukaan + Makaan",
    },
    h1: { en: "Shop & commercial construction in Bhopal", hi: "Bhopal me dukaan aur commercial construction" },
    intro: {
      en: "Shops below, home above — or a full commercial building. Planned for rent income and built with branded material.",
      hi: "Neeche dukaan, upar makaan — ya poori commercial building. Kiraye ki kamai ke hisaab se planning, branded material ke saath.",
    },
    points: {
      en: ["Shop + house combo", "Shutters and open frontage", "Rent-friendly planning", "Free 3D elevation"],
      hi: ["Dukaan + makaan combo", "Shutter aur khula front", "Kiraye ke hisaab se planning", "Free 3D elevation"],
    },
    faqs: {
      en: [{ q: "Do you build shops with a house above?", a: "Yes, it is one of our most asked designs in Bhopal." }],
      hi: [{ q: "Kya aap neeche dukaan upar makaan banate ho?", a: "Haan, Bhopal me yeh sabse zyada maanga jaane wala design hai." }],
    },
  },
  {
    slug: "vastu-house-design-bhopal",
    need: "new_house",
    title: {
      en: "Vastu House Design & Construction in Bhopal | Free 2D + 3D Design",
      hi: "Vastu ke According Ghar ka Design aur Naksha Bhopal | Free 2D + 3D",
    },
    h1: { en: "100% Vastu-compliant house design in Bhopal", hi: "Bhopal me 100% Vastu ke according ghar" },
    intro: {
      en: "Main door, kitchen, puja room, bedrooms and staircase placed as per Vastu for your plot's direction — free 2D plan and 3D elevation before work starts.",
      hi: "Plot ki disha ke hisaab se main darwaza, kitchen, puja ghar, bedroom aur seedhi Vastu ke according — kaam se pehle free 2D design aur 3D elevation.",
    },
    points: {
      en: ["East, west, north and south facing plots", "Kitchen in south-east, puja in north-east", "Free 2D + 3D design", "Then construction with 0 advance"],
      hi: ["East, west, north, south facing plot", "Kitchen agney kon, puja ishan kon", "Free 2D + 3D design", "Phir 0 advance ke saath construction"],
    },
    faqs: {
      en: [{ q: "Can a south-facing plot be made Vastu-compliant?", a: "Yes. With the right placement of door, rooms and stairs, any plot direction can follow Vastu." }],
      hi: [{ q: "Kya south facing plot Vastu ke according ban sakta hai?", a: "Haan. Darwaza, kamre aur seedhi sahi jagah rakhne se har disha ka plot Vastu ke according banta hai." }],
    },
  },
];

export type AreaPage = { slug: string; name: string; note: T };

/** Bhopal localities people search with ("house construction in Kolar Road"). */
export const AREA_PAGES: AreaPage[] = [
  { slug: "kolar-road", name: "Kolar Road", note: { en: "One of Bhopal's fastest-growing areas for new independent houses.", hi: "Bhopal ka sabse tezi se badhta area, jahan naye independent ghar ban rahe hain." } },
  { slug: "ayodhya-bypass", name: "Ayodhya Bypass", note: { en: "Our office is right here on Ayodhya Bypass Road — visit us any day.", hi: "Hamara office yahin Ayodhya Bypass Road par hai — kisi bhi din milne aayein." } },
  { slug: "hoshangabad-road", name: "Hoshangabad Road", note: { en: "New colonies along Narmadapuram (Hoshangabad) Road — Misrod, Bagsewaniya and beyond.", hi: "Narmadapuram (Hoshangabad) Road ki nayi colonies — Misrod, Bagsewaniya aur aage." } },
  { slug: "misrod", name: "Misrod", note: { en: "Many new plots and duplex houses are coming up in Misrod.", hi: "Misrod me bahut se naye plot aur duplex ghar ban rahe hain." } },
  { slug: "bawadia-kalan", name: "Bawadia Kalan", note: { en: "Popular residential area with good plots for G+1 and G+2 houses.", hi: "G+1 aur G+2 ghar ke liye achhe plot wala pasandida area." } },
  { slug: "katara-hills", name: "Katara Hills", note: { en: "Growing area with many 30×40 and 30×50 plots.", hi: "Badhta hua area, jahan 30×40 aur 30×50 ke kaafi plot hain." } },
  { slug: "awadhpuri", name: "Awadhpuri", note: { en: "Settled colony near BHEL — ideal for new houses and adding floors.", hi: "BHEL ke paas basi hui colony — naye ghar aur nayi manzil dono ke liye." } },
  { slug: "anand-nagar", name: "Anand Nagar", note: { en: "Close to our Ayodhya Bypass office on Raisen Road.", hi: "Raisen Road par, hamare Ayodhya Bypass office ke paas." } },
  { slug: "raisen-road", name: "Raisen Road", note: { en: "New colonies along Raisen Road, close to our office.", hi: "Raisen Road ki nayi colonies, hamare office ke paas." } },
  { slug: "bhel", name: "BHEL", note: { en: "Houses, renovation and new floors in BHEL, Piplani and nearby sectors.", hi: "BHEL, Piplani aur aas-paas ke sector me ghar, renovation aur nayi manzil." } },
  { slug: "indrapuri", name: "Indrapuri", note: { en: "Renovation and rebuilding of older houses in Indrapuri.", hi: "Indrapuri me purane gharon ka renovation aur dobara construction." } },
  { slug: "karond", name: "Karond", note: { en: "Affordable plots in Karond — our ₹1,050 and ₹1,500/sq.ft packages fit well here.", hi: "Karond me kifayati plot — hamare ₹1,050 aur ₹1,500/sq.ft package yahan sahi baithte hain." } },
  { slug: "bairagarh", name: "Bairagarh", note: { en: "Shop + house buildings and homes in Bairagarh (Sant Hirdaram Nagar).", hi: "Bairagarh (Sant Hirdaram Nagar) me dukaan + makaan aur ghar." } },
  { slug: "lalghati", name: "Lalghati", note: { en: "Houses and renovation in Lalghati and nearby colonies.", hi: "Lalghati aur aas-paas ki colonies me ghar aur renovation." } },
  { slug: "neelbad", name: "Neelbad", note: { en: "Open plots and farm-house style homes in Neelbad.", hi: "Neelbad me khule plot aur farm house jaise ghar." } },
  { slug: "shahpura", name: "Shahpura", note: { en: "Renovation, interiors and new floors in Shahpura.", hi: "Shahpura me renovation, interior aur nayi manzil." } },
  { slug: "gandhi-nagar", name: "Gandhi Nagar", note: { en: "Homes and shops near the airport side of Bhopal.", hi: "Airport ki taraf Gandhi Nagar me ghar aur dukaan." } },
  { slug: "salaiya", name: "Salaiya", note: { en: "New houses in Salaiya and nearby Kolar-side colonies.", hi: "Salaiya aur Kolar ki taraf ki colonies me naye ghar." } },
];

export type CostPage = { slug: string; w: number; d: number };

/** "30x40 ghar banane ka kharcha" style searches. */
export const COST_PAGES: CostPage[] = [
  { slug: "20x30", w: 20, d: 30 },
  { slug: "25x40", w: 25, d: 40 },
  { slug: "30x40", w: 30, d: 40 },
  { slug: "30x50", w: 30, d: 50 },
  { slug: "30x60", w: 30, d: 60 },
  { slug: "40x60", w: 40, d: 60 },
];

export const serviceBySlug = (s: string) => SERVICE_PAGES.find((p) => p.slug === s);
export const areaBySlug = (s: string) => AREA_PAGES.find((p) => p.slug === s);
export const costBySlug = (s: string) => COST_PAGES.find((p) => p.slug === s);
