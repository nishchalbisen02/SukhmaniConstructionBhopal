import { Poppins } from "next/font/google";

/** One family for both English and Hindi (Poppins has Devanagari), so every heading and line looks the same. */
export const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "devanagari"],
  display: "swap",
  variable: "--font-main",
});
