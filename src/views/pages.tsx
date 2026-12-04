import type { Metadata } from "next";
import Link from "next/link";
import Calculator from "@/components/Calculator";
import LeadForm from "@/components/LeadForm";
import { JsonLd, SiteShell } from "@/components/Shell";
import { Areas, Contact, CostTable, DesignGrid, FaqList, FloorPlans, Hero, Process, Rate, Why, Work } from "@/components/Sections";
import { getDict } from "@/content/dict";
import { DESIGNS } from "@/content/designs";
import { FAQS } from "@/content/faqs";
import { floorsLabel } from "@/lib/estimate";
import { breadcrumbJsonLd, businessJsonLd, faqJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import { BIZ, SITE_URL, localePath, type Lang } from "@/lib/site";

function BookingSection({ lang, tight = false }: { lang: Lang; tight?: boolean }) {
  return (
    <section id="book" className={tight ? "pb-4 pt-6 md:pt-10" : "section"}>
      <div className="wrap max-w-2xl">
        <LeadForm lang={lang} t={getDict(lang).form} />
      </div>
    </section>
  );
}

/* ================================================================= home */

export function homeMetadata(lang: Lang): Metadata {
  return pageMetadata({
    lang,
    path: "/",
    absoluteTitle: true,
    title:
      lang === "hi"
        ? "भोपाल में घर निर्माण ₹1,900/वर्गफुट | बिना एडवांस | सुखमणि कंस्ट्रक्शन"
        : "House Construction in Bhopal at ₹1,900/sq.ft | No Advance | Sukhmani Construction",
    description:
      lang === "hi"
        ? "भोपाल में अपना घर बनवाएं — ₹1,900 प्रति वर्गफुट सब शामिल, कोई एडवांस नहीं, ब्रांडेड मटेरियल, मुफ़्त 2D नक्शा व 3D एलिवेशन। सिर्फ़ नाम और नंबर से मुफ़्त साइट विज़िट बुक करें।"
        : "Build your home in Bhopal at ₹1,900/sq.ft all-inclusive with zero advance, branded material and a free 2D plan & 3D elevation. Book a free site visit with just your name and number.",
  });
}

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <SiteShell lang={lang} path="/">
      <JsonLd data={[businessJsonLd(lang), websiteJsonLd(lang), faqJsonLd(FAQS[lang])]} />
      <Hero lang={lang} />
      <BookingSection lang={lang} tight />
      <Why lang={lang} />
      <section className="section bg-navy-50">
        <div className="wrap">
          <DesignGrid lang={lang} limit={3} />
        </div>
      </section>
      <Rate lang={lang} />
      <section id="cost" className="section">
        <div className="wrap">
          <Calculator t={getDict(lang).calc} />
        </div>
      </section>
      <Process lang={lang} />
      <Work lang={lang} />
      <Areas lang={lang} />
      <FaqList lang={lang} />
      <Contact lang={lang} />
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
  const d = getDict(lang);
  const t = d.designs;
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
      <JsonLd
        data={[
          itemList,
          breadcrumbJsonLd(lang, [
            { name: lang === "hi" ? "होम" : "Home", path: "/" },
            { name: t.pageTitle, path: "/designs" },
          ]),
        ]}
      />
      <section className="bg-navy-900 py-10 text-white md:py-14">
        <div className="wrap">
          <h1 className="text-[2rem] leading-tight text-white sm:text-5xl">{t.pageTitle}</h1>
          <p className="mt-3 max-w-3xl text-xl text-navy-100">{t.pageSub}</p>
          <a href="#book" className="btn btn-white mt-6 text-xl">
            {d.bookVisit}
          </a>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <DesignGrid lang={lang} headingLevel="none" />
        </div>
      </section>
      <section className="section bg-navy-50">
        <div className="wrap">
          <FloorPlans lang={lang} />
        </div>
      </section>
      <BookingSection lang={lang} />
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
  const d = getDict(lang);
  const t = d.calc;
  const costFaqs = FAQS[lang].slice(0, 3);
  return (
    <SiteShell lang={lang} path="/cost-calculator">
      <JsonLd
        data={[
          faqJsonLd(costFaqs),
          breadcrumbJsonLd(lang, [
            { name: lang === "hi" ? "होम" : "Home", path: "/" },
            { name: t.pageTitle, path: "/cost-calculator" },
          ]),
        ]}
      />
      <section className="bg-navy-900 py-10 text-white md:py-14">
        <div className="wrap">
          <h1 className="text-[2rem] leading-tight text-white sm:text-5xl">{t.pageTitle}</h1>
          <p className="mt-3 max-w-3xl text-xl text-navy-100">{t.pageSub}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Calculator t={t} />
          <div className="mx-auto mt-10 max-w-3xl">
            <h2 className="h2">{t.howTitle}</h2>
            <ul className="mt-4 space-y-2 text-lg">
              {t.how.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true" className="font-bold text-navy-600">
                    •
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section bg-navy-50">
        <div className="wrap">
          <CostTable lang={lang} />
        </div>
      </section>
      <FaqList lang={lang} items={costFaqs} />
      <BookingSection lang={lang} />
    </SiteShell>
  );
}

/* ============================================================== privacy */

const PRIVACY: Record<Lang, { title: string; updated: string; body: [string, string][] }> = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated: 4 December 2026",
    body: [
      ["Who we are", `${BIZ.legalName} (Sukhmani Construction), ${BIZ.street}, Bhopal ${BIZ.postalCode}. Phone ${BIZ.phoneDisplay}.`],
      [
        "What we collect",
        "When you book a site visit we collect the details you type: name, mobile number and, only if you choose, email, plot size, area, visit day/time and message. We also record which page you used and how you reached our website (for example Google or WhatsApp).",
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
    updated: "अंतिम अपडेट: 4 दिसंबर 2026",
    body: [
      ["हम कौन हैं", `${BIZ.legalName} (सुखमणि कंस्ट्रक्शन), ${BIZ.street}, भोपाल ${BIZ.postalCode}। फ़ोन ${BIZ.phoneDisplay}।`],
      [
        "हम क्या जानकारी लेते हैं",
        "साइट विज़िट बुक करते समय आप जो लिखते हैं: नाम, मोबाइल नंबर और — केवल अगर आप चाहें — ईमेल, प्लॉट साइज़, जगह, विज़िट का दिन/समय और संदेश। हम यह भी दर्ज करते हैं कि आप किस पेज से और कैसे (जैसे गूगल या व्हाट्सएप) हमारी वेबसाइट पर आए।",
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
          <h1 className="text-4xl">{p.title}</h1>
          <p className="mt-2 text-muted">{p.updated}</p>
          <div className="mt-8 space-y-6 text-lg">
            {p.body.map(([h, txt]) => (
              <div key={h}>
                <h2 className="text-2xl">{h}</h2>
                <p className="mt-2">{txt}</p>
              </div>
            ))}
          </div>
          <Link href={`${localePath(lang, "/")}#book`} className="btn btn-navy mt-10">
            {getDict(lang).bookVisit}
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
