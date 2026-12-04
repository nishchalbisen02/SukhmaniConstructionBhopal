import Image from "next/image";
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

function Header({ lang, path }: { lang: Lang; path: string }) {
  const t = getDict(lang);
  const other: Lang = lang === "en" ? "hi" : "en";
  const home = localePath(lang, "/");
  const links = [
    { href: localePath(lang, "/designs"), label: t.nav.designs },
    { href: localePath(lang, "/cost-calculator"), label: t.nav.cost },
    { href: `${home}#process`, label: t.nav.process },
    { href: `${home}#faq`, label: t.nav.faq },
    { href: `${home}#contact`, label: t.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 bg-navy-900 text-white shadow-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy-900">
        {t.skip}
      </a>
      <div className="wrap flex h-16 items-center gap-3 md:h-20">
        <Link href={home} className="shrink-0" aria-label={BIZ.fullName}>
          <Image src="/logo.png" alt={BIZ.fullName} width={307} height={120} priority className="h-11 w-auto md:h-14" />
        </Link>
        <nav aria-label="Main" className="ml-4 hidden flex-1 items-center gap-6 text-base font-semibold lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-navy-100 hover:text-white">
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
            className="grid min-h-11 place-items-center rounded-lg border-2 border-white/70 px-3 text-base font-bold hover:bg-white/10"
          >
            {t.switchTo}
          </Link>
          <a href={`tel:${BIZ.phone}`} className="hidden min-h-11 items-center gap-2 rounded-lg bg-white px-3 text-base font-bold text-navy-900 sm:inline-flex">
            <PhoneIcon className="size-5" /> {BIZ.phoneDisplay}
          </a>
          <a href={`tel:${BIZ.phone}`} aria-label={`${t.callNow} ${BIZ.phoneDisplay}`} className="grid size-11 place-items-center rounded-lg bg-white text-navy-900 sm:hidden">
            <PhoneIcon className="size-5" />
          </a>
        </div>
      </div>
      <nav aria-label="Sections" className="border-t border-white/10 lg:hidden">
        <div className="wrap flex gap-1 overflow-x-auto py-1.5 text-base font-semibold [scrollbar-width:none]">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="shrink-0 rounded-md px-2.5 py-1.5 text-navy-100 hover:bg-white/10 hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

function StickyBar({ lang, bookHref }: { lang: Lang; bookHref: string }) {
  const t = getDict(lang);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-100 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(11,31,58,0.12)] backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2 p-2">
        <a href={`tel:${BIZ.phone}`} className="btn btn-navy !min-h-13 flex-col !gap-0.5 !px-1 !py-1.5 !text-base">
          <PhoneIcon className="size-5" />
          {t.call}
        </a>
        <a href={waLink(t.form.waIntro)} target="_blank" rel="noopener" className="btn btn-wa !min-h-13 flex-col !gap-0.5 !px-1 !py-1.5 !text-base">
          <WhatsAppIcon className="size-5" />
          {t.whatsapp}
        </a>
        <a href={bookHref} className="btn btn-outline !min-h-13 flex-col !gap-0.5 !px-1 !py-1.5 !text-base leading-tight">
          <CalendarIcon className="size-5" />
          {lang === "hi" ? "विज़िट बुक" : "Book Visit"}
        </a>
      </div>
    </div>
  );
}

function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <footer className="bg-navy-950 pb-28 pt-12 text-navy-100 md:pb-10">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <Image src="/logo.png" alt={BIZ.fullName} width={307} height={120} className="h-14 w-auto" />
          <p className="mt-4 max-w-sm text-base">{t.footer.about}</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">{t.footer.links}</h2>
          <ul className="mt-3 space-y-2 text-base">
            <li>
              <Link href={localePath(lang, "/designs")} className="hover:text-white hover:underline">
                {t.nav.designs}
              </Link>
            </li>
            <li>
              <Link href={localePath(lang, "/cost-calculator")} className="hover:text-white hover:underline">
                {t.nav.cost}
              </Link>
            </li>
            <li>
              <Link href={localePath(lang, "/privacy")} className="hover:text-white hover:underline">
                {t.footer.privacy}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">{t.footer.reach}</h2>
          <ul className="mt-3 space-y-2 text-base">
            <li>
              <a href={`tel:${BIZ.phone}`} className="hover:text-white hover:underline">
                📞 {BIZ.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${BIZ.phone2}`} className="hover:text-white hover:underline">
                📞 {BIZ.phone2Display}
              </a>
            </li>
            <li>
              <a href={waLink(t.form.waIntro)} target="_blank" rel="noopener" className="hover:text-white hover:underline">
                💬 {t.whatsapp}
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
      <div className="wrap mt-10 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-sm text-navy-200">
        <span>
          © {new Date().getFullYear()} {BIZ.legalName}, Bhopal
        </span>
        <span>{t.footer.made}</span>
      </div>
    </footer>
  );
}

/** Pages without their own booking form pass hasForm={false}; the "Book Visit" button then goes to the home page form. */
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
