import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content/dict";
import { DESIGNS, type Design } from "@/content/designs";
import { FAQS } from "@/content/faqs";
import { PLANS, type FloorPlan } from "@/content/plans";
import { STAGES } from "@/content/stages";
import { estimate, floorsLabel, inr, lakh } from "@/lib/estimate";
import { BIZ, BRANDS, localePath, waLink, type Lang } from "@/lib/site";
import { BookButton } from "./LeadForm";
import { ArrowIcon, BrickIcon, CalendarIcon, CheckIcon, ChevronIcon, DocIcon, HelmetIcon, PhoneIcon, PinIcon, ShieldIcon, WhatsAppIcon } from "./Icons";

/* ------------------------------------------------------------------ hero */

export function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang).hero;
  return (
    <section className="bg-navy-900 text-white">
      <div className="wrap grid items-center gap-8 py-8 md:grid-cols-[1.15fr_1fr] md:py-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-base font-semibold text-navy-100">
            <PinIcon className="size-4" /> {t.badge}
          </p>
          <h1 className="mt-4 text-[2rem] leading-tight text-white sm:text-5xl">{t.title}</h1>
          <p className="mt-4 text-xl text-navy-100">{t.sub}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-lg font-semibold">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-navy-900">
                  <CheckIcon className="size-4" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7 grid gap-3 sm:flex">
            <a href="#book" className="btn btn-white text-xl">
              <CalendarIcon /> {t.cta1}
            </a>
            <a href={`tel:${BIZ.phone}`} className="btn btn-ghost-white text-xl">
              <PhoneIcon /> {t.cta2}
            </a>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl border-4 border-white/15 shadow-2xl">
          <Image
            src="/assets/images/house-completed.jpg"
            alt={t.imgAlt}
            width={788}
            height={1400}
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="aspect-[4/3] w-full object-cover object-[center_35%] md:aspect-[4/5]"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- why */

export function Why({ lang }: { lang: Lang }) {
  const t = getDict(lang).why;
  const icons = [ShieldIcon, DocIcon, BrickIcon, HelmetIcon];
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="h2 text-center">{t.title}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <div key={it.t} className="card p-6">
                <span className="grid size-14 place-items-center rounded-xl bg-navy-900 text-white">
                  <Icon />
                </span>
                <h3 className="mt-4 text-xl">{it.t}</h3>
                <p className="mt-2 text-muted">{it.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- designs */

function DesignCard({ d, lang, priority = false }: { d: Design; lang: Lang; priority?: boolean }) {
  const t = getDict(lang).designs;
  const e = estimate(d.width * d.depth, d.floors);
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
        <h3 className="text-xl">{d.title[lang]}</h3>
        <dl className="mt-2 grid grid-cols-3 gap-2 text-base">
          <div className="rounded-lg bg-navy-50 p-2 text-center">
            <dt className="text-sm text-muted">{t.plot}</dt>
            <dd className="font-bold">
              {d.width}×{d.depth}
            </dd>
          </div>
          <div className="rounded-lg bg-navy-50 p-2 text-center">
            <dt className="text-sm text-muted">{t.floors}</dt>
            <dd className="font-bold">{floorsLabel(d.floors)}</dd>
          </div>
          <div className="rounded-lg bg-navy-50 p-2 text-center">
            <dt className="text-sm text-muted">{t.approx}</dt>
            <dd className="font-bold">₹{lakh(e.low).replace(/\.\d$/, "")}–{lakh(e.high).replace(/\.\d$/, "")}L</dd>
          </div>
        </dl>
        <ul className="mt-3 space-y-1 text-base text-muted">
          {d.features[lang].map((f) => (
            <li key={f} className="flex gap-2">
              <CheckIcon className="mt-1 size-4 shrink-0 text-navy-600" /> {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-4">
          <BookButton className="btn btn-navy w-full" prefill={{ design: d.slug, designLabel: label }}>
            {t.like} <ArrowIcon className="size-5" />
          </BookButton>
        </div>
      </div>
    </article>
  );
}

export function DesignGrid({ lang, limit, headingLevel = "h2" }: { lang: Lang; limit?: number; headingLevel?: "h2" | "none" }) {
  const t = getDict(lang).designs;
  const list = limit ? DESIGNS.slice(0, limit) : DESIGNS;
  return (
    <div>
      {headingLevel === "h2" ? (
        <div className="text-center">
          <h2 className="h2">{t.title}</h2>
          <p className="lead mx-auto mt-2 max-w-2xl">{t.sub}</p>
        </div>
      ) : null}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((d, i) => (
          <DesignCard key={d.slug} d={d} lang={lang} priority={headingLevel === "none" && i < 2} />
        ))}
      </div>
      <p className="mt-5 text-center text-base text-muted">{t.note}</p>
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

/* ------------------------------------------------------------ floor plan */

export function FloorPlanSvg({ plan, lang }: { plan: FloorPlan; lang: Lang }) {
  const t = getDict(lang).designs;
  const S = 12; // px per foot
  const pad = 16;
  const W = plan.width * S + pad * 2;
  const H = plan.depth * S + pad * 2 + 34;
  return (
    <figure className="card p-4">
      <figcaption className="mb-3 text-xl font-bold text-navy-900">{plan.title[lang]}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-md" role="img" aria-label={plan.title[lang]}>
        <rect x={pad} y={pad} width={plan.width * S} height={plan.depth * S} fill="#fff" stroke="#0b1f3a" strokeWidth={4} />
        {plan.rooms.map((r) => {
          const x = pad + r.x * S;
          const y = pad + r.y * S;
          const w = r.w * S;
          const h = r.h * S;
          const fill = /Parking/.test(r.en) ? "#dfe8f5" : /Stairs|Passage/.test(r.en) ? "#f1f5fb" : "#ffffff";
          const small = w < 80 || h < 70;
          return (
            <g key={`${r.x}-${r.y}`}>
              <rect x={x} y={y} width={w} height={h} fill={fill} stroke="#0b1f3a" strokeWidth={2} />
              <text x={x + w / 2} y={y + h / 2 - (small ? 4 : 8)} textAnchor="middle" fontSize={small ? 11 : 15} fontWeight={700} fill="#0b1f3a">
                {r[lang]}
              </text>
              <text x={x + w / 2} y={y + h / 2 + (small ? 10 : 12)} textAnchor="middle" fontSize={small ? 10 : 13} fill="#3e5068">
                {r.w}′×{r.h}′
              </text>
            </g>
          );
        })}
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={14} fontWeight={700} letterSpacing={lang === "en" ? 4 : 0} fill="#3e5068">
          ▲ {t.road} ▲
        </text>
      </svg>
      <p className="mt-2 text-center text-sm text-muted">{t.planNote}</p>
    </figure>
  );
}

export function FloorPlans({ lang }: { lang: Lang }) {
  const t = getDict(lang).designs;
  return (
    <div>
      <h2 className="h2 text-center">{t.plansTitle}</h2>
      <p className="lead mx-auto mt-2 max-w-2xl text-center">{t.plansSub}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {PLANS.map((p) => (
          <FloorPlanSvg key={p.id} plan={p} lang={lang} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ rate */

export function Rate({ lang }: { lang: Lang }) {
  const t = getDict(lang).rate;
  return (
    <section className="section bg-navy-900 text-white">
      <div className="wrap grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="h2 text-white">{t.title}</h2>
          <p className="mt-4 text-6xl font-extrabold sm:text-7xl">
            {t.big}
            <span className="ml-2 text-2xl font-bold text-navy-100">{t.unit}</span>
          </p>
          <p className="mt-2 text-xl text-navy-100">{t.sub}</p>
          <ul className="mt-6 space-y-3">
            {t.items.map((it) => (
              <li key={it} className="flex items-start gap-3 text-lg">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-white text-navy-900">
                  <CheckIcon className="size-4" />
                </span>
                {it}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/15">
          <h3 className="text-xl text-white">{t.brands}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <li key={b} className="rounded-lg bg-white px-3 py-2 text-base font-bold text-navy-900">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- process */

export function Process({ lang }: { lang: Lang }) {
  const t = getDict(lang).process;
  return (
    <section id="process" className="section bg-navy-50">
      <div className="wrap">
        <h2 className="h2 text-center">{t.title}</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((s, i) => (
            <li key={s.t} className="card p-6">
              <span className="grid size-12 place-items-center rounded-full bg-navy-900 text-2xl font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-3 text-xl">{s.t}</h3>
              <p className="mt-1 text-muted">{s.d}</p>
            </li>
          ))}
        </ol>

        <h2 className="h2 mt-14 text-center">{t.stagesTitle}</h2>
        <p className="lead mt-2 text-center">{t.stagesSub}</p>
        <div className="mx-auto mt-6 max-w-3xl space-y-2">
          {STAGES.map((s, i) => {
            const st = s[lang];
            return (
              <details key={st.t} className="group card overflow-hidden">
                <summary className="flex min-h-16 items-center gap-4 px-4 py-3 text-lg font-bold text-navy-900 hover:bg-navy-50">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy-100 text-base">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{st.t}</span>
                  <ChevronIcon className="size-6 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <dl className="grid gap-x-6 border-t border-navy-100 px-4 py-3 sm:grid-cols-[10rem_1fr]">
                  {st.specs.map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="pt-2 font-bold text-navy-900 sm:pb-2">{k}</dt>
                      <dd className="border-b border-navy-100 pb-2 text-muted sm:pt-2 last:border-0">{v}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ work */

export function Work({ lang }: { lang: Lang }) {
  const t = getDict(lang).work;
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="h2 text-center">{t.title}</h2>
        <p className="lead mt-2 text-center">{t.sub}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <figure className="card overflow-hidden">
            <Image
              src="/assets/images/house-completed.jpg"
              alt={t.completed}
              width={788}
              height={1400}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-[3/4] w-full object-cover"
            />
            <figcaption className="p-3 text-center font-semibold">{t.completed}</figcaption>
          </figure>
          <figure className="card overflow-hidden">
            <video
              className="aspect-[3/4] w-full bg-navy-900 object-cover"
              controls
              playsInline
              preload="none"
              poster="/assets/images/site-progress-1-poster.jpg"
            >
              <source src="/assets/videos/site-progress-1.mp4" type="video/mp4" />
            </video>
            <figcaption className="p-3 text-center font-semibold">{t.video}</figcaption>
          </figure>
          <figure className="card overflow-hidden">
            <video
              className="aspect-[3/4] w-full bg-navy-900 object-cover"
              controls
              playsInline
              preload="none"
              poster="/assets/images/site-progress-2-poster.jpg"
            >
              <source src="/assets/videos/site-progress-2.mp4" type="video/mp4" />
            </video>
            <figcaption className="p-3 text-center font-semibold">{t.video}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- areas */

export function Areas({ lang }: { lang: Lang }) {
  const t = getDict(lang).areas;
  return (
    <section className="section bg-navy-50">
      <div className="wrap text-center">
        <h2 className="h2">{t.title}</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {t.list.map((a) => (
            <li key={a} className="rounded-full border-2 border-navy-200 bg-white px-4 py-2 text-base font-semibold text-navy-900">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- faq */

export function FaqList({ lang, items = FAQS[lang] }: { lang: Lang; items?: (typeof FAQS)["en"] }) {
  const title = getDict(lang).faqTitle;
  return (
    <section id="faq" className="section">
      <div className="wrap max-w-3xl">
        <h2 className="h2 text-center">{title}</h2>
        <div className="mt-8 space-y-2">
          {items.map((f) => (
            <details key={f.q} className="group card">
              <summary className="flex min-h-16 items-center gap-3 px-4 py-3 text-lg font-bold text-navy-900 hover:bg-navy-50">
                <span className="flex-1">{f.q}</span>
                <ChevronIcon className="size-6 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="border-t border-navy-100 px-4 py-4 text-lg text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- cost table */

export function CostTable({ lang }: { lang: Lang }) {
  const t = getDict(lang).calc;
  const plots: [string, number][] = [
    ["20×30", 600],
    ["25×40", 1000],
    ["30×40", 1200],
    ["30×50", 1500],
    ["40×60", 2400],
  ];
  const floors = [1, 2, 3];
  return (
    <div>
      <h2 className="h2 text-center">{t.tableTitle}</h2>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-navy-100">
        <table className="w-full min-w-[34rem] text-left text-base">
          <thead className="bg-navy-900 text-white">
            <tr>
              <th scope="col" className="p-3">
                {t.tablePlot}
              </th>
              {floors.map((f) => (
                <th key={f} scope="col" className="p-3">
                  {floorsLabel(f)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plots.map(([label, area], i) => (
              <tr key={label} className={i % 2 ? "bg-navy-50" : "bg-white"}>
                <th scope="row" className="p-3 font-bold text-navy-900">
                  {label} <span className="font-normal text-muted">({inr(area)} sq.ft)</span>
                </th>
                {floors.map((f) => {
                  const e = estimate(area, f);
                  return (
                    <td key={f} className="p-3">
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
  );
}

/* --------------------------------------------------------------- contact */

export function Contact({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const t = d.contact;
  return (
    <section id="contact" className="section bg-navy-50">
      <div className="wrap">
        <div className="rounded-3xl bg-navy-900 p-6 text-center text-white sm:p-10">
          <h2 className="h2 text-white">{d.final.title}</h2>
          <p className="mt-2 text-xl text-navy-100">{d.final.sub}</p>
          <div className="mx-auto mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">
            <a href={`tel:${BIZ.phone}`} className="btn btn-white">
              <PhoneIcon /> {d.callNow}
            </a>
            <a href={waLink(d.form.waIntro)} target="_blank" rel="noopener" className="btn btn-wa">
              <WhatsAppIcon /> {d.whatsapp}
            </a>
            <a href="#book" className="btn btn-ghost-white">
              <CalendarIcon /> {d.bookVisit}
            </a>
          </div>
        </div>

        <h2 className="h2 mt-12 text-center">{t.title}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="card space-y-5 p-6">
            <div>
              <h3 className="text-lg">{t.office}</h3>
              <p className="mt-1 text-lg">
                {BIZ.street}, {BIZ.city} – {BIZ.postalCode}
              </p>
              <a href={BIZ.mapsUrl} target="_blank" rel="noopener" className="btn btn-outline mt-3 w-full sm:w-auto">
                <PinIcon /> {t.map}
              </a>
            </div>
            <div>
              <h3 className="text-lg">{t.calls}</h3>
              <p className="mt-1 flex flex-wrap gap-x-4 text-2xl font-bold">
                <a href={`tel:${BIZ.phone}`} className="text-navy-700 underline underline-offset-4">
                  {BIZ.phoneDisplay}
                </a>
                <a href={`tel:${BIZ.phone2}`} className="text-navy-700 underline underline-offset-4">
                  {BIZ.phone2Display}
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-lg">{t.wa}</h3>
              <a href={waLink(d.form.waIntro)} target="_blank" rel="noopener" className="btn btn-wa mt-2 w-full sm:w-auto">
                <WhatsAppIcon /> {t.waCta}
              </a>
            </div>
          </div>
          <div className="card min-h-80 overflow-hidden">
            <iframe
              src={BIZ.mapsEmbed}
              title={t.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-80 w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
