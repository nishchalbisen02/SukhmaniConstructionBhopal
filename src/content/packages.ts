import type { Lang } from "@/lib/site";

/**
 * Packages, from Sukhmani's own quotation PDFs
 * (₹1,500 = "Sukhmani Quotation - Updated.pdf", ₹1,900 = "Sukhmani Quotation - Blue & White.pdf", phone line updated).
 * The full item-by-item specification is in those PDFs (public/pdf), shown with View / Download buttons.
 * 2026-12-16 rates from the owner: 575 (structure), 1050, 1500, 1800, 2200.
 * The ₹1,800 package has no PDF yet (the old Premium PDF says ₹1,900).
 */
export type PackageId = "structure" | "basic" | "standard" | "premium" | "luxury";

export interface Package {
  id: PackageId;
  rate: number;
  name: Record<Lang, string>;
  tagline: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  /** The owner's own quotation PDF for this package (public/pdf), when it matches the current rate. */
  pdf?: string;
  /** Rate confirmed as tax-inclusive (from the owner's quotation). */
  taxesIncluded?: boolean;
  popular?: boolean;
}

export const PACKAGES: Package[] = [
  {
    id: "structure",
    rate: 575,
    name: { en: "Structure", hi: "Structure (Dhaancha)" },
    tagline: { en: "Only the structure of your house", hi: "Sirf ghar ka dhaancha" },
    highlights: {
      en: ["Foundation, columns, beams and roof slab", "As per structural drawing", "Engineer supervision on site", "Exact scope written in the agreement"],
      hi: ["Neev, column, beam aur chhat", "Structural drawing ke hisaab se", "Site par engineer ki nigraani", "Kya-kya shamil hai, agreement me likha"],
    },
  },
  {
    id: "basic",
    rate: 1050,
    name: { en: "Basic", hi: "Basic" },
    tagline: { en: "A complete house on a tight budget", hi: "Kam budget me poora ghar" },
    highlights: {
      en: ["Lowest-budget house package", "Full material list in the free consultation", "Written in the agreement with company names"],
      hi: ["Sabse kam budget wala ghar package", "Poori material list free consultation me", "Company name ke saath agreement me likha"],
    },
  },
  {
    id: "standard",
    rate: 1500,
    pdf: "/pdf/sukhmani-standard-1500.pdf",
    taxesIncluded: true,
    name: { en: "Standard", hi: "Standard" },
    tagline: { en: "Strong, complete home at the lowest price", hi: "Sabse kam rate me mazboot, poora ghar" },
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
        "Saari structural drawing + poora material",
        "UltraTech / ACC cement, Raipur TMT sariya",
        "Polycab / Anchor wiring, modular switch",
        "Vitrified tiles, granite ki seedhi",
        "Aluminium khidki, flush darwaze",
        "Asian Paints, Birla White putty",
      ],
    },
  },
  {
    id: "premium",
    rate: 1800,
    popular: true,
    name: { en: "Premium", hi: "Premium" },
    tagline: { en: "Better material + interiors included", hi: "Better material + interior bhi shamil" },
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
        "Standard ka sab kuch, upgrade karke",
        "Goel TMT sariya, Havells / Philips fitting",
        "Sump 6,000 L + 5,000 L paani ki tanki",
        "Machhar jaali wali UPVC khidkiyan",
        "False ceiling, wallpaper, TV unit",
        "Deemak-rodhi + waterproofing, guarantee ke saath",
      ],
    },
  },
  {
    id: "luxury",
    rate: 2200,
    name: { en: "Luxury", hi: "Luxury" },
    tagline: { en: "Top-end material and finishes", hi: "Sabse badhiya material aur finishing" },
    highlights: {
      en: ["Everything in Premium, upgraded", "Premium brands for every item", "Full material list in the free consultation"],
      hi: ["Premium ka sab kuch, aur upgrade", "Har cheez me top brand", "Poori material list free consultation me"],
    },
  },
];

export const packageById = (id: string) => PACKAGES.find((p) => p.id === id);

/** Bhopal market rates for finished-home packages, from builders' public price pages (checked Dec 2026). Shown without naming anyone. */
export const MARKET: Partial<Record<PackageId, { low: number; high: number }>> = {
  standard: { low: 1700, high: 2400 },
  premium: { low: 2000, high: 3200 },
};
