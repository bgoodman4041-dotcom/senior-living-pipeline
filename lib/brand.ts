// Brand: Great Captain Group is the sponsor and lead brand; ATCO Properties appears as an affiliate ("In affiliation with ATCO Properties", Ben 2026-12-03).
// Every brand name and logo on the site and in the downloads reads from here.
//
// THE GREAT CAPTAIN GROUP LOGO IS A PLACEHOLDER. public/brand/gcg-logo.svg (and gcg-logo-white.svg for dark
// backgrounds) is a typographic wordmark set in Libre Caslon (scripts/gcg_wordmark.py), not an approved mark.
// To swap in the real logo: replace those two files (any aspect ratio), update GCG.ratio below, run
// `node scripts/build_brand_png.mjs` for the Excel/PNG copies, then rebuild the models and PDFs.
export const GCG = {
  name: "Great Captain Group",
  short: "GCG",
  logo: "/brand/gcg-logo.svg",
  logoWhite: "/brand/gcg-logo-white.svg",
  ratio: 300 / 131.3,
  navy: "#1E2B45",
  gold: "#B08D57",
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
