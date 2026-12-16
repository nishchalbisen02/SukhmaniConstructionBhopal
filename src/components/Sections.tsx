import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content/dict";
import { DESIGNS, type Design } from "@/content/designs";
import { FAQS, type Faq } from "@/content/faqs";
import { MARKET, PACKAGES } from "@/content/packages";
import { PLANS, type FloorPlan } from "@/content/plans";
import { SKETCHES } from "@/content/sketches";
import { estimate, floorsLabel, inr, lakh } from "@/lib/estimate";
import { BIZ, localePath, waLink, type Lang } from "@/lib/site";
import HouseDrawing from "./HouseDrawing";
import { BookButton } from "./LeadForm";
import {
  ArrowIcon,
  BrickIcon,
  CalendarIcon,
  CheckIcon,
  ChevronIcon,
  DocIcon,
  DownloadIcon,
  EyeIcon,
  HelmetIcon,
  PhoneIcon,
  PinIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "./Icons";

/* ------------------------------------------------------------ building blocks */

export function SectionHead({ title, sub, as = "h2" }: { title: string; sub?: string; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center">
      <H className={as === "h1" ? "t-h1" : "t-h2"}>{title}</H>
      {sub ? <p className="muted mt-2">{sub}</p> : null}
    </div>
  );
}

function Tick({ light = false }: { light?: boolean }) {
  return (
    <span className={`grid size-6 shrink-0 place-items-center rounded-full ${light ? "bg-white text-brand" : "bg-brand-50 text-brand"}`}>
      <CheckIcon className="size-3.5" />
    </span>
  );
}

/* ----------------------------------------------------------------------- hero */

const PLOT_SIZES = ["20×30", "25×40", "30×40", "30×50", "40×60"];

/** Line icons used on the banner, so the site and the hoarding look the same. */
const LINE_ICONS: Record<string, ReactNode> = {
  new_house: <path d="M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6" />,
  commercial: (
    <>
      <path d="M3 21h10M8 21V4M8 4h13M8 4L4 8.5M8 8l3.5-4M17 4v5" />
      <rect x="15" y="9" width="4" height="3" />
    </>
  ),
  renovation: (
    <>
      <rect x="4" y="3" width="13" height="6" rx="1.2" />
      <path d="M17 6h2.5v5h-7.5v3" />
      <rect x="10.5" y="14" width="3" height="7" rx="1" />
    </>
  ),
  interior: (
    <>
      <path d="M5 11V8.5a2 2 0 012-2h10a2 2 0 012 2V11" />
      <rect x="3" y="11" width="18" height="6" rx="2" />
      <path d="M5 17v3M19 17v3" />
    </>
  ),
  farm_house: <path d="M3 10l3.5-6h11L21 10v11H3zM8.5 21v-7h7v7M8.5 14l7 7M15.5 14l-7 7M10 8h4" />,
  structure_design: <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-8h6v8M5 13h14" />,
  building_permission: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 11.5h6M9 16l2 2 4-4" />
    </>
  ),
  neev: <path d="M2 20h20M4 20v-4h16v4M8 16v-6M16 16v-6M5 10h14" />,
  dhaancha: <path d="M4 21V4M12 21V4M20 21V4M2 4h20M2 12.5h20M2 21h20" />,
  chhat: <path d="M2 8h20v3.5H2zM5 11.5V21M19 11.5V21M12 11.5V21M2 21h20" />,
};

function LineIcon({ name, className = "size-7" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {LINE_ICONS[name]}
    </svg>
  );
}

function CompassIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor" />
    </svg>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang).hero;
  const d = getDict(lang);
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="wrap grid items-center gap-6 pb-10 pt-6 md:grid-cols-[1.1fr_1fr] md:gap-10 md:pb-16 md:pt-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-[0.9375rem] font-bold text-white shadow-md shadow-accent/25">
            <CompassIcon className="size-5" /> {t.vastu}
          </p>
          <h1 className="mt-4 text-[2.375rem] font-extrabold leading-[1.05] tracking-tight text-brand sm:text-5xl md:text-[3.75rem]">
            {t.title1}
            <span className="block text-accent">{t.title2}</span>
          </h1>
          <p className="mt-3 text-[1.0625rem] text-ink md:text-lg">{t.sub}</p>

          <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-2xl text-center text-white shadow-lg">
            {t.offers.map((o, i) => (
              <div key={o.v} className={`px-1.5 py-3 ${i === 0 ? "bg-accent" : "bg-brand"} ${i > 0 ? "border-l border-white/20" : ""}`}>
                <p className="text-[1.125rem] font-extrabold leading-tight sm:text-xl">{o.v}</p>
                <p className="mt-0.5 text-[0.8125rem] font-medium leading-tight sm:text-sm">{o.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a href={`tel:${BIZ.phone}`} className="btn btn-red text-[1.0625rem]">
              <PhoneIcon className="size-5" /> {t.cta2} · {BIZ.phoneDisplay}
            </a>
            <a href={waLink(d.form.waIntro)} target="_blank" rel="noopener" className="btn btn-wa text-[1.0625rem]">
              <WhatsAppIcon className="size-5" /> {t.ctaWa}
            </a>
            <a href="#book" className="btn btn-outline sm:col-span-2">
              <CalendarIcon className="size-5" /> {t.cta1}
            </a>
          </div>
          <p className="t-small mt-4 font-semibold tracking-wide text-muted">{t.badge}</p>
        </div>

        <div className="blueprint relative rounded-3xl border border-line p-4 sm:p-6">
          <span className="absolute right-3 top-3 z-10 rounded-xl bg-brand px-3 py-2 text-center text-white shadow-lg">
            <span className="block text-[0.75rem] font-medium leading-none">{t.offers[1].v}</span>
            <span className="block text-[0.9375rem] font-extrabold leading-tight">{t.offers[1].l}</span>
          </span>
          <HouseDrawing label={t.imgAlt} className="mx-auto h-auto w-full max-w-[22rem] md:max-w-[26rem]" />
        </div>
      </div>

      <div className="wrap pb-10 md:pb-14">
        <div className="rounded-3xl border-2 border-brand bg-brand-50 p-5 sm:p-6">
          <p className="t-h3 text-brand">{t.plotQ}</p>
          <p className="t-small muted mt-1 font-normal">{t.plotHint}</p>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {PLOT_SIZES.map((p) => (
              <BookButton key={p} className="chip !min-h-14 text-[1.0625rem] font-semibold" prefill={{ plot: p }}>
                {p}
              </BookButton>
            ))}
            <BookButton className="chip !min-h-14" prefill={{}}>
              {t.plotOther}
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustStrip({ lang }: { lang: Lang }) {
  const items = getDict(lang).trust;
  return (
    <div className="bg-brand">
      <div className="wrap grid grid-cols-2 md:grid-cols-4">
        {items.map((it, i) => (
          <div key={it.l} className={`px-3 py-4 text-center ${i % 2 ? "border-l border-white/15" : ""} ${i > 1 ? "border-t border-white/15 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
            <p className="text-2xl font-extrabold text-white md:text-3xl">{it.v}</p>
            <p className="t-small font-medium text-brand-100">{it.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- team / owner trust */

export function TeamTrust({ lang }: { lang: Lang }) {
  const t = getDict(lang).team;
  const icons = ["structure_design", "new_house", "neev", "dhaancha"];
  return (
    <section className="section bg-white">
      <div className="wrap">
        <div className="overflow-hidden rounded-3xl border-2 border-brand shadow-xl md:grid md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative bg-brand-50">
            <Image src="/team/owner.jpg" alt={t.photoAlt} width={652} height={815} sizes="(min-width: 768px) 420px, 100vw" className="h-[26rem] w-full object-cover object-top md:h-full" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/70 to-transparent p-5 pt-16 text-white">
              <p className="inline-block rounded-full bg-accent px-3 py-1 text-sm font-bold">{t.since}</p>
              <p className="mt-2 text-lg font-bold">{t.role}</p>
            </div>
          </div>
          <div className="bg-white p-5 sm:p-8">
            <p className="text-[1.0625rem] italic text-muted">{t.intro}</p>
            <h2 className="mt-2 text-[1.75rem] font-extrabold leading-tight text-brand sm:text-4xl">{t.title}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.roles.map((r, i) => (
                <li key={r.t} className="flex items-start gap-3 rounded-2xl border border-line p-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border-[3px] border-accent text-brand">
                    <LineIcon name={icons[i]} className="size-6" />
                  </span>
                  <span>
                    <span className="block font-bold text-brand">{r.t}</span>
                    <span className="t-small block text-muted">{r.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-2xl bg-accent px-4 py-3 text-center text-lg font-extrabold text-white">🔥 {t.noAdvance}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-brand p-4 text-white">
                <p className="font-extrabold">💎 {t.freeTitle}</p>
                <p className="t-small mt-1 text-brand-100">{t.freeText}</p>
              </div>
              <div className="rounded-2xl border-2 border-brand p-4">
                <p className="font-extrabold text-brand">🏗️ {t.materialTitle}</p>
                <p className="t-small mt-1 text-muted">{t.materialText}</p>
              </div>
            </div>
            <p className="mt-5 border-l-4 border-accent pl-4 text-[1.0625rem] font-semibold text-ink">{t.closing}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a href="#book" className="btn btn-red">
                <CalendarIcon className="size-5" /> {getDict(lang).hero.cta1}
              </a>
              <a href={`tel:${BIZ.phone}`} className="btn btn-outline">
                <PhoneIcon className="size-5" /> {BIZ.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- pay after each stage */

export function PayStages({ lang }: { lang: Lang }) {
  const t = getDict(lang).stages;
  const icons = ["neev", "dhaancha", "chhat", "renovation"];
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title={t.title} sub={t.sub} />
        <ol className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {t.items.map((name, i) => (
            <li key={name} className="relative rounded-2xl border-2 border-brand bg-white p-4 text-center">
              <span className="absolute -top-3 left-3 grid size-7 place-items-center rounded-full bg-accent text-sm font-bold text-white">{i + 1}</span>
              <LineIcon name={icons[i]} className="mx-auto size-12 text-brand" />
              <p className="mt-2 text-xl font-extrabold text-brand">{name}</p>
              <p className="t-small mt-1 text-muted">✓ {t.done}</p>
              <p className="t-small font-bold text-accent">{t.then}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- banner */

export function BannerShowcase({ lang }: { lang: Lang }) {
  const t = getDict(lang).banner;
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="t-h2 mb-4 text-center text-brand">{t.title}</h2>
        <a href="/banner/sukhmani-banner-full.jpg" target="_blank" rel="noopener" className="block overflow-hidden rounded-2xl border border-line bg-white shadow-xl">
          <Image src="/banner/sukhmani-banner.jpg" alt={t.alt} width={2000} height={1000} sizes="(min-width: 1120px) 1088px, 100vw" className="h-auto w-full" />
        </a>
        <div className="mt-4 grid gap-3 sm:flex sm:justify-center">
          <a href={`tel:${BIZ.phone}`} className="btn btn-red">
            <PhoneIcon className="size-5" /> {BIZ.phoneDisplay}
          </a>
          <a href="/banner/sukhmani-banner-full.jpg" target="_blank" rel="noopener" className="btn btn-outline">
            <EyeIcon className="size-5" /> {t.open}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- services */

export function Services({ lang }: { lang: Lang }) {
  const t = getDict(lang).services;
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead title={t.title} sub={t.sub} />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {t.items.map((it) => (
            <BookButton
              key={it.id}
              prefill={{ need: it.id }}
              className="card group flex flex-col items-start p-4 text-left transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg sm:p-5"
            >
              <span className="grid size-14 place-items-center rounded-full border-[3px] border-accent bg-white text-brand">
                <LineIcon name={it.id} className="size-7" />
              </span>
              <span className="mt-3 block text-[1.0625rem] font-bold uppercase leading-tight tracking-wide text-brand">{it.t}</span>
              <span className="t-small muted mt-1 hidden font-normal sm:block">{it.d}</span>
              <span className="t-small mt-auto inline-flex items-center gap-1 pt-3 font-semibold text-accent">
                {t.cta} <ArrowIcon className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </BookButton>
          ))}
          <a href={`tel:${BIZ.phone}`} className="flex flex-col items-start rounded-2xl bg-accent p-4 text-left text-white shadow-lg sm:p-5">
            <span className="grid size-14 place-items-center rounded-full bg-white text-accent">
              <PhoneIcon className="size-7" />
            </span>
            <span className="mt-3 block text-[1.0625rem] font-bold leading-tight">{t.other.t}</span>
            <span className="t-small mt-1 hidden font-normal text-white/90 sm:block">{t.other.d}</span>
            <span className="mt-auto pt-3 text-lg font-extrabold">{BIZ.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- packages */

export function PackageCards({ lang }: { lang: Lang }) {
  const t = getDict(lang).pkg;
  return (
    <div className="mx-auto grid max-w-6xl items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
      {PACKAGES.map((p) => {
        const dark = Boolean(p.popular);
        const file = p.pdf?.split("/").pop();
        return (
          <article
            key={p.id}
            className={`relative flex flex-col rounded-3xl p-6 sm:p-7 ${dark ? "bg-gradient-to-br from-brand to-brand-deep text-white shadow-2xl" : "card shadow-md"}`}
          >
            {dark ? <span className="t-small absolute -top-3 right-6 rounded-full bg-white px-3 py-1 text-brand shadow">★ {t.popular}</span> : null}
            <h3 className={`t-h3 ${dark ? "text-white" : ""}`}>{p.name[lang]}</h3>
            <p className={`t-small font-normal ${dark ? "text-brand-100" : "muted"}`}>{p.tagline[lang]}</p>
            <p className={`mt-4 ${dark ? "text-white" : "text-brand"}`}>
              <span className="t-price">₹{inr(p.rate)}</span> <span className="font-medium">{t.per}</span>
            </p>
            {p.taxesIncluded ? <p className={`t-small ${dark ? "text-brand-100" : "text-ok"}`}>✓ {t.taxes}</p> : null}
            <ul className="mt-5 space-y-2.5">
              {p.highlights[lang].map((h) => (
                <li key={h} className="flex gap-3">
                  <Tick light={dark} /> <span>{h}</span>
                </li>
              ))}
            </ul>
            {p.pdf ? (
            <div className={`mt-6 rounded-2xl p-3 ${dark ? "bg-white/10" : "bg-brand-50"}`}>
              <p className="t-small mb-2 flex items-center gap-2">
                <DocIcon className="size-5" /> {t.pdfLabel}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a href={p.pdf} target="_blank" rel="noopener" className={`btn !min-h-11 !gap-1.5 !px-2 !py-2 whitespace-nowrap ${dark ? "btn-light" : "btn-outline"}`}>
                  <EyeIcon className="size-4 shrink-0" /> {t.viewPdf}
                </a>
                <a href={p.pdf} download={file} className={`btn !min-h-11 !gap-1.5 !px-2 !py-2 whitespace-nowrap ${dark ? "btn-ghost" : "btn-outline"}`}>
                  <DownloadIcon className="size-4 shrink-0" /> {t.downloadPdf}
                </a>
              </div>
            </div>
            ) : null}
            <div className="mt-auto pt-5">
              <BookButton className={`btn w-full ${dark ? "btn-light" : "btn-primary"}`} prefill={{ pkg: p.id }}>
                <CalendarIcon className="size-5" /> {t.choose}
              </BookButton>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function MarketCompare({ lang }: { lang: Lang }) {
  const t = getDict(lang).pkg;
  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <h3 className="t-h3 mb-3 text-center">{t.compareTitle}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {PACKAGES.filter((p) => MARKET[p.id]).map((p) => {
          const m = MARKET[p.id]!;
          const save = (m.low - p.rate) * 2000;
          return (
            <div key={p.id} className="card flex items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">{p.name[lang]}</p>
                <p className="t-small muted font-normal">
                  {t.market}: <s>₹{inr(m.low)}–{inr(m.high)}</s> <span className="block">{t.gstExtra}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-brand">₹{inr(p.rate)}</p>
                <p className="t-small text-ok">{t.save.replace("{amt}", inr(save))}</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="t-small muted mt-3 text-center font-normal">{t.compareNote}</p>
    </div>
  );
}

/* ------------------------------------------------------------------------ why */

export function Why({ lang }: { lang: Lang }) {
  const t = getDict(lang).why;
  const icons = [ShieldIcon, DocIcon, BrickIcon, HelmetIcon];
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title={t.title} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <div key={it.t} className="card flex gap-4 p-5 lg:flex-col">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="t-h3">{it.t}</h3>
                  <p className="muted mt-1">{it.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- designs */

function DesignCard({ d, lang, priority = false }: { d: Design; lang: Lang; priority?: boolean }) {
  const t = getDict(lang).designs;
  const e = estimate(d.width * d.depth, d.floors, "standard");
  const label = `${d.title[lang]} (${d.width}×${d.depth}, ${floorsLabel(d.floors)})`;
  return (
    <article className="card flex flex-col overflow-hidden">
      <Image
        src={d.image}
        alt={`${d.title[lang]} — 3D elevation, ${d.width}×${d.depth} ${t.plot}, ${floorsLabel(d.floors)}`}
        width={1600}
        height={1200}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        priority={priority}
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="t-small mb-1 inline-flex w-fit rounded-md bg-brand-50 px-2 py-0.5 text-brand">
          {d.width}×{d.depth} · {floorsLabel(d.floors)}
        </p>
        <h3 className="t-h3">{d.title[lang]}</h3>
        <p className="mt-1 font-semibold text-brand">
          {t.approx} ₹{lakh(e.low).replace(/\.\d$/, "")}–{lakh(e.high).replace(/\.\d$/, "")} lakh
        </p>
        <div className="mt-auto pt-4">
          <BookButton className="btn btn-outline w-full" prefill={{ design: d.slug, designLabel: label }}>
            {t.like} <ArrowIcon className="size-5" />
          </BookButton>
        </div>
      </div>
    </article>
  );
}

export function DesignGrid({ lang, limit }: { lang: Lang; limit?: number }) {
  const t = getDict(lang).designs;
  const list = limit ? DESIGNS.slice(0, limit) : DESIGNS;
  return (
    <div>
      {limit ? (
        <>
          {/* phones: swipe sideways; bigger screens: 3 across */}
          <div className="-mx-[1.125rem] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[1.125rem] pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {list.map((d) => (
              <div key={d.slug} className="w-[82%] shrink-0 snap-center sm:w-auto">
                <DesignCard d={d} lang={lang} />
              </div>
            ))}
          </div>
          <p className="t-small muted mt-1 text-center font-normal sm:hidden">{t.swipe}</p>
        </>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d, i) => (
            <DesignCard key={d.slug} d={d} lang={lang} priority={i < 2} />
          ))}
        </div>
      )}
      <p className="t-small muted mt-5 text-center font-normal">{t.note}</p>
      {limit ? (
        <div className="mt-6 text-center">
          <Link href={localePath(lang, "/designs")} className="btn btn-outline">
            {t.seeAll} <ArrowIcon className="size-5" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function Sketches({ lang }: { lang: Lang }) {
  if (!SKETCHES.length) return null;
  const t = getDict(lang).designs;
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead title={t.sketchesTitle} sub={t.sketchesSub} />
        <div className="grid gap-5 sm:grid-cols-2">
          {SKETCHES.map((s) => (
            <figure key={s.image} className="card overflow-hidden">
              <Image src={s.image} alt={s.alt[lang]} width={1600} height={1200} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="px-5 py-3 font-medium">{s.caption[lang]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- floor plan */

export function FloorPlanSvg({ plan, lang }: { plan: FloorPlan; lang: Lang }) {
  const t = getDict(lang).designs;
  const S = 12;
  const pad = 16;
  const W = plan.width * S + pad * 2;
  const H = plan.depth * S + pad * 2 + 34;
  return (
    <figure className="card p-4">
      <figcaption className="t-h3 mb-3">{plan.title[lang]}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-md" role="img" aria-label={plan.title[lang]}>
        <rect x={pad} y={pad} width={plan.width * S} height={plan.depth * S} fill="#fff" stroke="#024d87" strokeWidth={4} />
        {plan.rooms.map((r) => {
          const x = pad + r.x * S;
          const y = pad + r.y * S;
          const w = r.w * S;
          const h = r.h * S;
          const fill = /Parking/.test(r.en) ? "#d6e6f4" : /Stairs|Passage/.test(r.en) ? "#eef5fb" : "#ffffff";
          const small = w < 80 || h < 70;
          return (
            <g key={`${r.x}-${r.y}`}>
              <rect x={x} y={y} width={w} height={h} fill={fill} stroke="#024d87" strokeWidth={2} />
              <text x={x + w / 2} y={y + h / 2 - (small ? 4 : 8)} textAnchor="middle" fontSize={small ? 11 : 15} fontWeight={600} fill="#13263a">
                {r[lang]}
              </text>
              <text x={x + w / 2} y={y + h / 2 + (small ? 10 : 12)} textAnchor="middle" fontSize={small ? 10 : 13} fill="#4e6175">
                {r.w}′×{r.h}′
              </text>
            </g>
          );
        })}
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={14} fontWeight={600} letterSpacing={lang === "en" ? 4 : 0} fill="#4e6175">
          ▲ {t.road} ▲
        </text>
      </svg>
      <p className="t-small muted mt-2 text-center font-normal">{t.planNote}</p>
    </figure>
  );
}

export function FloorPlans({ lang }: { lang: Lang }) {
  const t = getDict(lang).designs;
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead title={t.plansTitle} sub={t.plansSub} />
        <div className="grid gap-5 md:grid-cols-2">
          {PLANS.map((p) => (
            <FloorPlanSvg key={p.id} plan={p} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- process */

export function Process({ lang }: { lang: Lang }) {
  const t = getDict(lang).process;
  return (
    <section id="process" className="section section-tint">
      <div className="wrap">
        <SectionHead title={t.title} />
        <ol className="relative grid gap-4 lg:grid-cols-4">
          <span aria-hidden="true" className="absolute left-[1.6rem] top-6 bottom-6 w-0.5 bg-brand-100 lg:left-6 lg:right-6 lg:top-[1.6rem] lg:bottom-auto lg:h-0.5 lg:w-auto" />
          {t.steps.map((s, i) => (
            <li key={s.t} className="relative flex gap-4 lg:flex-col">
              <span className="z-10 grid size-[3.25rem] shrink-0 place-items-center rounded-full border-4 border-brand-50 bg-brand text-xl font-bold text-white shadow">{i + 1}</span>
              <div className="card flex-1 p-4">
                <h3 className="t-h3">{s.t}</h3>
                <p className="muted mt-1">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- work */

export function Work({ lang }: { lang: Lang }) {
  const t = getDict(lang).work;
  const videos = [
    { src: "/assets/videos/site-progress-1.mp4", poster: "/assets/images/site-progress-1-poster.jpg" },
    { src: "/assets/videos/site-progress-2.mp4", poster: "/assets/images/site-progress-2-poster.jpg" },
  ];
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead title={t.title} />
        <div className="grid gap-5 sm:grid-cols-3">
          <figure className="card overflow-hidden">
            <Image src="/assets/images/house-completed.jpg" alt={t.completed} width={788} height={1400} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="px-4 py-3 font-medium">{t.completed}</figcaption>
          </figure>
          {videos.map((v) => (
            <figure key={v.src} className="card overflow-hidden">
              <video className="aspect-[3/4] w-full bg-brand-deep object-cover" controls playsInline preload="none" poster={v.poster}>
                <source src={v.src} type="video/mp4" />
              </video>
              <figcaption className="px-4 py-3 font-medium">{t.video}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ faq */

export function FaqList({ lang, items = FAQS[lang] }: { lang: Lang; items?: Faq[] }) {
  return (
    <section id="faq" className="section">
      <div className="wrap max-w-3xl">
        <SectionHead title={getDict(lang).faqTitle} />
        <div className="space-y-2">
          {items.map((f) => (
            <details key={f.q} className="group card">
              <summary className="flex min-h-14 items-center gap-3 px-5 py-3 font-semibold">
                <span className="flex-1">{f.q}</span>
                <ChevronIcon className="size-5 shrink-0 text-brand transition-transform group-open:rotate-180" />
              </summary>
              <p className="muted border-t border-line px-5 py-4">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- cost table */

export function CostTable({ lang }: { lang: Lang }) {
  const t = getDict(lang).calc;
  const plots: [string, number][] = [
    ["20×30", 600],
    ["25×40", 1000],
    ["30×40", 1200],
    ["30×50", 1500],
    ["40×60", 2400],
  ];
  return (
    <section className="section section-tint">
      <div className="wrap max-w-3xl">
        <SectionHead title={t.tableTitle} sub="G+1" />
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[22rem] text-left">
            <thead className="bg-brand text-white">
              <tr>
                <th scope="col" className="p-3 font-semibold">
                  {t.tablePlot}
                </th>
                {PACKAGES.map((p) => (
                  <th key={p.id} scope="col" className="p-3 font-semibold">
                    {p.name[lang]} ₹{inr(p.rate)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {plots.map(([label, area]) => (
                <tr key={label}>
                  <th scope="row" className="p-3 font-semibold">
                    {label} <span className="t-small muted block font-normal">{inr(area)} sq.ft</span>
                  </th>
                  {PACKAGES.map((p) => {
                    const e = estimate(area, 2, p.id);
                    return (
                      <td key={p.id} className="p-3">
                        ₹{lakh(e.low)}–{lakh(e.high)} {t.lakh}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- contact */

export function Contact({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  return (
    <section id="contact" className="section">
      <div className="wrap max-w-4xl">
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-deep p-6 text-center text-white shadow-xl sm:p-10">
          <Image src="/designs/villa-g2-30x50.jpg" alt="" fill sizes="(min-width: 1024px) 56rem, 100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-brand-deep/85" />
          <h2 className="t-h2 text-white">{d.final.title}</h2>
          <p className="mt-2 text-brand-100">{d.final.sub}</p>
          <div className="mx-auto mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">
            <a href="#book" className="btn btn-light">
              <CalendarIcon className="size-5" /> {d.bookShort}
            </a>
            <a href={`tel:${BIZ.phone}`} className="btn btn-ghost">
              <PhoneIcon className="size-5" /> {d.callNow}
            </a>
            <a href={waLink(d.form.waIntro)} target="_blank" rel="noopener" className="btn btn-wa">
              <WhatsAppIcon className="size-5" /> {d.whatsapp}
            </a>
          </div>
        </div>
        <div className="card mt-6 grid gap-6 p-6 sm:grid-cols-2">
          <div>
            <h3 className="t-h3">{d.contact.office}</h3>
            <p className="muted mt-1">
              {BIZ.street}, {BIZ.city} – {BIZ.postalCode}
            </p>
            <a href={BIZ.mapsUrl} target="_blank" rel="noopener" className="btn btn-outline mt-3">
              <PinIcon className="size-5" /> {d.contact.map}
            </a>
          </div>
          <div>
            <h3 className="t-h3">{d.contact.calls}</h3>
            <p className="mt-1 text-lg font-semibold">
              <a href={`tel:${BIZ.phone}`} className="text-brand underline underline-offset-4">
                {BIZ.phoneDisplay}
              </a>
            </p>
            <p className="text-lg font-semibold">
              <a href={`tel:${BIZ.phone2}`} className="text-brand underline underline-offset-4">
                {BIZ.phone2Display}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
