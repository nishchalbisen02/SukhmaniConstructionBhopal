import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { JsonLd, SiteShell } from "@/components/Shell";
import { Contact, FaqList, PayStages, Services, TeamTrust, TrustStrip } from "@/components/Sections";
import { getDict } from "@/content/dict";
import { AREA_PAGES, COST_PAGES, SERVICE_PAGES, areaBySlug, costBySlug, serviceBySlug, type Faq } from "@/content/seo-pages";
import { builtUpArea, inr, lakh } from "@/lib/estimate";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { BIZ, localePath, type Lang } from "@/lib/site";

/* ------------------------------------------------------------ shared layout */

function LandingHero({ lang, h1, intro, points }: { lang: Lang; h1: string; intro: string; points: string[] }) {
  const d = getDict(lang);
  return (
    <section className="blueprint border-b-4 border-accent">
      <div className="wrap max-w-4xl py-8 md:py-12">
        <p className="inline-flex rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-white">{d.hero.vastu}</p>
        <h1 className="mt-3 text-[2rem] font-extrabold leading-tight text-brand md:text-5xl">{h1}</h1>
        <p className="mt-3 text-[1.0625rem] text-ink md:text-lg">{intro}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2 rounded-xl bg-white px-3 py-2.5 font-semibold text-brand shadow-sm">
              <span className="text-accent">✓</span> {p}
            </li>
          ))}
        </ul>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <a href={`tel:${BIZ.phone}`} className="btn btn-red">
            📞 {d.hero.cta2} · {BIZ.phoneDisplay}
          </a>
          <a href="#book" className="btn btn-outline bg-white">
            {d.hero.cta1}
          </a>
        </div>
      </div>
    </section>
  );
}

function Booking({ lang }: { lang: Lang }) {
  return (
    <section id="book" className="section section-tint scroll-mt-16">
      <div className="wrap max-w-2xl">
        <LeadForm lang={lang} t={getDict(lang).form} />
      </div>
    </section>
  );
}

/** Links to every other search page, so Google finds them all and visitors can move around. */
export function SeoLinks({ lang }: { lang: Lang }) {
  const hi = lang === "hi";
  const group = (title: string, links: { href: string; label: string }[]) => (
    <div>
      <h2 className="t-h3 text-brand">{title}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-brand hover:border-brand">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section className="section border-t border-line">
      <div className="wrap grid gap-8">
        {group(
          hi ? "Hamari services" : "Our services",
          SERVICE_PAGES.map((s) => ({ href: localePath(lang, `/services/${s.slug}`), label: s.h1[lang] })),
        )}
        {group(
          hi ? "Bhopal me kahan kaam karte hain" : "Areas we build in, Bhopal",
          AREA_PAGES.map((a) => ({ href: localePath(lang, `/areas/${a.slug}`), label: hi ? `${a.name} me ghar construction` : `House construction ${a.name}` })),
        )}
        {group(
          hi ? "Plot size ke hisaab se kharcha" : "Cost by plot size",
          COST_PAGES.map((c) => ({ href: localePath(lang, `/cost/${c.slug}`), label: hi ? `${c.w}×${c.d} ghar ka kharcha` : `${c.w}×${c.d} house cost` })),
        )}
      </div>
    </section>
  );
}

function Landing({ lang, path, crumb, h1, intro, points, faqs }: { lang: Lang; path: string; crumb: string; h1: string; intro: string; points: string[]; faqs: Faq[] }) {
  return (
    <SiteShell lang={lang} path={path}>
      <JsonLd data={[faqJsonLd(faqs), breadcrumbJsonLd(lang, [{ name: "Home", path: "/" }, { name: crumb, path }])]} />
      <LandingHero lang={lang} h1={h1} intro={intro} points={points} />
      <TrustStrip lang={lang} />
      <TeamTrust lang={lang} />
      <PayStages lang={lang} />
      <Services lang={lang} />
      <FaqList lang={lang} items={faqs} />
      <Booking lang={lang} />
      <SeoLinks lang={lang} />
      <Contact lang={lang} />
    </SiteShell>
  );
}

const COMMON_FAQ: Record<Lang, Faq[]> = {
  en: [
    { q: "How do I start?", a: "Call or book a free consultation. We visit your plot, make a free 2D + 3D design and give a fixed rate in writing." },
    { q: "When do I pay?", a: "Work starts with 0 advance. You pay after each stage — foundation, structure, roof slab, finishing — is complete." },
  ],
  hi: [
    { q: "Shuruaat kaise karein?", a: "Call karein ya free consultation book karein. Hum plot dekhte hain, free 2D + 3D design banate hain aur rate likhit me dete hain." },
    { q: "Payment kab dena hai?", a: "Kaam 0 advance ke saath start. Har stage — neev, dhaancha, chhat, finishing — pura hone ke baad payment." },
  ],
};

