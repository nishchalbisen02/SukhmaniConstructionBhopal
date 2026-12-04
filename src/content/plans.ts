import type { Lang } from "@/lib/site";

export interface Room {
  x: number; // feet from left
  y: number; // feet from back (road is at the bottom)
  w: number;
  h: number;
  en: string;
  hi: string;
}

export interface FloorPlan {
  id: string;
  width: number;
  depth: number;
  title: Record<Lang, string>;
  rooms: Room[];
}

/** Sample ground-floor layouts. The rooms tile each plot exactly (room areas add up to width × depth). */
export const PLANS: FloorPlan[] = [
  {
    id: "20x30",
    width: 20,
    depth: 30,
    title: { en: "20×30 plot — ground floor", hi: "20×30 प्लॉट — ग्राउंड फ्लोर" },
    rooms: [
      { x: 0, y: 0, w: 12, h: 10, en: "Bedroom", hi: "बेडरूम" },
      { x: 12, y: 0, w: 8, h: 10, en: "Dining", hi: "डाइनिंग" },
      { x: 0, y: 10, w: 7, h: 8, en: "Stairs", hi: "सीढ़ी" },
      { x: 7, y: 10, w: 8, h: 8, en: "Kitchen", hi: "किचन" },
      { x: 15, y: 10, w: 5, h: 8, en: "Toilet", hi: "टॉयलेट" },
      { x: 0, y: 18, w: 9, h: 12, en: "Parking", hi: "पार्किंग" },
      { x: 9, y: 18, w: 11, h: 12, en: "Living", hi: "ड्रॉइंग रूम" },
    ],
  },
  {
    id: "30x40",
    width: 30,
    depth: 40,
    title: { en: "30×40 plot — ground floor", hi: "30×40 प्लॉट — ग्राउंड फ्लोर" },
    rooms: [
      { x: 0, y: 0, w: 13, h: 14, en: "Bedroom 1", hi: "बेडरूम 1" },
      { x: 13, y: 0, w: 5, h: 8, en: "Toilet", hi: "टॉयलेट" },
      { x: 13, y: 8, w: 5, h: 6, en: "Passage", hi: "रास्ता" },
      { x: 18, y: 0, w: 12, h: 14, en: "Bedroom 2", hi: "बेडरूम 2" },
      { x: 0, y: 14, w: 8, h: 14, en: "Stairs", hi: "सीढ़ी" },
      { x: 8, y: 14, w: 12, h: 14, en: "Dining", hi: "डाइनिंग" },
      { x: 20, y: 14, w: 5, h: 5, en: "Puja", hi: "पूजा" },
      { x: 25, y: 14, w: 5, h: 5, en: "Toilet", hi: "टॉयलेट" },
      { x: 20, y: 19, w: 10, h: 9, en: "Kitchen", hi: "किचन" },
      { x: 0, y: 28, w: 12, h: 12, en: "Parking", hi: "पार्किंग" },
      { x: 12, y: 28, w: 18, h: 12, en: "Living", hi: "ड्रॉइंग रूम" },
    ],
  },
];
