import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "@/components/Calculator";
import LeadForm from "@/components/LeadForm";
import { JsonLd, SiteShell } from "@/components/Shell";
import {
  Contact,
  CostTable,
  DesignGrid,
  FaqList,
  FloorPlans,
  Hero,
  MarketCompare,
  PackageCards,
  Process,
  SectionHead,
  Sketches,
  SpecTable,
  Why,
  Work,
} from "@/components/Sections";
import { getDict } from "@/content/dict";
import { DESIGNS } from "@/content/designs";
import { FAQS } from "@/content/faqs";
import { floorsLabel } from "@/lib/estimate";
import { breadcrumbJsonLd, businessJsonLd, faqJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import { BIZ, SITE_URL, localePath, type Lang } from "@/lib/site";

function BookingSection({ lang, tint = true }: { lang: Lang; tint?: boolean }) {
  return (
    <section id="book" className={`section scroll-mt-16 ${tint ? "section-tint" : ""}`}>
      <div className="wrap max-w-2xl">
        <LeadForm lang={lang} t={getDict(lang).form} />
      </div>
    </section>
  );
}

function PageHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="bg-brand py-10 text-white md:py-14">
      <div className="wrap max-w-3xl text-center">
        <h1 className="t-h1 text-white">{title}</h1>
        <p className="mt-3 text-brand-100">{sub}</p>
      </div>
    </section>
  );
}

const home = (lang: Lang) => ({ name: lang === "hi" ? "होम" : "Home", path: "/" });

/* ================================================================= home */

export function homeMetadata(lang: Lang): Metadata {
  return pageMetadata({
    lang,
    path: "/",
    absoluteTitle: true,
    title:
      lang === "hi"
        ? "भोपाल में घर निर्माण ₹1,500/वर्गफुट से | बिना एडवांस | सुखमणि कंस्ट्रक्शन"
        : "House Construction in Bhopal from ₹1,500/sq.ft | No Advance | Sukhmani Construction",
    description:
      lang === "hi"
        ? "भोपाल में अपना घर बनवाएं — ₹1,500 और ₹1,900 प्रति वर्गफुट पैकेज, सारे टैक्स शामिल, कोई एडवांस नहीं, ब्रांडेड मटेरियल, मुफ़्त 2D नक्शा व 3D डिज़ाइन। सिर्फ़ नाम और नंबर से मुफ़्त कंसल्टेशन बुक करें।"
        : "Build your home in Bhopal with ₹1,500 and ₹1,900 per sq.ft packages — all taxes included, zero advance, branded material, free 2D plan & 3D design. Book a free consultation with just your name and number.",
  });
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <SiteShell lang={lang} path="/">
      <JsonLd data={[businessJsonLd(lang), websiteJsonLd(lang), faqJsonLd(FAQS[lang])]} />
      <Hero lang={lang} />
      <section id="packages" className="section scroll-mt-16">
        <div className="wrap">
          <SectionHead title={t.pkg.title} sub={t.pkg.sub} />
          <PackageCards lang={lang} />
          <MarketCompare lang={lang} />
        </div>
      </section>
      <BookingSection lang={lang} />
      <Why lang={lang} />
      <Process lang={lang} />
      <section className="section">
        <div className="wrap">
          <SectionHead title={t.designs.title} sub={t.designs.sub} />
          <DesignGrid lang={lang} limit={3} />
        </div>
      </section>
      <div className="section-tint">
        <FaqList lang={lang} items={FAQS[lang].slice(0, 6)} />
      </div>
      <Contact lang={lang} />
    </SiteShell>
  );
}

/* ============================================================= packages */

export function packagesMetadata(lang: Lang): Metadata {
  const t = getDict(lang).pkg;
  return pageMetadata({
    lang,
    path: "/packages",
    absoluteTitle: true,
    title: lang === "hi" ? `${t.pageTitle} — ₹1,500 और ₹1,900 | सुखमणि` : `${t.pageTitle} — ₹1,500 & ₹1,900 | Sukhmani`,
    description: t.pageSub,
  });
}

