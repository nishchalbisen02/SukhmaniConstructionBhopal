"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Dict } from "@/content/dict";
import { PACKAGES } from "@/content/packages";
import { inr } from "@/lib/estimate";
import { BIZ, localePath, waLink, type Lang } from "@/lib/site";
import { openBooking, sessionAttribution, track, visitorId, type Prefill } from "@/lib/client";
import { CalendarIcon, CheckIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

type Status = "idle" | "sending" | "done" | "error" | "whatsapp";
type Slot = keyof Dict["form"]["slots"];
type Need = keyof Dict["form"]["needs"];

interface Day {
  value: string;
  label: string;
}

function localDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function normalizePhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
}

export default function LeadForm({ lang, t }: { lang: Lang; t: Dict["form"] }) {
  const uid = useId();
  const startedAt = useRef<number>(0);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pkg, setPkg] = useState<string>("");
  const [showWhen, setShowWhen] = useState(false);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState<Slot | "">("");
  const [more, setMore] = useState(false);
  const [need, setNeed] = useState<Need | "">("");
  const [email, setEmail] = useState("");
  const [plot, setPlot] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [design, setDesign] = useState<{ slug: string; label: string } | null>(null);
  const [estimate, setEstimate] = useState("");
  const [days, setDays] = useState<Day[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});

  useEffect(() => {
    startedAt.current = Date.now();
    const locale = "en-IN";
    const list: Day[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const label = i === 0 ? t.today : i === 1 ? t.tomorrow : d.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" });
      list.push({ value: localDate(d), label });
    }
    setDays(list);

    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<Prefill>).detail || {};
      if (detail.design) setDesign({ slug: detail.design, label: detail.designLabel || detail.design });
      if (detail.estimate) setEstimate(detail.estimate);
      if (detail.pkg) setPkg(detail.pkg);
      if (detail.need && detail.need in t.needs) setNeed(detail.need as Need);
      if (detail.plot) setPlot(detail.plot);
      setStatus((s) => (s === "done" ? "idle" : s));
      window.setTimeout(() => {
        if (nameRef.current && !nameRef.current.value) nameRef.current.focus({ preventScroll: true });
      }, 700);
    };
    window.addEventListener("sk:prefill", onPrefill);
    return () => window.removeEventListener("sk:prefill", onPrefill);
  }, [lang, t.today, t.tomorrow, t.needs]);

  const dayLabel = days.find((d) => d.value === day)?.label || day;
  const when = [day && dayLabel, slot && t.slots[slot]].filter(Boolean).join(", ");
  const pkgObj = PACKAGES.find((p) => p.id === pkg);
  const pkgLabel = pkgObj ? `${pkgObj.name[lang]} ₹${inr(pkgObj.rate)}/sq.ft` : pkg === "unsure" ? t.pkgUnsure : "";

  function waText() {
    const strip = (s: string) => s.replace(/\s*\(.*\)/, "");
    return [
      t.waIntro,
      `${t.name}: ${name}`,
      `${t.phone}: ${phone}`,
      pkgLabel && `${strip(t.pkg)}: ${pkgLabel}`,
      when && `${t.day}: ${when}`,
      need && `${t.need} ${t.needs[need]}`,
      design && `${t.design} ${design.label}`,
      estimate && `${t.estimate} ${estimate}`,
      plot && `${t.plot}: ${plot}`,
      location && `${t.location}: ${location}`,
      message,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next: typeof errors = {};
    const cleanPhone = normalizePhone(phone);
    if (name.trim().length < 2) next.name = t.errName;
    if (!cleanPhone) next.phone = t.errPhone;
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = t.errEmail;
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.phone) return phoneRef.current?.focus();
    if (next.email) return setMore(true);

    setStatus("sending");
    const [attr] = sessionAttribution();
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement | null)?.value || "";
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          email: email.trim(),
          package: pkgLabel,
          requirement: need,
          plotSize: plot.trim(),
          location: location.trim(),
          visitDate: day,
          visitSlot: slot,
          design: design?.label || "",
          estimate,
          message: message.trim(),
          lang,
          page: window.location.pathname,
          visitorId: visitorId(),
          ...attr,
          website: honeypot,
          elapsed: Date.now() - startedAt.current,
        }),
      });
      if (res.status === 503) {
        // Storage not connected: finish the booking on WhatsApp instead of showing an error.
        setStatus("whatsapp");
        track("lead_whatsapp_fallback", { lang });
        window.setTimeout(() => doneRef.current?.focus(), 50);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      track("generate_lead", { method: "booking_form", package: pkg || "none", source: attr.source, channel: attr.channel, lang });
      window.setTimeout(() => {
        doneRef.current?.focus();
        doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
    } catch {
      setStatus("error");
      track("lead_form_error", { lang });
    }
  }

  function reset() {
    setName("");
    setPhone("");
    setPkg("");
    setShowWhen(false);
    setDay("");
    setSlot("");
    setMore(false);
    setNeed("");
    setEmail("");
    setPlot("");
    setLocation("");
    setMessage("");
    setDesign(null);
    setEstimate("");
    setErrors({});
    setStatus("idle");
    startedAt.current = Date.now();
    window.setTimeout(() => nameRef.current?.focus(), 50);
  }

  if (status === "whatsapp") {
    return (
      <div className="card border-2 border-wa p-6 text-center shadow-lg sm:p-8" role="status">
        <h2 ref={doneRef} tabIndex={-1} className="t-h2">
          {t.lastStepTitle}
        </h2>
        <p className="mt-3">{t.lastStepSub}</p>
        <a href={waLink(waText())} target="_blank" rel="noopener" className="btn btn-wa mt-6 w-full">
          <WhatsAppIcon className="size-5" /> {t.sendWa}
        </a>
        <a href={`tel:${BIZ.phone}`} className="btn btn-primary mt-3 w-full">
          <PhoneIcon className="size-5" /> {BIZ.phoneDisplay}
        </a>
        <button type="button" onClick={() => setStatus("idle")} className="mt-5 font-medium text-brand underline underline-offset-4">
          {t.back}
        </button>
      </div>
    );
  }

  if (status === "done") {
    return (
      <div className="card border-2 border-ok p-6 text-center shadow-lg sm:p-8" role="status">
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-ok text-white">
          <CheckIcon className="size-8" />
        </div>
        <h2 ref={doneRef} tabIndex={-1} className="t-h2">
          {t.thanksTitle.replace("{name}", name.trim().split(" ")[0])}
        </h2>
        <p className="mt-3">{t.thanksSub.replace("{phone}", normalizePhone(phone))}</p>
        {when ? (
          <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 font-medium text-brand">
            <CalendarIcon className="size-5" /> {t.thanksVisit.replace("{when}", when)}
          </p>
        ) : null}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={`tel:${BIZ.phone}`} className="btn btn-primary">
            <PhoneIcon className="size-5" /> {BIZ.phoneDisplay}
          </a>
          <a href={waLink(waText())} target="_blank" rel="noopener" className="btn btn-wa">
            <WhatsAppIcon className="size-5" /> {t.thanksWa}
          </a>
        </div>
        <button type="button" onClick={reset} className="mt-5 font-medium text-brand underline underline-offset-4">
          {t.another}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative overflow-hidden shadow-xl" aria-labelledby={`${uid}-title`}>
      <div className="bg-gradient-to-br from-brand to-brand-deep px-5 py-6 text-white sm:px-8">
        <h2 id={`${uid}-title`} className="t-h2 text-white">
          {t.title}
        </h2>
        <p className="mt-1 text-brand-100">{t.sub}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {t.perks.map((p) => (
            <li key={p} className="t-small flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2">
              <CheckIcon className="size-4 shrink-0" /> {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="p-5 sm:p-8 sm:pt-6">

      {design || estimate || (!more && (plot || need)) ? (
        <div className="space-y-2">
          {!more && need ? (
            <p className="flex flex-wrap items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 t-small font-normal">
              <span className="font-semibold">{t.need}</span> {t.needs[need]}
              <button type="button" onClick={() => setNeed("")} className="ml-auto font-semibold text-brand underline">
                {t.remove}
              </button>
            </p>
          ) : null}
          {!more && plot ? (
            <p className="flex flex-wrap items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 t-small font-normal">
              <span className="font-semibold">{t.plot}:</span> {plot}
              <button type="button" onClick={() => setPlot("")} className="ml-auto font-semibold text-brand underline">
                {t.remove}
              </button>
            </p>
          ) : null}
          {design ? (
            <p className="flex flex-wrap items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 t-small font-normal">
              <span className="font-semibold">{t.design}</span> {design.label}
              <button type="button" onClick={() => setDesign(null)} className="ml-auto font-semibold text-brand underline">
                {t.remove}
              </button>
            </p>
          ) : null}
          {estimate ? (
            <p className="flex flex-wrap items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 t-small font-normal">
              <span className="font-semibold">{t.estimate}</span> {estimate}
              <button type="button" onClick={() => setEstimate("")} className="ml-auto font-semibold text-brand underline">
                {t.remove}
              </button>
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mt-5 space-y-5">
        <div>
          <label htmlFor={`${uid}-name`} className="label">
            {t.name} <span className="text-err">*</span>
          </label>
          <input
            ref={nameRef}
            id={`${uid}-name`}
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            placeholder={t.namePh}
            maxLength={80}
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
          />
          {errors.name ? (
            <p id={`${uid}-name-err`} className="mt-1 font-medium text-err">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="label">
            {t.phone} <span className="text-err">*</span>
          </label>
          <div className="flex gap-2">
            <span className="grid min-h-[3.25rem] place-items-center rounded-xl border-2 border-line bg-brand-50 px-3 font-semibold" aria-hidden="true">
              +91
            </span>
            <input
              ref={phoneRef}
              id={`${uid}-phone`}
              className="field"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder={t.phonePh}
              maxLength={14}
              required
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            />
          </div>
          {errors.phone ? (
            <p id={`${uid}-phone-err`} className="mt-1 font-medium text-err">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <fieldset>
          <legend className="label">{t.pkg}</legend>
          <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-3">
            {PACKAGES.map((p) => (
              <button key={p.id} type="button" className="chip" aria-pressed={pkg === p.id} onClick={() => setPkg(pkg === p.id ? "" : p.id)}>
                ₹{inr(p.rate)} · {p.name[lang]}
              </button>
            ))}
            <button type="button" className="chip" aria-pressed={pkg === "unsure"} onClick={() => setPkg(pkg === "unsure" ? "" : "unsure")}>
              {t.pkgUnsure}
            </button>
          </div>
        </fieldset>

        {!showWhen ? (
          <button type="button" onClick={() => setShowWhen(true)} className="font-medium text-brand underline underline-offset-4">
            {t.whenToggle}
          </button>
        ) : (
          <div className="space-y-4 rounded-xl bg-brand-50 p-4">
            <fieldset>
              <legend className="label">{t.day}</legend>
              <div className="flex flex-wrap gap-2">
                {days.map((d) => (
                  <button key={d.value} type="button" className="chip" aria-pressed={day === d.value} onClick={() => setDay(day === d.value ? "" : d.value)}>
                    {d.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="label">{t.slot}</legend>
              <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
                {(Object.keys(t.slots) as Slot[]).map((s) => (
                  <button key={s} type="button" className="chip" aria-pressed={slot === s} onClick={() => setSlot(slot === s ? "" : s)}>
                    {t.slots[s]}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {!more ? (
          <button type="button" onClick={() => setMore(true)} className="block font-medium text-brand underline underline-offset-4">
            {t.more}
          </button>
        ) : (
          <div className="space-y-4 rounded-xl bg-brand-50 p-4">
            <fieldset>
              <legend className="label">{t.need}</legend>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(t.needs) as Need[]).map((n) => (
                  <button key={n} type="button" className="chip" aria-pressed={need === n} onClick={() => setNeed(need === n ? "" : n)}>
                    {t.needs[n]}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor={`${uid}-plot`} className="label">
                {t.plot}
              </label>
              <input id={`${uid}-plot`} className="field" value={plot} onChange={(e) => setPlot(e.target.value)} placeholder={t.plotPh} maxLength={40} />
            </div>
            <div>
              <label htmlFor={`${uid}-loc`} className="label">
                {t.location}
              </label>
              <input id={`${uid}-loc`} className="field" value={location} onChange={(e) => setLocation(e.target.value)} placeholder={t.locationPh} maxLength={80} />
            </div>
            <div>
              <label htmlFor={`${uid}-email`} className="label">
                {t.email}
              </label>
              <input
                id={`${uid}-email`}
                className="field"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={100}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? `${uid}-email-err` : undefined}
              />
              {errors.email ? (
                <p id={`${uid}-email-err`} className="mt-1 font-medium text-err">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor={`${uid}-msg`} className="label">
                {t.message}
              </label>
              <textarea id={`${uid}-msg`} className="field min-h-24" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} rows={3} />
            </div>
          </div>
        )}

        {/* spam trap — people never see or fill this */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {status === "error" ? (
          <div className="rounded-xl border-2 border-err bg-red-50 p-4" role="alert">
            <p className="font-medium text-err">{t.errServer}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <a href={waLink(waText())} target="_blank" rel="noopener" className="btn btn-wa">
                <WhatsAppIcon className="size-5" /> {t.sendWa}
              </a>
              <a href={`tel:${BIZ.phone}`} className="btn btn-primary">
                <PhoneIcon className="size-5" /> {BIZ.phoneDisplay}
              </a>
            </div>
          </div>
        ) : null}

        <button type="submit" className="btn btn-primary w-full" disabled={status === "sending"}>
          <CalendarIcon className="size-5" /> {status === "sending" ? t.sending : t.submit}
        </button>
        <p className="t-small muted text-center font-normal">
          🔒 {t.safe}{" "}
          <a href={localePath(lang, "/privacy")} className="underline">
            {t.privacy}
          </a>
        </p>
      </div>
      </div>
    </form>
  );
}

export function BookButton({ className, children, prefill }: { className: string; children: React.ReactNode; prefill?: Prefill }) {
  return (
    <button type="button" className={className} onClick={() => openBooking(prefill)}>
      {children}
    </button>
  );
}
