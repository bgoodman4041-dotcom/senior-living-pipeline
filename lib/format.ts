/** A true minus sign, and never "−0.0%". */
export const signed = (x: number, dp: number) => (Number(x.toFixed(dp)) < 0 ? "−" : "") + Math.abs(x).toFixed(dp);
export const pct = (x: number | null | undefined, dp = 2) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${signed(x * 100, dp)}%`;
export const bps = (x: number) => `${x >= 0 ? "+" : "−"}${Math.abs(Math.round(x * 10000))} bps`;
export const usdM = (x: number | null | undefined, dp = 1) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${x < 0 ? "−" : ""}$${(Math.abs(x) / 1e6).toFixed(dp)}M`;
export const usdK = (x: number | null | undefined) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${x < 0 ? "−" : ""}$${Math.round(Math.abs(x) / 1000).toLocaleString("en-US")}K`;
/** Pursuit budgets: "$900K", "$1.05M". */
export const money = (v: number) => (v >= 999_500 ? `$${Math.round(v / 1e4) / 100}M` : `$${Math.round(v / 1000)}K`);
export const usd = (x: number | null | undefined) =>
  x === null || x === undefined || !Number.isFinite(x) ? "—" : `${x < 0 ? "−" : ""}$${Math.round(Math.abs(x)).toLocaleString("en-US")}`;
export const int = (x: number | string | null | undefined) => {
  const n = Number(x);
  return x === null || x === undefined || x === "" || !Number.isFinite(n) ? "—" : (Math.round(n) < 0 ? "−" : "") + Math.abs(Math.round(n)).toLocaleString("en-US");
};
export const mult = (x: number | null | undefined) => (x === null || x === undefined ? "—" : `${signed(x, 2)}x`);
export const miles = (m: number) => (m < 0.1 ? "<0.1 mi" : `${m.toFixed(1)} mi`);
/** Research notes carry marks: "(V)", "[Verified]", "(Inferred - Nassau)". One pattern finds them all. */
export const MARK = /\s*[([](?:V\/I|V|I|Verified|Inferred)\b(?:\s*[,-]\s*)?([^)\]]*)[)\]]/g;
/** The same note as plain text: marks out, any detail inside them kept. */
export const unmarked = (t: unknown) => String(t ?? "").replace(MARK, (_, x) => (x.trim() ? ` (${x.trim()})` : "")).trim();
export const longDate = (iso: string) => {
  const d = new Date(iso + "T12:00:00Z");
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
};
/** Dates inside a sentence, written out: 2026-11-03 becomes November 3, 2026. File names and web addresses are left alone. */
export const dates = (t: string) => t.replace(/(^|[^\w/-])((?:19|20)\d\d-\d\d-\d\d)(?![\w/-])/g, (_, before, d) => before + longDate(d));
