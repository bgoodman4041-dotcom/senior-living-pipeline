// Raster brand exports for places that can't take SVG:
//   public/brand/gcg-logo.png   Great Captain Group wordmark (Excel workbooks, row 1)
//   public/og.png               1200x630 link-preview image
// Run after replacing public/brand/gcg-logo.svg:  node scripts/build_brand_png.mjs  (needs network for Google Fonts)
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const brand = path.join(root, "public/brand");
const uri = (f, type) => `data:${type};base64,${fs.readFileSync(path.join(brand, f)).toString("base64")}`;
const GCG = uri("gcg-logo.svg", "image/svg+xml"), GCG_W = uri("gcg-logo-white.svg", "image/svg+xml"), ATCO = uri("atco-logo.png", "image/png");
const NAVY = "#1E2B45", GOLD = "#B08D57";
const fonts = `<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@600;700&family=Roboto:wght@300;400&display=swap" rel="stylesheet">`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

// 1) wordmark at 184px tall (4x its 46px size in Excel)
await page.setContent(`<body style="margin:0;background:transparent"><img id="x" src="${GCG}" style="display:block;height:184px"></body>`, { waitUntil: "load" });
await page.locator("#x").screenshot({ path: path.join(brand, "gcg-logo.png"), omitBackground: true });
console.log("wrote public/brand/gcg-logo.png");

// 2) share image
const rule = `linear-gradient(90deg, ${NAVY} 0 78%, ${GOLD} 78% 100%)`;
await page.setContent(`<!doctype html><html><head>${fonts}<style>
  *{box-sizing:border-box} body{margin:0;width:1200px;height:630px;font-family:Roboto,Arial,sans-serif;background:#fff;position:relative;overflow:hidden}
  .top{height:14px;background:${rule}}
  .main{padding:56px 80px 0}
  .logo{height:120px;display:block}
  .eyebrow{display:flex;align-items:center;gap:16px;margin:30px 0 14px;font:700 20px 'Open Sans';letter-spacing:.28em;text-transform:uppercase;color:${NAVY}}
  .eyebrow:before{content:"";width:70px;height:6px;background:${rule}}
  h1{margin:0;font:600 66px/1.08 'Open Sans';letter-spacing:.06em;text-transform:uppercase;color:#2D2D2D}
  .sub{margin-top:14px;font:300 25px Roboto;color:#5c6467}
  .band{position:absolute;left:0;right:0;bottom:0;height:120px;background:${NAVY};border-top:6px solid ${GOLD};display:flex;align-items:center;justify-content:space-between;padding:0 80px}
  .states{font:600 21px 'Open Sans';letter-spacing:.16em;text-transform:uppercase;color:#fff}
  .aff{display:flex;align-items:center;gap:14px;font:600 13px 'Open Sans';letter-spacing:.16em;text-transform:uppercase;color:#d9dde5}
  .chip{background:#fff;padding:6px 8px;border-radius:2px;line-height:0}.chip img{height:44px;display:block}
</style></head><body>
  <div class="top"></div>
  <div class="main">
    <img class="logo" src="${GCG}" alt="">
    <div class="eyebrow">Senior living platform</div>
    <h1>Senior living<br>site selection</h1>
    <div class="sub">Underwritten sites, markets and capital plans across the New York metro</div>
  </div>
  <div class="band"><div class="states">New York · New Jersey · Connecticut</div><div class="aff">In affiliation with<span class="chip"><img src="${ATCO}" alt=""></span></div></div>
</body></html>`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public/og.png") });
console.log("wrote public/og.png");
await browser.close();