/* ---------------------------------------------------------------- services */

export const serviceParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug }));

export function serviceMetadata(lang: Lang, slug: string): Metadata {
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMetadata({ lang, path: `/services/${s.slug}`, absoluteTitle: true, title: s.title[lang], description: s.intro[lang] });
}

export function ServiceLanding({ lang, slug }: { lang: Lang; slug: string }) {
  const s = serviceBySlug(slug);
  if (!s) notFound();
  return (
    <Landing
      lang={lang}
      path={`/services/${s.slug}`}
      crumb={s.h1[lang]}
      h1={s.h1[lang]}
      intro={s.intro[lang]}
      points={s.points[lang]}
      faqs={[...s.faqs[lang], ...COMMON_FAQ[lang]]}
    />
  );
}

/* ------------------------------------------------------------------- areas */

export const areaParams = () => AREA_PAGES.map((a) => ({ slug: a.slug }));

const areaText = (lang: Lang, name: string) =>
  lang === "hi"
    ? {
        title: `${name}, Bhopal me Ghar Construction ₹575/sq.ft se | 100% Vastu | Sukhmani`,
        h1: `${name}, Bhopal me ghar banwayein`,
        intro: `${name} me makan, dukaan + makaan, renovation ya interior — Sukhmani Construction 0 advance ke saath kaam start karta hai, free 2D + 3D design deta hai aur har stage ke baad hi payment leta hai.`,
      }
    : {
        title: `House Construction in ${name}, Bhopal | From ₹575/sq.ft | 100% Vastu`,
        h1: `House construction in ${name}, Bhopal`,
        intro: `New house, shop + house, renovation or interiors in ${name} — Sukhmani Construction starts work with 0 advance, gives a free 2D + 3D design and takes payment only after each stage.`,
      };

export function areaMetadata(lang: Lang, slug: string): Metadata {
  const a = areaBySlug(slug);
  if (!a) return {};
  const t = areaText(lang, a.name);
  return pageMetadata({ lang, path: `/areas/${a.slug}`, absoluteTitle: true, title: t.title, description: `${t.intro} ${a.note[lang]}` });
}

export function AreaLanding({ lang, slug }: { lang: Lang; slug: string }) {
  const a = areaBySlug(slug);
  if (!a) notFound();
  const t = areaText(lang, a.name);
  const hi = lang === "hi";
  return (
    <Landing
      lang={lang}
      path={`/areas/${a.slug}`}
      crumb={t.h1}
      h1={t.h1}
      intro={`${t.intro} ${a.note[lang]}`}
      points={
        hi
          ? [`${a.name} ke plot ke liye free consultation`, "₹575 se ₹2,200 per sq.ft tak package", "100% Vastu ke according", "Branded material, agreement me likha"]
          : [`Free consultation for your ${a.name} plot`, "Packages from ₹575 to ₹2,200 per sq.ft", "100% Vastu-compliant", "Branded material, written in the agreement"]
      }
      faqs={[
        hi
          ? { q: `Kya aap ${a.name} me ghar banate ho?`, a: `Haan. ${a.note.hi} Call karein: ${BIZ.phoneDisplay}.` }
          : { q: `Do you build houses in ${a.name}?`, a: `Yes. ${a.note.en} Call us: ${BIZ.phoneDisplay}.` },
        ...COMMON_FAQ[lang],
      ]}
    />
  );
}

/* -------------------------------------------------------------------- cost */

export const costParams = () => COST_PAGES.map((c) => ({ slug: c.slug }));

function costRows(w: number, d: number) {
  const plot = w * d;
  return [1, 2, 3].map((floors) => {
    const area = builtUpArea(plot, floors);
    return { floors, area: Math.round(area), basic: area * 1050, std: area * 1500, pre: area * 1800, lux: area * 2200 };
  });
}

