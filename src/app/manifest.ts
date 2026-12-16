import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sukhmani Construction Bhopal",
    short_name: "Sukhmani",
    description: "House construction in Bhopal — from ₹575/sq.ft, 0 advance, 100% Vastu, free consultation.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#024d87",
    lang: "en-IN",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
