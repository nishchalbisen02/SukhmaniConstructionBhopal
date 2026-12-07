import type { Metadata } from "next";
import { BIZ, SITE_URL, localePath, type Lang } from "./site";
import type { Faq } from "@/content/faqs";
import { PACKAGES } from "@/content/packages";

export function pageMetadata(opts: { lang: Lang; path: string; title: string; description: string; absoluteTitle?: boolean }): Metadata {
  const { lang, path, title, description } = opts;
  const url = localePath(lang, path);
  const verification: Metadata["verification"] = {};
  verification.google = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "nfVAipgLyhaBrEEvdklgydCxxlNhKdw42ZXgWASTcSA";
  if (process.env.NEXT_PUBLIC_BING_VERIFICATION) verification.other = { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION };
  return {
    metadataBase: new URL(SITE_URL),
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: { "en-IN": localePath("en", path), "hi-IN": localePath("hi", path), "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      url,
      siteName: BIZ.fullName,
      title,
      description,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: lang === "hi" ? ["en_IN"] : ["hi_IN"],
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Sukhmani Construction Bhopal — ₹1,900/sq.ft, no advance" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    verification,
    other: { "geo.region": "IN-MP", "geo.placename": "Bhopal" },
    formatDetection: { telephone: true },
  };
}

const BUSINESS_ID = `${SITE_URL}/#business`;

export function businessJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: BIZ.fullName,
    alternateName: [BIZ.legalName, "Sukhmani Constructions Bhopal", "सुखमणि कंस्ट्रक्शन भोपाल"],
    slogan: BIZ.slogan,
    description:
      lang === "hi"
        ? "Bhopal me ghar banwayein — ₹1,500 aur ₹1,900 per sq.ft package, saare tax shamil, koi advance nahi, branded material, free consultation."
        : "House construction company in Bhopal — ₹1,500 (Standard) and ₹1,900 (Premium) per sq.ft packages with all taxes included, zero advance (Pehle Kaam, Phir Daam), branded material, free consultation, 2D plan and 3D design.",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.png`,
    image: [`${SITE_URL}/assets/images/house-completed.jpg`, `${SITE_URL}/designs/duplex-30x40.jpg`],
    telephone: BIZ.phone,
    priceRange: "₹1,500–₹1,900 per sq.ft",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: BIZ.street,
      addressLocality: BIZ.city,
      addressRegion: BIZ.region,
      postalCode: BIZ.postalCode,
      addressCountry: BIZ.country,
    },
    areaServed: { "@type": "City", name: "Bhopal", containedInPlace: { "@type": "State", name: "Madhya Pradesh" } },
    knowsLanguage: ["en", "hi"],
    contactPoint: [
      { "@type": "ContactPoint", telephone: BIZ.phone, contactType: "sales", areaServed: "IN", availableLanguage: ["English", "Hindi"] },
      { "@type": "ContactPoint", telephone: BIZ.phone2, contactType: "customer service", areaServed: "IN", availableLanguage: ["English", "Hindi"] },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Construction services",
      itemListElement: [
        ["Complete house construction", "Turnkey home construction in Bhopal from ₹1,500 per sq.ft, all taxes included"],
        ["2D floor plan and 3D elevation design", "Prepared after the site visit"],
        ["Renovation and adding a floor", ""],
        ["Interior and false ceiling", ""],
        ["Modular kitchen and sanitary", ""],
        ["Fabrication — SS/MS railings and gates", ""],
        ["Commercial buildings — shops with flats", ""],
      ].map(([name, description]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, ...(description ? { description } : {}), areaServed: "Bhopal" },
      })),
    },
    makesOffer: PACKAGES.map((p) => ({
      "@type": "Offer",
      name: `${p.name.en} house construction package`,
      description: p.highlights.en.join("; "),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.rate,
        priceCurrency: "INR",
        unitText: "per sq.ft built-up area",
        valueAddedTaxIncluded: true,
      },
    })),
  };
}

export function websiteJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BIZ.fullName,
    inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbJsonLd(lang: Lang, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${localePath(lang, it.path)}`,
    })),
  };
}
