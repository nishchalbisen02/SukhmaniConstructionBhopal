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
  TrustStrip,
  PayStages,
  TeamTrust,
  BannerShowcase,
  Services,
  Why,
  Work,
} from "@/components/Sections";
import { getDict } from "@/content/dict";
import { SeoLinks } from "@/views/landing";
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

const home = (lang: Lang) => ({ name: "Home", path: "/" });

/* ================================================================= home */

export function homeMetadata(lang: Lang): Metadata {
  return pageMetadata({
    lang,
    path: "/",
    absoluteTitle: true,
    title:
      lang === "hi"
        ? "Bhopal me Ghar Construction ₹575/sq.ft se | 100% Vastu | 0 Advance | Sukhmani"
        : "House Construction Bhopal from ₹575/sq.ft | 100% Vastu | 0 Advance | Sukhmani",
    description:
      lang === "hi"
        ? "Bhopal me apna ghar banwayein — ₹575 (structure), ₹1,050, ₹1,500, ₹1,800 aur ₹2,200 per sq.ft package, 0 advance ke saath kaam start, 100% Vastu ke according, branded material, free 2D + 3D design. Sirf naam aur number se free consultation book karein."
        : "Build your home in Bhopal with rates of ₹575 (structure), ₹1,050, ₹1,500, ₹1,800 and ₹2,200 per sq.ft — zero advance, 100% Vastu-compliant, branded material, free 2D + 3D design. Book a free consultation with just your name and number.",
  });
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <SiteShell lang={lang} path="/">
      <JsonLd data={[businessJsonLd(lang), websiteJsonLd(lang), faqJsonLd(FAQS[lang])]} />
      <Hero lang={lang} />
      <TrustStrip lang={lang} />
      <TeamTrust lang={lang} />
      <PayStages lang={lang} />
      <Services lang={lang} />
      <BannerShowcase lang={lang} />
      <section id="packages" className="section section-tint scroll-mt-16">
        <div className="wrap">
          <SectionHead title={t.pkg.title} sub={t.pkg.sub} />
          <PackageCards lang={lang} />
          <MarketCompare lang={lang} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead title={t.designs.title} sub={t.designs.sub} />
          <DesignGrid lang={lang} limit={6} />
        </div>
      </section>
      <BookingSection lang={lang} />
      <Process lang={lang} />
      <Why lang={lang} />
      <div className="section-tint">
        <FaqList lang={lang} items={FAQS[lang].slice(0, 6)} />
      </div>
      <SeoLinks lang={lang} />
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
    title: `${t.pageTitle} — ₹575 se ₹2,200/sq.ft | Sukhmani`,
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
      <p className="wrap t-small muted -mt-6 mb-10 max-w-3xl text-center font-normal">{t.note}</p>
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
    title: `${t.pageTitle} | Sukhmani Construction`,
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
    title: `${t.pageTitle} (2026) | Sukhmani`,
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
    title: "Privacy Policy",
    updated: "Last update: 7 December 2026",
    body: [
      ["Hum kaun hain", `${BIZ.legalName} (Sukhmani Construction), ${BIZ.street}, Bhopal ${BIZ.postalCode}. Phone ${BIZ.phoneDisplay}.`],
      [
        "Hum kya jaankari lete hain",
        "Consultation book karte samay aap jo likhte hain: naam, mobile number aur — sirf agar aap chahein — package, email, plot size, area, pasand ka din/time aur message. Hum yeh bhi note karte hain ki aap kis page se aur kaise (jaise Google ya WhatsApp) hamari website par aaye.",
      ],
      ["Kyun lete hain", "Sirf aapko call karne, site visit tay karne aur quotation banane ke liye. Hum aapki jaankari kisi ko bechte ya marketing ke liye nahi dete."],
      [
        "Website analytics",
        "Hum Google Analytics, Microsoft Clarity aur Vercel Analytics se samajhte hain ki log website kaise use karte hain (kaun se page, kaun sa device, lagbhag shehar). Ye cookies use kar sakte hain. Form me likha aapka naam ya number inhe nahi jaata.",
      ],
      ["Kitne samay tak rakhte hain", "Enquiry ki jaankari zyada se zyada 3 saal tak, ya aapke kehne par pehle hata dete hain."],
      ["Aapke adhikaar", `Aap kabhi bhi apni jaankari dekhne, sudhaarne ya hataane ke liye keh sakte hain — ${BIZ.phoneDisplay} par call karein ya WhatsApp karein.`],
    ],
  },
};

export function privacyMetadata(lang: Lang): Metadata {
  return pageMetadata({
    lang,
    path: "/privacy",
    title: `${PRIVACY[lang].title} | Sukhmani Construction`,
    description: lang === "hi" ? "Sukhmani Construction aapki jaankari kaise use aur surakshit karta hai." : "How Sukhmani Construction uses and protects your details.",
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
