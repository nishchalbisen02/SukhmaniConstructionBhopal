import Link from "next/link";
import { getDict } from "@/content/dict";
import { BIZ, localePath, waLink, type Lang } from "@/lib/site";
import { CalendarIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is built from our own constants; "<" is escaped so it can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Sukhmani logo mark (house + S), traced from the owner's letterhead. Blue + white only — no yellow. */
const MARK_VIEWBOX = "0 0 84.9 100.0";
const MARK_PATH =
  "M82.0 46.9 L68.3 46.9 L66.1 47.4 L63.6 48.5 L61.3 50.6 L60.7 51.5 L59.8 54.0 L59.8 58.1 L60.4 60.2 L61.5 62.1 L62.8 63.5 L64.4 64.5 L65.7 65.1 L68.0 65.6 L74.0 65.6 L76.1 65.0 L78.3 63.8 L80.1 61.9 L81.5 59.5 L82.1 57.2Z M42.4 0.0 L41.4 0.3 L39.8 1.8 L39.1 2.0 L28.4 10.1 L26.3 11.5 L8.0 25.2 L6.4 26.1 L0.2 31.0 L0.0 32.6 L0.8 33.6 L2.3 34.1 L2.6 34.4 L2.3 99.2 L3.1 99.8 L71.1 99.8 L73.1 99.4 L74.8 98.6 L77.2 96.9 L79.1 95.1 L81.2 91.7 L82.1 88.2 L82.1 85.5 L81.7 83.2 L79.8 79.2 L77.4 76.5 L75.1 74.8 L71.1 72.6 L62.4 69.0 L58.7 66.4 L56.1 63.1 L54.9 60.6 L54.3 57.8 L54.3 54.9 L54.9 51.8 L56.6 48.0 L59.0 45.3 L62.2 43.1 L64.8 42.0 L68.7 41.4 L82.0 41.4 L82.3 34.3 L82.6 33.9 L83.8 33.6 L84.6 32.7 L84.6 30.7Z";

export function LogoMark({ className = "", color = "#024d87" }: { className?: string; color?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true">
      <path fill={color} fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const main = light ? "#ffffff" : "#024d87";
  const sub = light ? "#d6e6f4" : "#4e6175";
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark className="h-11 w-auto shrink-0 sm:h-12" color={main} />
      <span className="leading-none">
        <span className="block text-[1.375rem] font-extrabold tracking-wide sm:text-[1.5rem]" style={{ color: main }}>
          SUKHMANI
        </span>
        <span className="mt-0.5 block text-[0.625rem] font-medium tracking-[0.12em] max-[350px]:hidden sm:text-[0.6875rem] sm:tracking-[0.18em]" style={{ color: sub }}>
          CONSTRUCTION BHOPAL
        </span>
      </span>
    </span>
  );
}

function navLinks(lang: Lang) {
  const t = getDict(lang).nav;
  const home = localePath(lang, "/");
  return [
    { href: localePath(lang, "/packages"), label: t.packages },
    { href: localePath(lang, "/designs"), label: t.designs },
    { href: localePath(lang, "/cost-calculator"), label: t.cost },
    { href: `${home}#process`, label: t.process },
    { href: `${home}#faq`, label: t.faq },
    { href: `${home}#contact`, label: t.contact },
  ];
}

function Header({ lang, path }: { lang: Lang; path: string }) {
  const t = getDict(lang);
  const other: Lang = lang === "en" ? "hi" : "en";
  const links = navLinks(lang);
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-accent bg-white/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        {t.skip}
      </a>
      <div className="wrap flex h-[4.25rem] items-center gap-2 !px-3 sm:gap-3 sm:!px-[1.125rem]">
        <Link href={localePath(lang, "/")} aria-label={BIZ.fullName} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="ml-6 hidden flex-1 items-center gap-5 text-[0.9375rem] font-medium xl:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap text-ink hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link
            href={localePath(other, path)}
            hrefLang={other === "hi" ? "hi-IN" : "en-IN"}
            lang={other}
            aria-label={t.switchLabel}
            className="grid h-10 place-items-center rounded-lg border-2 border-brand px-2.5 text-[0.9375rem] font-semibold text-brand hover:bg-brand-50"
          >
            {t.switchTo}
          </Link>
          {/* on phones the Call button lives in the bottom bar */}
          <a href={`tel:${BIZ.phone}`} className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-brand px-3 text-[0.9375rem] font-semibold text-white hover:bg-brand-dark sm:inline-flex">
            <PhoneIcon className="size-5" /> {BIZ.phoneDisplay}
          </a>
          {/* simple menu for phones — no JavaScript needed */}
          <details className="group relative xl:hidden">
            <summary className="grid h-10 place-items-center rounded-lg border-2 border-line px-2.5 text-[0.9375rem] font-semibold text-ink">
              {t.menu}
            </summary>
            <nav aria-label="Menu" className="absolute right-0 top-12 w-64 rounded-xl border border-line bg-white p-2 shadow-xl">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-3 font-medium text-ink hover:bg-brand-50">
                  {l.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

function StickyBar({ lang, bookHref }: { lang: Lang; bookHref: string }) {
  const t = getDict(lang);
  const cls = "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-[0.875rem] font-semibold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(2,77,135,0.12)] md:hidden">
      <div className="grid grid-cols-3 gap-2 p-2">
        <a href={`tel:${BIZ.phone}`} className={`${cls} bg-accent text-white`}>
          <PhoneIcon className="size-5" />
          {t.call}
        </a>
        <a href={waLink(t.form.waIntro)} target="_blank" rel="noopener" className={`${cls} bg-wa text-white`}>
          <WhatsAppIcon className="size-5" />
          {t.whatsapp}
        </a>
        <a href={bookHref} className={`${cls} border-2 border-brand text-brand`}>
          <CalendarIcon className="size-5" />
          {t.bookShort}
        </a>
      </div>
    </div>
  );
}

function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <footer className="bg-brand-deep pb-28 pt-12 text-brand-100 md:pb-10">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="t-small mt-4 max-w-sm font-normal">{t.footer.about}</p>
        </div>
        <div>
          <h2 className="t-h3 text-white">{t.footer.links}</h2>
          <ul className="mt-3 space-y-2">
            {navLinks(lang).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={localePath(lang, "/privacy")} className="hover:text-white hover:underline">
                {t.footer.privacy}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="t-h3 text-white">{t.footer.reach}</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={`tel:${BIZ.phone}`} className="hover:text-white hover:underline">
                {BIZ.phoneDisplay}
              </a>
              {" · "}
              <a href={`tel:${BIZ.phone2}`} className="hover:text-white hover:underline">
                {BIZ.phone2Display}
              </a>
            </li>
            <li>
              <a href={waLink(t.form.waIntro)} target="_blank" rel="noopener" className="hover:text-white hover:underline">
                {t.whatsapp}
              </a>
            </li>
            <li className="flex gap-2">
              <PinIcon className="mt-1 size-5 shrink-0" />
              <span>
                {BIZ.street}, {BIZ.city} – {BIZ.postalCode}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-10 border-t border-white/10 pt-6">
        <p className="t-small font-normal">
          {t.areasTitle}: {t.areas.join(" · ")}
        </p>
        <div className="t-small mt-4 flex flex-wrap justify-between gap-2 font-normal text-brand-100/80">
          <span>
            © {new Date().getFullYear()} {BIZ.legalName}, Bhopal
          </span>
          <span>{t.footer.made}</span>
        </div>
      </div>
    </footer>
  );
}

/** Pages without their own booking form pass hasForm={false}; the "Free Consult" button then goes to the home page form. */
export function SiteShell({ lang, path, hasForm = true, children }: { lang: Lang; path: string; hasForm?: boolean; children: React.ReactNode }) {
  const bookHref = hasForm ? "#book" : `${localePath(lang, "/")}#book`;
  return (
    <>
      <Header lang={lang} path={path} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <StickyBar lang={lang} bookHref={bookHref} />
    </>
  );
}
