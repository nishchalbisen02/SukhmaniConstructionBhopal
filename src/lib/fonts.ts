import { Mukta } from "next/font/google";

/** One family that covers both Hindi (Devanagari) and English — fewer font files, faster pages. */
export const mukta = Mukta({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin", "devanagari"],
  display: "swap",
  variable: "--font-mukta",
});
