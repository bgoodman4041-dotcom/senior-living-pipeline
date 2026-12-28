export const pct = (x: number | null | undefined, dp = 2) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${(x * 100).toFixed(dp)}%`;
export const bps = (x: number) => `${x >= 0 ? "+" : "−"}${Math.abs(Math.round(x * 10000))} bps`;
export const usdM = (x: number | null | undefined, dp = 1) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${x < 0 ? "−" : ""}$${(Math.abs(x) / 1e6).toFixed(dp)}M`;
export const usdK = (x: number | null | undefined) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${x < 0 ? "−" : ""}$${Math.round(Math.abs(x) / 1000).toLocaleString("en-US")}k`;
export const usd = (x: number | null | undefined) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${x < 0 ? "−" : ""}$${Math.round(Math.abs(x)).toLocaleString("en-US")}`;
export const int = (x: number | string | null | undefined) => {
  const n = Number(x);
  return x === null || x === undefined || x === "" || !Number.isFinite(n) ? "—" : Math.round(n).toLocaleString("en-US");
};
export const mult = (x: number | null | undefined) => (x === null || x === undefined ? "—" : `${x.toFixed(2)}x`);
export const miles = (m: number) => (m < 0.1 ? "<0.1 mi" : `${m.toFixed(1)} mi`);
export const longDate = (iso: string) => {
  const d = new Date(iso + "T12:00:00Z");
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
};
/** Dates inside a sentence, written out: 2026-11-03 becomes November 3, 2026. File names and web addresses are left alone. */
export const dates = (t: string) => t.replace(/(^|[^\w/-])(20\d\d-\d\d-\d\d)(?![\w/-])/g, (_, before, d) => before + longDate(d));