export function PackagesPage({ lang }: { lang: Lang }) {
  const t = getDict(lang).pkg;
  const faqs = FAQS[lang].slice(0, 3);
  return (
    <SiteShell lang={lang} path="/packages">
      <JsonLd data={[faqJsonLd(faqs), breadcrumbJsonLd(lang, [home(lang), { name: t.pageTitle, path: "/packages" }])]} />
      <PageHeader title={t.pageTitle} sub={t.pageSub} />
      <section className="section">
        <div className="wrap">
          <PackageCards lang={lang} />
          <MarketCompare lang={lang} />
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <SectionHead title={lang === "hi" ? "पूरी मटेरियल लिस्ट" : "Full material list"} sub={t.taxes} />
          <SpecTable lang={lang} />
        </div>
      </section>
      <FaqList lang={lang} items={faqs} />
      <BookingSection lang={lang} />
    </SiteShell>
  );
}

/* ============================================================== designs */

export function designsMetadata(lang: Lang): Metadata {
  const t = getDict(lang).designs;
  return pageMetadata({
    lang,
    path: "/designs",
    title: lang === "hi" ? `${t.pageTitle} | सुखमणि कंस्ट्रक्शन` : `${t.pageTitle} | Sukhmani Construction`,
    description: t.pageSub,
    absoluteTitle: true,
  });
}

export function DesignsPage({ lang }: { lang: Lang }) {
  const t = getDict(lang).designs;
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.pageTitle,
    itemListElement: DESIGNS.map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "ImageObject",
        contentUrl: `${SITE_URL}${x.image}`,
        name: `${x.title[lang]} — ${x.width}×${x.depth}, ${floorsLabel(x.floors)}`,
        description: x.features[lang].join(", "),
        creator: { "@type": "Organization", name: BIZ.fullName },
      },
    })),
  };
  return (
    <SiteShell lang={lang} path="/designs">
      <JsonLd data={[itemList, breadcrumbJsonLd(lang, [home(lang), { name: t.pageTitle, path: "/designs" }])]} />
      <PageHeader title={t.pageTitle} sub={t.pageSub} />
      <section className="section">
        <div className="wrap">
          <DesignGrid lang={lang} />
        </div>
      </section>
      <FloorPlans lang={lang} />
      <Sketches lang={lang} />
      <Work lang={lang} />
      <BookingSection lang={lang} tint={false} />
    </SiteShell>
  );
}

/* ================================================================= cost */

export function costMetadata(lang: Lang): Metadata {
  const t = getDict(lang).calc;
  return pageMetadata({
    lang,
    path: "/cost-calculator",
    title: lang === "hi" ? `${t.pageTitle} (2026) | सुखमणि` : `${t.pageTitle} (2026) | Sukhmani`,
    description: t.pageSub,
    absoluteTitle: true,
  });
}

