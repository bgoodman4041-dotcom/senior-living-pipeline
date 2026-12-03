// Shared chart rules: solid GCG palette fills (never opacity, so every fill matches its legend swatch exactly)
// and round axis ticks.
export const CHART = {
  equity: "#B08D3F", // GCG brass
  debt: "#0F1D33",   // GCG navy
  ocean: "#1F4E8C",
  teak: "#8A5A33",
  red: "#A3282C",
  grid: "#E6E6E6",
  axis: "#6F7779",
  seam: "#FFFFFF",   // hairline between stacked areas
} as const;

/** Round ticks from 0 to at least `max`: step is 1, 2, 2.5 or 5 x 10^k, at most `maxSteps` intervals. */
export function niceTicks(max: number, maxSteps = 6): number[] {
  if (!(max > 0)) return [0];
  const mag = Math.pow(10, Math.floor(Math.log10(max / maxSteps)));
  for (const m of [1, 2, 2.5, 5, 10, 20]) {
    const step = m * mag, n = Math.ceil(max / step - 1e-9);
    if (n <= maxSteps) return Array.from({ length: n + 1 }, (_, i) => i * step);
  }
  return [0, max];
}

/** Axis label in $M with only the decimals the step needs. */
export const tickM = (v: number, step: number) => `$${(v / 1e6).toFixed(step >= 1e6 ? 0 : step >= 1e5 ? 1 : 2)}M`;
