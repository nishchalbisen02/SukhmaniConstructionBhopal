import type { Lang } from "@/lib/site";

/**
 * Packages and their specification, copied from Sukhmani's own quotation PDFs
 * (₹1,500 = "Sukhmani Quotation - Updated.pdf", ₹1,900 = "Sukhmani Quotation - Blue & White.pdf").
 * Add the ₹1,700 package here when its quotation is ready.
 */
export type PackageId = "standard" | "premium";

export interface Package {
  id: PackageId;
  rate: number;
  name: Record<Lang, string>;
  tagline: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  popular?: boolean;
}

export const PACKAGES: Package[] = [
  {
    id: "standard",
    rate: 1500,
    name: { en: "Standard", hi: "स्टैंडर्ड" },
    tagline: { en: "Strong, complete home at the lowest price", hi: "सबसे कम कीमत में मज़बूत, पूरा घर" },
    highlights: {
      en: [
        "All structural drawings + full material",
        "UltraTech / ACC cement, Raipur TMT steel",
        "Polycab / Anchor wiring, modular switches",
        "Vitrified tiles, granite stairs",
        "Aluminium windows, flush doors",
        "Asian Paints, Birla White putty",
      ],
      hi: [
        "सभी स्ट्रक्चरल ड्रॉइंग + पूरा मटेरियल",
        "अल्ट्राटेक / ACC सीमेंट, रायपुर TMT सरिया",
        "पॉलीकैब / एंकर वायर, मॉड्यूलर स्विच",
        "विट्रीफाइड टाइल, ग्रेनाइट सीढ़ी",
        "एल्युमिनियम खिड़की, फ्लश दरवाज़े",
        "एशियन पेंट्स, बिरला व्हाइट पुट्टी",
      ],
    },
  },
  {
    id: "premium",
    rate: 1900,
    popular: true,
    name: { en: "Premium", hi: "प्रीमियम" },
    tagline: { en: "Better material + interiors included", hi: "बेहतर मटेरियल + इंटीरियर शामिल" },
    highlights: {
      en: [
        "Everything in Standard, upgraded",
        "Goel TMT steel, Havells / Philips fittings",
        "Sump 6,000 L + 5,000 L water tank",
        "UPVC windows with mosquito mesh",
        "False ceiling, wallpaper, TV unit",
        "Anti-termite + waterproofing with guarantee",
      ],
      hi: [
        "स्टैंडर्ड का सब कुछ, बेहतर क्वालिटी में",
        "गोयल TMT सरिया, हैवेल्स / फिलिप्स फिटिंग",
        "संप 6,000 L + 5,000 L पानी की टंकी",
        "मच्छर जाली वाली UPVC खिड़कियां",
        "फॉल्स सीलिंग, वॉलपेपर, TV यूनिट",
        "दीमक-रोधी + वॉटरप्रूफिंग, गारंटी के साथ",
      ],
    },
  },
];

export const packageById = (id: string) => PACKAGES.find((p) => p.id === id);

/** "—" in a cell means the item is not part of that package (it can be added at extra cost). */
type Cell = { en: string; hi: string };
export interface SpecRow {
  item: Cell;
  standard: Cell;
  premium: Cell;
}
export interface SpecGroup {
  title: Cell;
  rows: SpecRow[];
}

const same = (en: string, hi: string) => ({ en, hi });
const NO: Cell = { en: "—", hi: "—" };
const EXTRA: Cell = { en: "Extra (charged separately)", hi: "अलग से (एक्स्ट्रा)" };

