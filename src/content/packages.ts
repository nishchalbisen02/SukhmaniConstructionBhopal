import type { Lang } from "@/lib/site";

/**
 * Packages, from Sukhmani's own quotation PDFs
 * (₹1,500 = "Sukhmani Quotation - Updated.pdf", ₹1,900 = "Sukhmani Quotation - Blue & White.pdf", phone line updated).
 * The full item-by-item specification is in those PDFs (public/pdf), shown with View / Download buttons.
 * Add the ₹1,700 package here when its quotation is ready.
 */
export type PackageId = "standard" | "premium";

export interface Package {
  id: PackageId;
  rate: number;
  name: Record<Lang, string>;
  tagline: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  /** The owner's own quotation PDF for this package (public/pdf). */
  pdf: string;
  popular?: boolean;
}

export const PACKAGES: Package[] = [
  {
    id: "standard",
    rate: 1500,
    pdf: "/pdf/sukhmani-standard-1500.pdf",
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
    rate: 1900,
    pdf: "/pdf/sukhmani-premium-1900.pdf",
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
];

export const packageById = (id: string) => PACKAGES.find((p) => p.id === id);

/** Bhopal market rates for finished-home packages, from builders' public price pages (checked Dec 2026). Shown without naming anyone. */
export const MARKET = {
  standard: { low: 1700, high: 2400 },
  premium: { low: 2000, high: 3200 },
};