export function CostPage({ lang }: { lang: Lang }) {
  const t = getDict(lang).calc;
  const costFaqs = FAQS[lang].slice(0, 3);
  return (
    <SiteShell lang={lang} path="/cost-calculator">
      <JsonLd data={[faqJsonLd(costFaqs), breadcrumbJsonLd(lang, [home(lang), { name: t.pageTitle, path: "/cost-calculator" }])]} />
      <PageHeader title={t.pageTitle} sub={t.pageSub} />
      <section className="section">
        <div className="wrap">
          <Calculator t={t} lang={lang} />
          <div className="mx-auto mt-10 max-w-3xl">
            <h2 className="t-h2">{t.howTitle}</h2>
            <ul className="mt-4 space-y-2">
              {t.how.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-brand">
                    •
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CostTable lang={lang} />
      <FaqList lang={lang} items={costFaqs} />
      <BookingSection lang={lang} />
    </SiteShell>
  );
}

/* ============================================================== privacy */

const PRIVACY: Record<Lang, { title: string; updated: string; body: [string, string][] }> = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated: 6 December 2026",
    body: [
      ["Who we are", `${BIZ.legalName} (Sukhmani Construction), ${BIZ.street}, Bhopal ${BIZ.postalCode}. Phone ${BIZ.phoneDisplay}.`],
      [
        "What we collect",
        "When you book a consultation we collect the details you type: name, mobile number and, only if you choose, package, email, plot size, area, preferred day/time and message. We also record which page you used and how you reached our website (for example Google or WhatsApp).",
      ],
      ["Why we collect it", "Only to call you back, plan your site visit and prepare your quotation. We do not sell or share your details with anyone for marketing."],
      [
        "Website analytics",
        "We use Google Analytics, Microsoft Clarity and Vercel Analytics to understand how visitors use the website (pages visited, device type, approximate location). These tools may use cookies. They do not receive the name or number you type in our form.",
      ],
      ["How long we keep it", "We keep enquiry details for up to 3 years, or less if you ask us to delete them."],
      ["Your rights", `You can ask us to see, correct or delete your details at any time — call ${BIZ.phoneDisplay} or message us on WhatsApp.`],
    ],
  },
  hi: {
    title: "प्राइवेसी पॉलिसी",
    updated: "अंतिम अपडेट: 6 दिसंबर 2026",
    body: [
      ["हम कौन हैं", `${BIZ.legalName} (सुखमणि कंस्ट्रक्शन), ${BIZ.street}, भोपाल ${BIZ.postalCode}। फ़ोन ${BIZ.phoneDisplay}।`],
      [
        "हम क्या जानकारी लेते हैं",
        "कंसल्टेशन बुक करते समय आप जो लिखते हैं: नाम, मोबाइल नंबर और — केवल अगर आप चाहें — पैकेज, ईमेल, प्लॉट साइज़, जगह, पसंदीदा दिन/समय और संदेश। हम यह भी दर्ज करते हैं कि आप किस पेज से और कैसे (जैसे गूगल या व्हाट्सएप) हमारी वेबसाइट पर आए।",
      ],
      ["क्यों लेते हैं", "सिर्फ़ आपको कॉल करने, साइट विज़िट तय करने और कोटेशन बनाने के लिए। हम आपकी जानकारी किसी को बेचते या मार्केटिंग के लिए नहीं देते।"],
      [
        "वेबसाइट एनालिटिक्स",
        "हम Google Analytics, Microsoft Clarity और Vercel Analytics से समझते हैं कि लोग वेबसाइट कैसे इस्तेमाल करते हैं (कौन से पेज, कौन सा डिवाइस, लगभग शहर)। ये कुकीज़ इस्तेमाल कर सकते हैं। फॉर्म में लिखा आपका नाम या नंबर इन्हें नहीं जाता।",
      ],
      ["कितने समय तक रखते हैं", "पूछताछ की जानकारी अधिकतम 3 साल तक, या आपके कहने पर पहले हटा देते हैं।"],
      ["आपके अधिकार", `आप कभी भी अपनी जानकारी देखने, सुधारने या हटाने के लिए कह सकते हैं — ${BIZ.phoneDisplay} पर कॉल करें या व्हाट्सएप करें।`],
    ],
  },
};

export function privacyMetadata(lang: Lang): Metadata {
  return pageMetadata({
    lang,
    path: "/privacy",
    title: `${PRIVACY[lang].title} | ${lang === "hi" ? "सुखमणि कंस्ट्रक्शन" : "Sukhmani Construction"}`,
    description: lang === "hi" ? "सुखमणि कंस्ट्रक्शन आपकी जानकारी कैसे इस्तेमाल और सुरक्षित करता है।" : "How Sukhmani Construction uses and protects your details.",
    absoluteTitle: true,
  });
}

export function PrivacyPage({ lang }: { lang: Lang }) {
  const p = PRIVACY[lang];
  return (
    <SiteShell lang={lang} path="/privacy" hasForm={false}>
      <section className="section">
        <div className="wrap max-w-3xl">
          <h1 className="t-h1">{p.title}</h1>
          <p className="muted mt-2">{p.updated}</p>
          <div className="mt-8 space-y-6">
            {p.body.map(([h, txt]) => (
              <div key={h}>
                <h2 className="t-h3">{h}</h2>
                <p className="mt-1">{txt}</p>
              </div>
            ))}
          </div>
          <Link href={`${localePath(lang, "/")}#book`} className="btn btn-primary mt-10">
            {getDict(lang).bookVisit}
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
