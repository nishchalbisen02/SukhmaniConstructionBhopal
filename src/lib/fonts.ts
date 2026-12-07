import { Poppins } from "next/font/google";

/** One family for English and Hinglish, so every heading and line looks the same. */
export const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-main",
});
