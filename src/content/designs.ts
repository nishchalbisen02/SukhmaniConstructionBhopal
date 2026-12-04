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
    title: { en: "Modern G+1 home", hi: "मॉडर्न G+1 घर" },
    features: {
      en: ["Car parking under the house", "Glass-railing balcony", "Wooden louvers on the front"],
      hi: ["घर के नीचे कार पार्किंग", "कांच की रेलिंग वाली बालकनी", "सामने लकड़ी की पट्टियां"],
    },
  },
  {
    slug: "duplex-30x40",
    image: "/designs/duplex-30x40.jpg",
    width: 30,
    depth: 40,
    floors: 2,
    title: { en: "Contemporary duplex", hi: "कंटेम्परेरी डुप्लेक्स" },
    features: {
      en: ["Stone cladding front", "Terrace garden", "Covered car porch"],
      hi: ["पत्थर की क्लैडिंग वाला फ्रंट", "छत पर बगीचा", "ढका हुआ कार पोर्च"],
    },
  },
  {
    slug: "villa-g2-30x50",
    image: "/designs/villa-g2-30x50.jpg",
    width: 30,
    depth: 50,
    floors: 3,
    title: { en: "Modern G+2 villa", hi: "मॉडर्न G+2 विला" },
    features: {
      en: ["Parking for 2 cars", "Balconies on every floor", "Rooftop pergola"],
      hi: ["2 कार की पार्किंग", "हर मंज़िल पर बालकनी", "छत पर पर्गोला"],
    },
  },
  {
    slug: "budget-g1-25x40",
    image: "/designs/budget-g1-25x40.jpg",
    width: 25,
    depth: 40,
    floors: 2,
    title: { en: "Budget family home", hi: "बजट फैमिली घर" },
    features: {
      en: ["Simple, strong and neat", "Low maintenance", "Front balcony"],
      hi: ["सरल, मज़बूत और साफ़-सुथरा", "कम रखरखाव", "सामने बालकनी"],
    },
  },
  {
    slug: "fusion-30x40",
    image: "/designs/fusion-30x40.jpg",
    width: 30,
    depth: 40,
    floors: 2,
    title: { en: "Traditional-modern fusion", hi: "पारंपरिक-मॉडर्न मेल" },
    features: {
      en: ["Sandstone look with jaali", "Arched windows", "Jharokha balcony"],
      hi: ["जाली के साथ पत्थर का लुक", "मेहराबदार खिड़कियां", "झरोखा बालकनी"],
    },
  },
  {
    slug: "twin-rowhouse-40x40",
    image: "/designs/twin-rowhouse-40x40.jpg",
    width: 40,
    depth: 40,
    floors: 2,
    title: { en: "Twin row houses", hi: "ट्विन रो हाउस" },
    features: {
      en: ["Two homes on one plot", "Separate parking for each", "Wooden pergola terraces"],
      hi: ["एक प्लॉट पर दो घर", "दोनों की अलग पार्किंग", "लकड़ी के पर्गोला वाली छत"],
    },
  },
  {
    slug: "shop-flats-30x50",
    image: "/designs/shop-flats-30x50.jpg",
    width: 30,
    depth: 50,
    floors: 3,
    title: { en: "Shops + rental flats", hi: "दुकानें + किराये के फ्लैट" },
    features: {
      en: ["2 shops on the ground floor", "Family flats above", "Monthly rental income"],
      hi: ["ग्राउंड फ्लोर पर 2 दुकानें", "ऊपर फैमिली फ्लैट", "हर महीने किराये की आमदनी"],
    },
  },
  {
    slug: "luxury-corner-40x60",
    image: "/designs/luxury-corner-40x60.jpg",
    width: 40,
    depth: 60,
    floors: 2,
    title: { en: "Luxury corner bungalow", hi: "लग्ज़री कॉर्नर बंगला" },
    features: {
      en: ["Double-height glass entrance", "Wrap-around balconies", "Landscaped garden"],
      hi: ["डबल-हाइट कांच का प्रवेश", "चारों ओर बालकनी", "सजा हुआ बगीचा"],
    },
  },
];

export const designBySlug = (slug: string) => DESIGNS.find((d) => d.slug === slug);
