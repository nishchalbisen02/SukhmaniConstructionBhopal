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

/** Blue + white logo (house mark like the quotation letterhead). No yellow. */
export function Logo({ light = false }: { light?: boolean }) {
  const main = light ? "#ffffff" : "#024d87";
  const sub = light ? "#d6e6f4" : "#4e6175";
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0 sm:size-10" aria-hidden="true">
        <rect width="40" height="40" rx="9" fill={light ? "#ffffff" : "#024d87"} />
        <path d="M8 19 20 9l12 10" fill="none" stroke={light ? "#024d87" : "#fff"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="13" y="18" width="14" height="13" rx="1" fill="none" stroke={light ? "#024d87" : "#fff"} strokeWidth="2.4" />
        <path d="M17 22h2v2h-2zM21 22h2v2h-2zM17 26h2v2h-2zM21 26h2v5h-2z" fill={light ? "#024d87" : "#fff"} />
      </svg>
      <span className="leading-none">
        <span className="block text-[1.0625rem] font-bold tracking-wide sm:text-[1.125rem]" style={{ color: main }}>
          SUKHMANI
        </span>
        <span className="mt-0.5 block text-[0.625rem] font-medium tracking-[0.04em] max-[350px]:hidden sm:text-[0.6875rem] sm:tracking-[0.1em]" style={{ color: sub }}>
          CONSTRUCTION · BHOPAL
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
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        {t.skip}
      </a>
      <div className="wrap flex h-16 items-center gap-2 !px-3 sm:gap-3 sm:!px-[1.125rem]">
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
        <a href={`tel:${BIZ.phone}`} className={`${cls} bg-brand text-white`}>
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
