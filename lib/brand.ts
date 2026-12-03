// Brand: Great Captain Group is the sponsor and lead brand; ATCO Properties appears as an affiliate ("In affiliation with ATCO Properties", Ben 2026-12-03).
// Every brand name and logo on the site and in the downloads reads from here.
//
// Logo and palette are Great Captain Group's own, copied from its company website (repo
// bgoodman4041-dotcom/greatcaptaingroup: public/brand and the tokens in src/app/globals.css). The SVGs are fixed
// artwork with outlined text: never redraw them. If GCG's logo changes, copy the new files over the four
// public/brand/gcg-wordmark-*.svg files, run `node scripts/build_brand_png.mjs`, then rebuild the models and PDFs.
export const GCG = {
  name: "Great Captain Group",
  short: "GCG",
  tagline: "Built to Stand. Built to Guide.",
  /** One-line wordmark: header, document heads. */
  line: "/brand/gcg-wordmark-oneline-navy.svg",
  lineWhite: "/brand/gcg-wordmark-oneline-white.svg",
  lineRatio: 1434.4 / 104.72,
  /** Stacked wordmark with the lighthouse "I": footer, share image. */
  mark: "/brand/gcg-wordmark-navy.svg",
  markWhite: "/brand/gcg-wordmark-white.svg",
  markRatio: 1326.9 / 303.603,
  // Palette (GCG website tokens)
  navy: "#0F1D33",
  night: "#05070B",
  brass: "#B08D3F",
  brassSoft: "#D9BF82",
  granite: "#E9E7E2",
  red: "#A3282C",
  teak: "#8A5A33",
  ocean: "#1F4E8C",
} as const;

export const ATCO = {
  name: "ATCO Properties",
  short: "ATCO",
  logo: "/brand/atco-logo.png",
  ratio: 655 / 322,
} as const;

/** How ATCO is credited wherever it appears. */
export const AFFILIATE = `In affiliation with ${ATCO.name}`;
/** Required wherever RiverSpring is named. */
export const NOT_AFFILIATED = `${GCG.name} is not affiliated with RiverSpring Living.`;