const costText = (lang: Lang, w: number, d: number) => {
  const plot = w * d;
  const g1 = costRows(w, d)[1];
  return lang === "hi"
    ? {
        title: `${w}×${d} Ghar Banane ka Kharcha Bhopal (${plot} sq.ft plot) | ₹1,050/sq.ft se`,
        h1: `${w}×${d} plot par ghar banane ka kharcha — Bhopal`,
        intro: `${w}×${d} (${inr(plot)} sq.ft) plot par G+1 ghar (lagbhag ${inr(g1.area)} sq.ft built-up) ka kharcha ₹${lakh(g1.basic)} lakh (₹1,050 package) se ₹${lakh(g1.lux)} lakh (₹2,200 package) tak aata hai. Sirf structure (₹575/sq.ft) ka alag rate hai.`,
      }
    : {
        title: `${w}×${d} House Construction Cost in Bhopal (${plot} sq.ft plot) | From ₹1,050/sq.ft`,
        h1: `${w}×${d} house construction cost in Bhopal`,
        intro: `A G+1 house on a ${w}×${d} (${inr(plot)} sq.ft) plot is about ${inr(g1.area)} sq.ft built-up and costs about ₹${lakh(g1.basic)} lakh (₹1,050 package) to ₹${lakh(g1.lux)} lakh (₹2,200 package). Structure only is charged separately at ₹575/sq.ft.`,
      };
};

export function costMetadata(lang: Lang, slug: string): Metadata {
  const c = costBySlug(slug);
  if (!c) return {};
  const t = costText(lang, c.w, c.d);
  return pageMetadata({ lang, path: `/cost/${c.slug}`, absoluteTitle: true, title: t.title, description: t.intro });
}

export function CostLanding({ lang, slug }: { lang: Lang; slug: string }) {
  const c = costBySlug(slug);
  if (!c) notFound();
  const t = costText(lang, c.w, c.d);
  const hi = lang === "hi";
  const rows = costRows(c.w, c.d);
  const fl = (n: number) => (n === 1 ? "G" : `G+${n - 1}`);
  return (
    <SiteShell lang={lang} path={`/cost/${c.slug}`}>
      <JsonLd data={[faqJsonLd(COMMON_FAQ[lang]), breadcrumbJsonLd(lang, [{ name: "Home", path: "/" }, { name: t.h1, path: `/cost/${c.slug}` }])]} />
      <LandingHero
        lang={lang}
        h1={t.h1}
        intro={t.intro}
        points={hi ? ["Sirf structure ₹575/sq.ft se", "0 advance ke saath kaam start", "Free 2D + 3D design", "Rate likhit me fixed"] : ["Structure only from ₹575/sq.ft", "Work starts with 0 advance", "Free 2D + 3D design", "Fixed rate in writing"]}
      />
      <section className="section">
        <div className="wrap max-w-3xl">
          <h2 className="t-h2 text-center text-brand">{hi ? `${c.w}×${c.d} — manzil ke hisaab se kharcha` : `${c.w}×${c.d} — cost by number of floors`}</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border-2 border-brand">
            <table className="w-full text-left text-[0.8125rem] sm:text-[0.9375rem]">
              <thead className="bg-brand text-white">
                <tr>
                  <th className="p-2">{hi ? "Manzil" : "Floors"}</th>
                  <th className="p-2">Built-up</th>
                  <th className="p-2">₹1,050</th>
                  <th className="p-2">₹1,500</th>
                  <th className="p-2">₹1,800</th>
                  <th className="p-2">₹2,200</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.floors} className="border-t border-line even:bg-brand-50">
                    <td className="p-2 font-bold text-brand">{fl(r.floors)}</td>
                    <td className="p-2">{inr(r.area)}</td>
                    <td className="p-2 font-semibold">₹{lakh(r.basic)}L</td>
                    <td className="p-2 font-semibold">₹{lakh(r.std)}L</td>
                    <td className="p-2 font-semibold">₹{lakh(r.pre)}L</td>
                    <td className="p-2 font-semibold">₹{lakh(r.lux)}L</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="t-small muted mt-3 text-center font-normal">
            {hi
              ? "Andaaza: ground floor ≈ plot ka 90%, har upar ki manzil ≈ 85%. Sahi rate free consultation ke baad likhit me."
              : "Estimate: ground floor ≈ 90% of plot, each upper floor ≈ 85%. Exact rate in writing after a free consultation."}
          </p>
          <p className="mt-4 text-center">
            <Link href={localePath(lang, "/cost-calculator")} className="font-semibold text-accent underline">
              {hi ? "Apne plot ka kharcha calculator se nikaalein →" : "Work out your own plot in the calculator →"}
            </Link>
          </p>
        </div>
      </section>
      <TrustStrip lang={lang} />
      <PayStages lang={lang} />
      <FaqList lang={lang} items={COMMON_FAQ[lang]} />
      <Booking lang={lang} />
      <SeoLinks lang={lang} />
      <Contact lang={lang} />
    </SiteShell>
  );
}
