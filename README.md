# Great Captain Group Senior Living · Site Selection

Institutional site-selection website for GCG's RiverSpring-model senior living pipeline: 44 underwritten sites across NY, NJ, and CT, screened against a 6.5% yield-on-cost floor.

**Stack:** Next.js 15 (App Router), TypeScript, MapLibre GL. Every page is prerendered except one server route, `/api/places/[id]` (dynamic, up to 60 s), which fetches nearby places for a site. No database. One optional environment variable: `MAPBOX_TOKEN` (used by that route when set; the site works without it).

## Pages
- `/` Pipeline: funnel, KPIs, shortlist, interactive map (verdict / YOC coloring, drive rings, satellite), filters, tax-structure toggle, ranked table, YOC dot plot
- `/sites/[id]` Site dossier (44 pages): verdict, satellite map with live tax parcels and nearby hospitals / transit / grocery / clinics / competitors / retail / civic, entitlement, market, program, pro forma, tax structures, stress, entrance-fee test, live what-if, capital stack, risks, diligence, sources
- `/markets`, `/model`, `/method`

## Data
- `data/site-data.json` is the only data file. Every number renders from it. Refresh with `model/underwrite.py` then `model/export_site_data.py` and copy the JSON here.
- Live layers load in the viewer's browser: parcels from NJGIN (NJ), NYS ITS public tax parcels (NY, participating counties), CT State Parcel Layer + CAMA (CT); places from OpenStreetMap via Overpass, snapshotted monthly to public/places by the "Refresh live data" GitHub Action (when the public Overpass servers are down, the job saves Esri places for a site with no snapshot or a thin one, and the browser looks up Esri places live for any site still without one). Basemaps: Esri World Street Map and World Imagery (keyless).

## Commands
```
npm install
npm test        # TS port of the underwriter reproduces every site's YOC / max land / DSCR, plus data-contract checks
npm run build
npm run dev
```

## Deploy
Import the repo at vercel.com/new (framework auto-detected as Next.js). This is a confidential internal deal tool: in the Vercel project, set Settings > Deployment Protection > Vercel Authentication to "All Deployments" so only signed-in team members can open the pages and the XLSX and PDF downloads. Every response also carries `X-Robots-Tag: noindex` (`next.config.mjs`) so nothing is indexed by search engines.

## Brand
Great Captain Group is the sole sponsor and brand; no other company is credited on the site or in the downloads. Names and logos live in `lib/brand.ts`.
The Great Captain Group logo and palette are GCG's own, copied from the GCG company website repo (`bgoodman4041-dotcom/greatcaptaingroup`: `public/brand` and the tokens at the top of `src/app/globals.css`): navy `#0F1D33`, night `#05070B`, brass `#B08D3F`, boat red `#A3282C` for calls to action, with Playfair Display headings and Inter body text. The wordmarks in `public/brand/gcg-wordmark-*.svg` are fixed artwork; never redraw them. If GCG's logo changes, copy the new SVGs over them, run `node scripts/build_brand_png.mjs` (Excel PNG + share image), then rebuild the models and PDFs (`scripts/build_models.py`, `build_gc_budget.py`, `check_models.py`, `build_memos.mjs`, `build_studies.mjs`, `build_brief.mjs`). Download links that used the earlier file-name prefix redirect to the `GCG-*` files (`next.config.mjs`).

## Monthly data refresh
- The "Refresh live data" GitHub Action (1st of each month, 06:30 UTC; also runs on demand) refreshes nearby places and environmental screening and stamps `data/refresh.json`, which drives "Data updated" in the top bar.
- A monthly scheduled Claude task (the 2nd of each month, early afternoon ET) adds sourced market news to `data/news.json`, refreshes the market-pulse figures (occupancy, cap rates, SOFR, 10-year, development cost) and flags any that drift from the model inputs, checks for new competing supply near the shortlist, stamps `data/refresh.json` and pushes to main when tests pass. Anything that would change underwriting inputs goes to a PR instead.
- Underwriting inputs keep their own date (`meta.as_of` in `data/site-data.json`).
