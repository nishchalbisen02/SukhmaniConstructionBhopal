import type { Lang } from "@/lib/site";

export interface Sketch {
  image: string;
  alt: Record<Lang, string>;
  caption: Record<Lang, string>;
}

/** 2D / 3D sketch-style drawings made in Canva for this site (concept drawings, not a client's plans). */
export const SKETCHES: Sketch[] = [
  {
    image: "/designs/sketch-3d-plan-30x40.jpg",
    alt: {
      en: "3D floor plan of a 30×40 house ground floor: parking, living, dining, kitchen, two bedrooms, two bathrooms and staircase",
      hi: "30×40 ghar ke ground floor ka 3D naksha: parking, drawing room, dining, kitchen, do bedroom, do bathroom aur seedhi",
    },
    caption: { en: "3D floor plan — 30×40 plot, 2 BHK with parking", hi: "3D naksha — 30×40 plot, 2 BHK parking ke saath" },
  },
];
