import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content/dict";
import { DESIGNS, type Design } from "@/content/designs";
import { FAQS, type Faq } from "@/content/faqs";
import { MARKET, PACKAGES, SPEC } from "@/content/packages";
import { PLANS, type FloorPlan } from "@/content/plans";
import { SKETCHES } from "@/content/sketches";
import { estimate, floorsLabel, inr, lakh } from "@/lib/estimate";
import { BIZ, localePath, waLink, type Lang } from "@/lib/site";
import { BookButton } from "./LeadForm";
import { ArrowIcon, BrickIcon, CalendarIcon, CheckIcon, ChevronIcon, DocIcon, HelmetIcon, PhoneIcon, PinIcon, ShieldIcon, WhatsAppIcon } from "./Icons";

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

export function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang).hero;
  return (
    <section className="bg-brand text-white">
      <div className="wrap grid items-center gap-8 py-10 md:grid-cols-[1.1fr_1fr] md:py-16">
        <div>
          <p className="t-small inline-block rounded-full bg-white/15 px-3 py-1">{t.badge}</p>
          <h1 className="t-h1 mt-4 text-white">{t.title}</h1>
          <p className="mt-4 text-brand-100 md:text-lg">{t.sub}</p>
          <ul className="mt-5 space-y-2">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-3 font-medium">
                <Tick light /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-7 grid gap-3 sm:flex">
            <a href="#book" className="btn btn-light">
              <CalendarIcon className="size-5" /> {t.cta1}
            </a>
            <a href={`tel:${BIZ.phone}`} className="btn btn-ghost">
              <PhoneIcon className="size-5" /> {t.cta2} · {BIZ.phoneDisplay}
            </a>
          </div>
        </div>
        <Image
          src="/assets/images/house-completed.jpg"
          alt={t.imgAlt}
          width={788}
          height={1400}
          priority
          sizes="(min-width: 768px) 45vw, 100vw"
          className="aspect-[4/3] w-full rounded-2xl object-cover object-[center_35%] md:aspect-[4/5]"
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- packages */

export function PackageCards({ lang }: { lang: Lang }) {
  const t = getDict(lang).pkg;
  return (
    <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
      {PACKAGES.map((p) => (
        <article key={p.id} className={`card relative flex flex-col p-6 ${p.popular ? "border-2 border-brand shadow-lg" : ""}`}>
          {p.popular ? <span className="t-small absolute -top-3 left-6 rounded-full bg-brand px-3 py-0.5 text-white">{t.popular}</span> : null}
          <h3 className="t-h3">{p.name[lang]}</h3>
          <p className="muted t-small font-normal">{p.tagline[lang]}</p>
          <p className="mt-4 text-brand">
            <span className="t-price">₹{inr(p.rate)}</span> <span className="font-medium">{t.per}</span>
          </p>
          <p className="t-small text-ok">✓ {t.taxes}</p>
          <ul className="mt-5 space-y-2.5">
            {p.highlights[lang].map((h) => (
              <li key={h} className="flex gap-3">
                <Tick /> <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-2 pt-6">
            <BookButton className={`btn ${p.popular ? "btn-primary" : "btn-outline"}`} prefill={{ pkg: p.id }}>
              {t.choose}
            </BookButton>
            <Link href={`${localePath(lang, "/packages")}#spec`} className="btn text-brand underline underline-offset-4">
              {t.details}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function MarketCompare({ lang }: { lang: Lang }) {
  const t = getDict(lang).pkg;
  const rows = PACKAGES.map((p) => {
    const m = MARKET[p.id];
    return { p, m, save: (m.low - p.rate) * 2000 };
  });
  return (
    <div className="card mx-auto mt-8 max-w-4xl overflow-hidden">
      <h3 className="t-h3 border-b border-line bg-brand-50 px-5 py-3">{t.compareTitle}</h3>
      <div className="divide-y divide-line">
        {rows.map(({ p, m, save }) => (
          <div key={p.id} className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_1fr_1fr] sm:items-center">
            <p className="font-semibold">{p.name[lang]}</p>
            <p className="muted">
              {t.market}: ₹{inr(m.low)}–{inr(m.high)}
              <span className="t-small block font-normal">{t.gstExtra}</span>
            </p>
            <p className="font-semibold text-brand">
              {t.ours}: ₹{inr(p.rate)}
              <span className="t-small block text-ok">
                {t.gstIncl} · {t.save.replace("{amt}", inr(save))}
              </span>
            </p>
          </div>
        ))}
      </div>
      <p className="t-small muted border-t border-line px-5 py-3 font-normal">{t.compareNote}</p>
    </div>
  );
}

export function SpecTable({ lang }: { lang: Lang }) {
  const t = getDict(lang).pkg;
  const [a, b] = PACKAGES;
  return (
    <div id="spec" className="mx-auto max-w-5xl scroll-mt-20">
      {SPEC.map((g) => (
        <div key={g.title.en} className="mb-6 overflow-hidden rounded-2xl border border-line">
          <h3 className="t-h3 bg-brand px-4 py-2.5 text-white">{g.title[lang]}</h3>
          {/* phones: one card per row, two values stacked; wider screens: 3 columns */}
          <div className="hidden grid-cols-[1fr_1.3fr_1.3fr] bg-brand-50 px-4 py-2 font-semibold md:grid">
            <span>{t.item}</span>
            <span>
              {a.name[lang]} · ₹{inr(a.rate)}
            </span>
            <span>
              {b.name[lang]} · ₹{inr(b.rate)}
            </span>
          </div>
          <dl className="divide-y divide-line">
            {g.rows.map((r) => (
              <div key={r.item.en} className="grid gap-1 px-4 py-3 md:grid-cols-[1fr_1.3fr_1.3fr] md:gap-4">
                <dt className="font-semibold">{r.item[lang]}</dt>
                <dd>
                  <span className="t-small muted md:hidden">
                    {a.name[lang]} ₹{inr(a.rate)}:{" "}
                  </span>
                  {r.standard[lang]}
                </dd>
                <dd className="font-medium text-brand">
                  <span className="t-small muted md:hidden">
                    {b.name[lang]} ₹{inr(b.rate)}:{" "}
                  </span>
                  {r.premium[lang]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <p className="t-small muted font-normal">{t.legend}</p>
      <p className="t-small muted mt-1 font-normal">{t.note}</p>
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
        <h3 className="t-h3">{d.title[lang]}</h3>
        <p className="muted t-small mt-1 font-normal">
          {t.plot} {d.width}×{d.depth} · {floorsLabel(d.floors)} · {t.approx} ₹{lakh(e.low).replace(/\.\d$/, "")}–{lakh(e.high).replace(/\.\d$/, "")}L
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
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((d, i) => (
          <DesignCard key={d.slug} d={d} lang={lang} priority={!limit && i < 2} />
        ))}
      </div>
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
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((s, i) => (
            <li key={s.t} className="card flex gap-4 p-5 lg:flex-col">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-lg font-bold text-white">{i + 1}</span>
              <div>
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
        <div className="rounded-3xl bg-brand p-6 text-center text-white sm:p-10">
          <h2 className="t-h2 text-white">{d.final.title}</h2>
          <p className="mt-2 text-brand-100">{d.final.sub}</p>
          <div className="mx-auto mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
            <a href={`tel:${BIZ.phone}`} className="btn btn-light">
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
