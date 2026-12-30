import "./globals.css";
// map styles stay global: split per page, Next prefetches them on pages without a map and Chrome warns about the unused preload
import "maplibre-gl/dist/maplibre-gl.css";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/Header";
import BackToTop from "@/components/BackToTop";
import FastLinks from "@/components/FastLinks";
import QuietLinks from "@/components/QuietLinks";
import ScrollRegions from "@/components/ScrollRegions";
import { dataUpdated, sites } from "@/lib/data";
import { longDate } from "@/lib/format";
import { GcgLogo } from "@/components/BrandLockup";
import { GCG, NOT_AFFILIATED } from "@/lib/brand";
import Year from "@/components/Year";

// Great Captain Group type: Playfair Display for headings (the same self-hosted file as the GCG website) and Inter
// for body text, tables and figures (the GCG logo kit's body face). Both self-hosted at build time.
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", style: "normal", weight: "400 900" },
  ],
  variable: "--font-playfair",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const SITE_URL = "https://senior-living-pipeline-1cia.vercel.app";
const DESCRIPTION = `${GCG.name} senior living site pipeline, inspired by the RiverSpring model (${NOT_AFFILIATED.replace(/\.$/, "")}): ${sites.length} underwritten sites across NY, NJ, and CT, screened against a 6.5% yield-on-cost floor.`;
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Senior Living Site Selection | ${GCG.name}`, template: `%s | ${GCG.name}` },
  description: DESCRIPTION,
  applicationName: `${GCG.name} Senior Living`,
  authors: [{ name: GCG.name }],
  creator: GCG.name,
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "48x48" }], apple: "/apple-touch-icon.png" },
  // no og:title or og:description here, so link previews use each page's own title and description
  openGraph: {
    siteName: `${GCG.name} Senior Living`, type: "website", locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${GCG.name}: senior living site selection in New York, New Jersey, and Connecticut` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#05070B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://server.arcgisonline.com" crossOrigin="" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="topbar" role="region" aria-label="Platform">
          <div className="wrap">
            <span>{GCG.name}<span className="hide-sm"> · {GCG.tagline}</span></span>
            <span className="hide-sm hide-md">Senior Living Platform · Data updated {longDate(dataUpdated)}</span>
          </div>
        </div>
        <div className="print-brand" aria-hidden="true"><img src={GCG.line} alt="" width={192} height={14} /><span>{GCG.tagline}</span></div>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="footer">
          <div className="wrap">
            <div>
              <GcgLogo h={56} dark stacked className="footer-logo" />
              <div style={{ marginTop: 8, maxWidth: 520 }}>
                Senior living site selection in New York, New Jersey, and Connecticut, inspired by the RiverSpring model. {NOT_AFFILIATED}{" "}
                Underwriting figures are model outputs for screening, not appraisals or offers. Indices marked{" "}
                <span className="badge-i">I</span> are calibrated estimates to be replaced with NIC MAP and assessor data before LOI. Not an offer or investment advice; see the <a href="/method#disclaimer" style={{ color: "inherit", textDecoration: "underline" }}>important notice</a>.
              </div>
            </div>
            <nav className="links" aria-label="Footer" style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "flex-start" }}>
              <a href="/">Pipeline</a><a href="/#shortlist">Shortlist</a><a href="/markets">Markets</a>
              <a href="/operators">Operators</a><a href="/news">News</a><a href="/anchor">Anchor deal</a><a href="/diligence">LP diligence</a><a href="/data-room">Data room</a><a href="/model">The Model</a><a href="/method">Methodology</a><a href="/method#assumptions">Assumptions</a>
            </nav>
            <div className="xs" style={{ width: "100%", borderTop: "1px solid rgba(255,255,255,.14)", paddingTop: 14 }}>
              © <Year built={new Date().toLocaleDateString("en-US", { timeZone: "America/New_York", year: "numeric" })} /> {GCG.name}. Confidential deal flow. Basemaps and imagery © Esri, HERE, Garmin, Maxar, Earthstar Geographics, and the GIS user community; © OpenStreetMap contributors. Parcels: NJGIN, NYS ITS GIS, CT OPM.
            </div>
          </div>
        </footer>
        <BackToTop />
        <FastLinks />
        <QuietLinks />
        <ScrollRegions />
      </body>
    </html>
  );
}
