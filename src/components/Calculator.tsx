"use client";

import { useId, useState } from "react";
import type { Dict } from "@/content/dict";
import { estimate, floorsLabel, inr, lakh, PLOT_MAX, PLOT_MIN, type Finish } from "@/lib/estimate";
import { openBooking, track } from "@/lib/client";
import { ArrowIcon } from "./Icons";

const QUICK_PLOTS = [600, 800, 1000, 1200, 1500, 2400];
const FLOORS = [1, 2, 3, 4];

export default function Calculator({ t, heading = "h2" }: { t: Dict["calc"]; heading?: "h1" | "h2" }) {
  const uid = useId();
  const [plotText, setPlotText] = useState("1200");
  const [floors, setFloors] = useState(2);
  const [finish, setFinish] = useState<Finish>("standard");

  const plot = Number(plotText.replace(/[^\d.]/g, ""));
  const valid = Number.isFinite(plot) && plot >= PLOT_MIN && plot <= PLOT_MAX;
  const e = valid ? estimate(plot, floors, finish) : null;
  const range = e ? `₹${lakh(e.low)} – ${lakh(e.high)} ${t.lakh}` : "—";
  const H = heading;

  function book() {
    if (!e) return;
    const summary = `${range} (${inr(plot)} sq.ft, ${floorsLabel(floors)}, ${t.finishes[finish]})`;
    track("calculator_book", { plot, floors, finish });
    openBooking({ estimate: summary });
  }

  return (
    <div className="card overflow-hidden shadow-lg">
      <div className="grid md:grid-cols-2">
        <div className="space-y-5 p-5 sm:p-8">
          <div>
            <H className="text-2xl sm:text-3xl">{t.title}</H>
            <p className="mt-1 text-lg text-muted">{t.sub}</p>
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
            <div className="mt-2 flex flex-wrap gap-2" aria-label={t.plot}>
              {QUICK_PLOTS.map((p) => (
                <button key={p} type="button" className="chip !min-h-11 text-base" aria-pressed={plot === p} onClick={() => setPlotText(String(p))}>
                  {inr(p)}
                </button>
              ))}
            </div>
            {!valid ? (
              <p id={`${uid}-plot-hint`} className="mt-2 font-semibold text-err">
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
            <legend className="label">{t.finish}</legend>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(t.finishes) as Finish[]).map((f) => (
                <button key={f} type="button" className="chip" aria-pressed={finish === f} onClick={() => setFinish(f)}>
                  {t.finishes[f]}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col justify-center bg-navy-900 p-5 text-white sm:p-8" aria-live="polite">
          <p className="text-lg text-navy-100">{t.result}</p>
          <p className="mt-1 text-4xl font-extrabold sm:text-5xl">{range}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/20 pt-5">
            <div>
              <dt className="text-base text-navy-100">{t.area}</dt>
              <dd className="text-2xl font-bold">{e ? `${inr(e.area)} sq.ft` : "—"}</dd>
            </div>
            <div>
              <dt className="text-base text-navy-100">{t.time}</dt>
              <dd className="text-2xl font-bold">{e ? `${e.months} ${t.months}` : "—"}</dd>
            </div>
          </dl>
          <button type="button" onClick={book} disabled={!e} className="btn btn-white mt-6 w-full text-xl">
            {t.cta} <ArrowIcon />
          </button>
          <p className="mt-4 text-base text-navy-100">{t.note}</p>
        </div>
      </div>
    </div>
  );
}