export const SPEC: SpecGroup[] = [
  {
    title: { en: "Foundation", hi: "नींव" },
    rows: [
      { item: same("PCC", "PCC"), standard: same("M15 (1:3:5)", "M15 (1:3:5)"), premium: same("M15 (1:3:5)", "M15 (1:3:5)") },
      {
        item: same("Steel (TMT)", "सरिया (TMT)"),
        standard: same("Raipur TMT bar", "रायपुर TMT सरिया"),
        premium: same("Goel TMT (Fe500 / Fe550D) + G.K + Nakoda SAIL", "गोयल TMT (Fe500 / Fe550D) + G.K + नकोडा SAIL"),
      },
      {
        item: same("Cement", "सीमेंट"),
        standard: same("UltraTech / ACC (+ Mycem, Birla Perfect)", "अल्ट्राटेक / ACC (+ मायसेम, बिरला परफेक्ट)"),
        premium: same("UltraTech / ACC (+ Mycem, Birla Perfect)", "अल्ट्राटेक / ACC (+ मायसेम, बिरला परफेक्ट)"),
      },
      { item: same("Curing", "तराई"), standard: same("10–12 days, wet jute bags", "10–12 दिन, गीले बोरे"), premium: same("10–12 days, wet jute bags", "10–12 दिन, गीले बोरे") },
    ],
  },
  {
    title: { en: "Plinth & slab", hi: "प्लिंथ और छत" },
    rows: [
      { item: same("RCC", "RCC"), standard: same("M20 (1:1.5:3)", "M20 (1:1.5:3)"), premium: same("M20 (1:1.5:3)", "M20 (1:1.5:3)") },
      { item: same("Slab height", "छत की ऊंचाई"), standard: same("Up to 11 ft", "11 फुट तक"), premium: same("Up to 11 ft", "11 फुट तक") },
      {
        item: same("Sump & water tank", "संप और पानी की टंकी"),
        standard: EXTRA,
        premium: same("RCC sump 6,000 L + 5,000 L tank", "RCC संप 6,000 L + 5,000 L टंकी"),
      },
    ],
  },
  {
    title: { en: "Brick work", hi: "ईंट का काम" },
    rows: [
      {
        item: same("Brick", "ईंट"),
        standard: same("Red Ghol brick, Dumi Ghol brick or ACC block", "लाल घोल ईंट, डूमी घोल ईंट या ACC ब्लॉक"),
        premium: same("Red Ghol brick (ZBQ Itarsi)", "लाल घोल ईंट (ZBQ इटारसी)"),
      },
      { item: same("Walls", "दीवारें"), standard: same("8″ outer 1:6, 4″ inner 1:4", "8″ बाहरी 1:6, 4″ अंदर 1:4"), premium: same("8″ outer 1:6, 4″ inner 1:4", "8″ बाहरी 1:6, 4″ अंदर 1:4") },
    ],
  },
  {
    title: { en: "Electrical", hi: "बिजली" },
    rows: [
      { item: same("Wiring", "वायरिंग"), standard: same("Polycab / Anchor", "पॉलीकैब / एंकर"), premium: same("Polycab / Anchor", "पॉलीकैब / एंकर") },
      {
        item: same("Switches", "स्विच"),
        standard: same("Anchor / Havells (Rider) modular", "एंकर / हैवेल्स (राइडर) मॉड्यूलर"),
        premium: same("Anchor / Havells (Picture Rado) modular", "एंकर / हैवेल्स (पिक्चर राडो) मॉड्यूलर"),
      },
      { item: same("MCB", "MCB"), standard: same("Anchor", "एंकर"), premium: same("Havells / Anchor", "हैवेल्स / एंकर") },
      { item: same("Light fittings", "लाइट फिटिंग"), standard: NO, premium: same("Philips / Havells", "फिलिप्स / हैवेल्स") },
      { item: same("Earthing", "अर्थिंग"), standard: EXTRA, premium: same("As per drawing", "ड्रॉइंग के अनुसार") },
    ],
  },
  {
    title: { en: "Flooring", hi: "फ़र्श" },
    rows: [
      {
        item: same("Floor tiles", "फ़र्श टाइल"),
        standard: same("Vitrified, up to ₹520 per box", "विट्रीफाइड, ₹520 प्रति बॉक्स तक"),
        premium: same("Vitrified, up to ₹80 per sq.ft", "विट्रीफाइड, ₹80 प्रति वर्गफुट तक"),
      },
      {
        item: same("Toilet tiles", "टॉयलेट टाइल"),
        standard: same("Glazed, up to ₹520 per box", "ग्लेज़्ड, ₹520 प्रति बॉक्स तक"),
        premium: same("Glazed, up to ₹60 per sq.ft", "ग्लेज़्ड, ₹60 प्रति वर्गफुट तक"),
      },
      {
        item: same("Staircase", "सीढ़ी"),
        standard: same("Granite, up to ₹90 per sq.ft", "ग्रेनाइट, ₹90 प्रति वर्गफुट तक"),
        premium: same("Granite, up to ₹100 per sq.ft", "ग्रेनाइट, ₹100 प्रति वर्गफुट तक"),
      },
      {
        item: same("Parking", "पार्किंग"),
        standard: same("Anti-skid, up to ₹230 per box", "एंटी-स्किड, ₹230 प्रति बॉक्स तक"),
        premium: same("Anti-skid, up to ₹60 per sq.ft", "एंटी-स्किड, ₹60 प्रति वर्गफुट तक"),
      },
    ],
  },
  {
    title: { en: "Doors & windows", hi: "दरवाज़े और खिड़कियां" },
    rows: [
      {
        item: same("Main door", "मुख्य दरवाज़ा"),
        standard: same("Flush door 30 mm, ISI, anti-termite", "फ्लश डोर 30 mm, ISI, दीमक-रोधी"),
        premium: same("Designer flush door 30–50 mm, ISI, anti-termite", "डिज़ाइनर फ्लश डोर 30–50 mm, ISI, दीमक-रोधी"),
      },
      { item: same("Door mica finish", "दरवाज़े पर माइका"), standard: NO, premium: same("Both sides, up to ₹750 per door", "दोनों तरफ़, ₹750 प्रति दरवाज़ा तक") },
      {
        item: same("Windows", "खिड़कियां"),
        standard: same("16 gauge aluminium, 8 mm iron grill", "16 गेज एल्युमिनियम, 8 mm लोहे की ग्रिल"),
        premium: same("UPVC sliding, mosquito mesh, 12 mm grill", "UPVC स्लाइडिंग, मच्छर जाली, 12 mm ग्रिल"),
      },
    ],
  },
  {
    title: { en: "Kitchen", hi: "किचन" },
    rows: [
      {
        item: same("Platform", "प्लेटफॉर्म"),
        standard: same("Granite, up to ₹70 per sq.ft", "ग्रेनाइट, ₹70 प्रति वर्गफुट तक"),
        premium: same("Granite, up to ₹120 per sq.ft", "ग्रेनाइट, ₹120 प्रति वर्गफुट तक"),
      },
      { item: same("Sink", "सिंक"), standard: same("SS 304 undermount, ₹2,200", "SS 304 अंडरमाउंट, ₹2,200"), premium: same("SS 304 undermount, ₹3,200", "SS 304 अंडरमाउंट, ₹3,200") },
    ],
  },
  {
    title: { en: "Painting", hi: "पेंटिंग" },
    rows: [
      { item: same("Putty", "पुट्टी"), standard: same("Birla White, 2 coats", "बिरला व्हाइट, 2 कोट"), premium: same("Birla White, 2 coats", "बिरला व्हाइट, 2 कोट") },
      {
        item: same("Outside", "बाहर"),
        standard: same("Asian Paints exterior + marble texture", "एशियन पेंट्स एक्सटीरियर + मार्बल टेक्सचर"),
        premium: same("Asian Paints exterior + marble texture", "एशियन पेंट्स एक्सटीरियर + मार्बल टेक्सचर"),
      },
      { item: same("Inside", "अंदर"), standard: same("Asian emulsion, 1 coat", "एशियन इमल्शन, 1 कोट"), premium: same("Asian emulsion, 2 coats", "एशियन इमल्शन, 2 कोट") },
    ],
  },
  {
    title: { en: "Interior & extras", hi: "इंटीरियर और बाकी" },
    rows: [
      {
        item: same("False ceiling", "फॉल्स सीलिंग"),
        standard: NO,
        premium: same("Living hall + master bedroom", "हॉल + मास्टर बेडरूम"),
      },
      { item: same("Wallpaper & TV unit", "वॉलपेपर और TV यूनिट"), standard: NO, premium: same("All bedrooms + 1 TV cabinet", "सभी बेडरूम + 1 TV कैबिनेट") },
      { item: same("Anti-termite & waterproofing", "दीमक-रोधी और वॉटरप्रूफिंग"), standard: NO, premium: same("Included, with guarantee papers", "शामिल, गारंटी कागज़ों के साथ") },
      {
        item: same("Railing & gate", "रेलिंग और गेट"),
        standard: same("SS/MS railing with toughened glass, MS gate", "टफन कांच वाली SS/MS रेलिंग, MS गेट"),
        premium: same("Same + 12 mm glass stair railing", "वही + 12 mm कांच की सीढ़ी रेलिंग"),
      },
    ],
  },
];

/**
 * Bhopal market rates for finished-home packages, from builders' public price pages (checked Dec 2026).
 * Shown without naming anyone; refresh when prices change.
 */
export const MARKET = {
  standard: { low: 1700, high: 2400 },
  premium: { low: 2000, high: 3200 },
};
