// Raster brand exports for places that can't take SVG:
//   public/brand/gcg-logo.png   Great Captain Group one-line wordmark (Excel workbooks, row 1)
//   public/og.png               1200x630 link-preview image
// The wordmarks in public/brand are GCG's own artwork (copied from the GCG website repo). Run after replacing them:
//   node scripts/build_brand_png.mjs
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const brand = path.join(root, "public/brand");
const uri = (f, type) => `data:${type};base64,${fs.readFileSync(path.join(brand, f)).toString("base64")}`;
const LINE = uri("gcg-wordmark-oneline-navy.svg", "image/svg+xml");
const MARK_W = uri("gcg-wordmark-white.svg", "image/svg+xml");
const ATCO = uri("atco-logo.png", "image/png");
const ISLAND = uri("great-captain-island.webp", "image/webp");
const PLAYFAIR = `data:font/woff2;base64,${fs.readFileSync(path.join(root, "app/fonts/playfair-display-latin-wght-normal.woff2")).toString("base64")}`;
const NIGHT = "#05070B", BRASS = "#B08D3F", BRASS_SOFT = "#D9BF82", MIST = "#C7CDD6";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

// 1) one-line wordmark at 64px tall (4x its 16px size in Excel)
await page.setContent(`<body style="margin:0;background:transparent"><img id="x" src="${LINE}" style="display:block;height:64px"></body>`, { waitUntil: "load" });
await page.locator("#x").screenshot({ path: path.join(brand, "gcg-logo.png"), omitBackground: true });
console.log("wrote public/brand/gcg-logo.png");

// 2) share image: night black over Great Captain Island, as on the GCG website
await page.setContent(`<!doctype html><html><head><style>
  @font-face{font-family:Playfair;src:url(${PLAYFAIR}) format("woff2");font-weight:400 900}
  *{box-sizing:border-box} body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;color:#fff;font-family:Playfair,Georgia,serif;
    background:linear-gradient(90deg,rgba(5,7,11,.96) 0%,rgba(5,7,11,.86) 48%,rgba(5,7,11,.55) 100%),url(${ISLAND}) 70% 45%/cover no-repeat,${NIGHT}}
  .main{position:absolute;left:80px;top:70px;right:80px}
  .logo{height:96px;display:block}
  .eyebrow{display:flex;align-items:center;gap:16px;margin:44px 0 14px;font-size:19px;letter-spacing:.3em;text-transform:uppercase;color:${BRASS_SOFT}}
  .eyebrow:before{content:"";width:56px;height:1px;background:${BRASS}}
  h1{margin:0;font-weight:400;font-size:68px;line-height:1.05}
  .sub{margin-top:16px;font-size:24px;color:${MIST}}
  .band{position:absolute;left:0;right:0;bottom:0;height:96px;border-top:1px solid ${BRASS};display:flex;align-items:center;justify-content:space-between;padding:0 80px;background:rgba(5,7,11,.85)}
  .states{font-size:19px;letter-spacing:.24em;text-transform:uppercase;color:#E9E7E2}
  .aff{display:flex;align-items:center;gap:14px;font-size:14px;letter-spacing:.2em;text-transform:uppercase;color:${MIST}}
  .chip{background:#fff;padding:5px 7px;border-radius:2px;line-height:0}.chip img{height:36px;display:block}
</style></head><body>
  <div class="main">
    <img class="logo" src="${MARK_W}" alt="">
    <div class="eyebrow">Senior living platform</div>
    <h1>Senior living site selection</h1>
    <div class="sub">Underwritten sites, markets and capital plans across the New York region</div>
  </div>
  <div class="band"><div class="states">New York · New Jersey · Connecticut</div><div class="aff">In affiliation with<span class="chip"><img src="${ATCO}" alt=""></span></div></div>
</body></html>`, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public/og.png") });
console.log("wrote public/og.png");
await browser.close();
