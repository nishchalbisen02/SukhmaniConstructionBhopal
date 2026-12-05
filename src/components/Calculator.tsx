"use client";

import { useId, useState } from "react";
import type { Dict } from "@/content/dict";
import { PACKAGES, type PackageId } from "@/content/packages";
import { estimate, floorsLabel, inr, lakh, PLOT_MAX, PLOT_MIN } from "@/lib/estimate";
import { openBooking, track } from "@/lib/client";
import type { Lang } from "@/lib/site";
import { ArrowIcon } from "./Icons";

const QUICK_PLOTS = [600, 1000, 1200, 1500, 2400];
const FLOORS = [1, 2, 3, 4];

export default function Calculator({ t, lang, heading = "h2" }: { t: Dict["calc"]; lang: Lang; heading?: "h1" | "h2" }) {
  const uid = useId();
  const [plotText, setPlotText] = useState("1200");
  const [floors, setFloors] = useState(2);
  const [pkg, setPkg] = useState<PackageId>("standard");

  const plot = Number(plotText.replace(/[^\d.]/g, ""));
  const valid = Number.isFinite(plot) && plot >= PLOT_MIN && plot <= PLOT_MAX;
  const e = valid ? estimate(plot, floors, pkg) : null;
  const range = e ? `₹${lakh(e.low)} – ${lakh(e.high)} ${t.lakh}` : "—";
  const pkgObj = PACKAGES.find((p) => p.id === pkg)!;
  const H = heading;

  function book() {
    if (!e) return;
    track("calculator_book", { plot, floors, pkg });
    openBooking({ pkg, estimate: `${range} (${inr(plot)} sq.ft, ${floorsLabel(floors)}, ${pkgObj.name[lang]} ₹${inr(pkgObj.rate)})` });
  }

  return (
    <div className="card overflow-hidden shadow-lg">
      <div className="grid md:grid-cols-2">
        <div className="space-y-5 p-5 sm:p-8">
          <div>
            <H className="t-h2">{t.title}</H>
            <p className="muted mt-1">{t.sub}</p>
          </div>
          <div>
            <label htmlFor={`${uid}-plot`} className="label">
              {t.plot}
            </label>
            <input
              id={`${uid}-plot`}
              className="field"
              inputMode="numeric"
              value={plotText}
              onChange={(ev) => setPlotText(ev.target.value)}
              placeholder={t.plotPh}
              maxLength={7}
              aria-invalid={!valid || undefined}
              aria-describedby={`${uid}-plot-hint`}
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {QUICK_PLOTS.map((p) => (
                <button key={p} type="button" className="chip" aria-pressed={plot === p} onClick={() => setPlotText(String(p))}>
                  {inr(p)}
                </button>
              ))}
            </div>
            {!valid ? (
              <p id={`${uid}-plot-hint`} className="mt-2 font-medium text-err">
                {t.invalid}
              </p>
            ) : (
              <span id={`${uid}-plot-hint`} hidden />
            )}
          </div>
          <fieldset>
            <legend className="label">{t.floors}</legend>
            <div className="grid grid-cols-4 gap-2">
              {FLOORS.map((f) => (
                <button key={f} type="button" className="chip" aria-pressed={floors === f} onClick={() => setFloors(f)}>
                  {floorsLabel(f)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="label">{t.pkg}</legend>
            <div className="grid grid-cols-2 gap-2">
              {PACKAGES.map((p) => (
                <button key={p.id} type="button" className="chip" aria-pressed={pkg === p.id} onClick={() => setPkg(p.id)}>
                  {p.name[lang]} ₹{inr(p.rate)}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col justify-center bg-brand p-5 text-white sm:p-8" aria-live="polite">
          <p className="text-brand-100">{t.result}</p>
          <p className="t-price mt-1">{range}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/20 pt-5">
            <div>
              <dt className="t-small font-normal text-brand-100">{t.area}</dt>
              <dd className="t-h3">{e ? `${inr(e.area)} sq.ft` : "—"}</dd>
            </div>
            <div>
              <dt className="t-small font-normal text-brand-100">{t.time}</dt>
              <dd className="t-h3">{e ? `${e.months} ${t.months}` : "—"}</dd>
            </div>
          </dl>
          <button type="button" onClick={book} disabled={!e} className="btn btn-light mt-6 w-full">
            {t.cta} <ArrowIcon className="size-5" />
          </button>
          <p className="t-small mt-4 font-normal text-brand-100">{t.note}</p>
        </div>
      </div>
    </div>
  );
}
