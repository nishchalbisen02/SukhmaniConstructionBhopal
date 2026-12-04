export type Finish = "standard" | "premium" | "luxury";

export const BASE_RATE = 1900;
export const FINISH_MULT: Record<Finish, number> = { standard: 1, premium: 1.12, luxury: 1.25 };
export const PLOT_MIN = 300;
export const PLOT_MAX = 100000;

/** Ground floor ~90% of plot, every upper floor ~85% (same rule as the original site). */
export function builtUpArea(plot: number, floors: number) {
  let area = plot * 0.9;
  for (let f = 1; f < floors; f++) area += plot * 0.85;
  return area;
}

export function estimate(plot: number, floors: number, finish: Finish = "standard") {
  const area = builtUpArea(plot, floors);
  const mid = area * BASE_RATE * FINISH_MULT[finish];
  return {
    area: Math.round(area),
    low: mid * 0.92,
    high: mid * 1.08,
    months: Math.round(6 + floors * 2.5),
  };
}

export const lakh = (n: number) => (n / 100000).toFixed(1);
export const inr = (n: number) => Math.round(n).toLocaleString("en-IN");
export const floorsLabel = (floors: number) => (floors === 1 ? "G" : `G+${floors - 1}`);

export function rangeText(plot: number, floors: number, finish: Finish = "standard") {
  const e = estimate(plot, floors, finish);
  return `₹${lakh(e.low)}–${lakh(e.high)} lakh`;
}
