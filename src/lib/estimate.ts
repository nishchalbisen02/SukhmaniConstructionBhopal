import { PACKAGES, type PackageId } from "@/content/packages";

export const PLOT_MIN = 300;
export const PLOT_MAX = 100000;
export const START_RATE = Math.min(...PACKAGES.map((p) => p.rate));

export const rateOf = (id: PackageId) => PACKAGES.find((p) => p.id === id)?.rate ?? START_RATE;

/** Ground floor ~90% of plot, every upper floor ~85% (same rule as the original site). */
export function builtUpArea(plot: number, floors: number) {
  let area = plot * 0.9;
  for (let f = 1; f < floors; f++) area += plot * 0.85;
  return area;
}

/** Cost = built-up area × package rate (taxes included), shown as a ±5% range. */
export function estimate(plot: number, floors: number, pkg: PackageId = "standard") {
  const area = builtUpArea(plot, floors);
  const mid = area * rateOf(pkg);
  return {
    area: Math.round(area),
    low: mid * 0.95,
    high: mid * 1.05,
    months: Math.round(6 + floors * 2.5),
  };
}

export const lakh = (n: number) => (n / 100000).toFixed(1);
export const inr = (n: number) => Math.round(n).toLocaleString("en-IN");
export const floorsLabel = (floors: number) => (floors === 1 ? "G" : `G+${floors - 1}`);
