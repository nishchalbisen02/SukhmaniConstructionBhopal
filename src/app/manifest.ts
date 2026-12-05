import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sukhmani Construction Bhopal",
    short_name: "Sukhmani",
    description: "House construction in Bhopal — ₹1,900/sq.ft, no advance, free site visit.",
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
