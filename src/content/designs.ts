import type { Lang } from "@/lib/site";

export interface Design {
  slug: string;
  image: string;
  width: number; // plot width (ft)
  depth: number; // plot depth (ft)
  floors: number; // 1 = G, 2 = G+1 ...
  title: Record<Lang, string>;
  features: Record<Lang, string[]>;
}

/** 3D elevation concepts generated in Canva for this site (not photos of finished projects). */
export const DESIGNS: Design[] = [
  {
    slug: "modern-g1-20x30",
    image: "/designs/modern-g1-20x30.jpg",
    width: 20,
    depth: 30,
    floors: 2,
    title: { en: "Modern G+1 home", hi: "Modern G+1 ghar" },
    features: {
      en: ["Car parking under the house", "Glass-railing balcony", "Wooden louvers on the front"],
      hi: ["Ghar ke neeche car parking", "Glass railing wali balcony", "Saamne wooden louvers"],
    },
  },
  {
    slug: "duplex-30x40",
    image: "/designs/duplex-30x40.jpg",
    width: 30,
    depth: 40,
    floors: 2,
    title: { en: "Contemporary duplex", hi: "Contemporary duplex" },
    features: {
      en: ["Stone cladding front", "Terrace garden", "Covered car porch"],
      hi: ["Stone cladding wala front", "Chhat par garden", "Covered car porch"],
    },
  },
  {
    slug: "villa-g2-30x50",
    image: "/designs/villa-g2-30x50.jpg",
    width: 30,
    depth: 50,
    floors: 3,
    title: { en: "Modern G+2 villa", hi: "Modern G+2 villa" },
    features: {
      en: ["Parking for 2 cars", "Balconies on every floor", "Rooftop pergola"],
      hi: ["2 car ki parking", "Har floor par balcony", "Chhat par pergola"],
    },
  },
  {
    slug: "budget-g1-25x40",
    image: "/designs/budget-g1-25x40.jpg",
    width: 25,
    depth: 40,
    floors: 2,
    title: { en: "Budget family home", hi: "Budget family ghar" },
    features: {
      en: ["Simple, strong and neat", "Low maintenance", "Front balcony"],
      hi: ["Simple, mazboot aur saaf-suthra", "Kam maintenance", "Saamne balcony"],
    },
  },
  {
    slug: "fusion-30x40",
    image: "/designs/fusion-30x40.jpg",
    width: 30,
    depth: 40,
    floors: 2,
    title: { en: "Traditional-modern fusion", hi: "Traditional + modern fusion" },
    features: {
      en: ["Sandstone look with jaali", "Arched windows", "Jharokha balcony"],
      hi: ["Jaali ke saath stone look", "Arch wali khidkiyan", "Jharokha balcony"],
    },
  },
  {
    slug: "twin-rowhouse-40x40",
    image: "/designs/twin-rowhouse-40x40.jpg",
    width: 40,
    depth: 40,
    floors: 2,
    title: { en: "Twin row houses", hi: "Twin row house" },
    features: {
      en: ["Two homes on one plot", "Separate parking for each", "Wooden pergola terraces"],
      hi: ["Ek plot par do ghar", "Dono ki alag parking", "Wooden pergola wali chhat"],
    },
  },
  {
    slug: "shop-flats-30x50",
    image: "/designs/shop-flats-30x50.jpg",
    width: 30,
    depth: 50,
    floors: 3,
    title: { en: "Shops + rental flats", hi: "Dukaan + kiraye ke flat" },
    features: {
      en: ["2 shops on the ground floor", "Family flats above", "Monthly rental income"],
      hi: ["Ground floor par 2 dukaan", "Upar family flat", "Har mahine kiraye ki income"],
    },
  },
  {
    slug: "luxury-corner-40x60",
    image: "/designs/luxury-corner-40x60.jpg",
    width: 40,
    depth: 60,
    floors: 2,
    title: { en: "Luxury corner bungalow", hi: "Luxury corner bungalow" },
    features: {
      en: ["Double-height glass entrance", "Wrap-around balconies", "Landscaped garden"],
      hi: ["Double-height glass entrance", "Chaaron taraf balcony", "Sundar landscaped garden"],
    },
  },
];

export const designBySlug = (slug: string) => DESIGNS.find((d) => d.slug === slug);
