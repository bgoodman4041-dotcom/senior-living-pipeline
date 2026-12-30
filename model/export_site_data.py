"""
Builds build-spec/site-data.json: the single file the website reads.

    python3 model/underwrite.py && python3 model/export_site_data.py

Joins the underwritten sites with research sources, the county market table,
the prototype program, the state regulatory matrix, comps and the diligence
checklist, so the site has no hand-typed numbers.
"""

from __future__ import annotations

import csv
import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def rows(p):
    with open(p, newline="") as f:
        return list(csv.DictReader(f))


# A source URL, or a PDF link whose file name has spaces ("uppages/Planning Board Minutes 05_05_2026.pdf"), which
# would otherwise be cut at the first space. Sources are separated by ";", "|" or spaces.
SOURCE_URL = re.compile(r"https?://[^\s;|]+(?:\s+[^\s;|:/]+)*?\.pdf\b|https?://[^\s;|]+", re.I)


def source_urls(text):
    return [m.group(0).rstrip(" ,").replace(" ", "%20") for m in SOURCE_URL.finditer(text or "")]


def research_sources():
    out = {}
    for st in ("ny", "ct", "nj"):
        p = ROOT / "research" / f"sites-{st}.csv"
        if p.exists():
            for r in rows(p):
                urls = source_urls(r.get("sources", ""))
                out[r["id"]] = {"sources": urls, "zoning": r.get("zoning", ""),
                                "senior_use_path": r.get("senior_use_path", ""),
                                "prior_use": r.get("prior_use", ""), "sewer_water": r.get("sewer_water", ""),
                                "approval_evidence": r.get("approval_evidence", "")}
    return out


DILIGENCE = [
    ("control", "Site control: LOI / option / JV term sheet"),
    ("title", "Title commitment and survey (ALTA)"),
    ("phase1", "Phase I ESA (Phase II if RECs)"),
    ("wetlands", "Wetlands delineation, FEMA flood zone, NJ Highlands / NYC watershed check"),
    ("geotech", "Geotechnical borings, rock and groundwater"),
    ("utilities", "Sewer capacity and water will-serve letters; power"),
    ("traffic", "Traffic study and DOT access permit"),
    ("zoning", "Zoning opinion: permitted / special permit / rezoning path"),
    ("seqr", "Environmental review (SEQRA / NJ / CEPA) scope"),
    ("license", "State licensure / CN path (NY ALR-EALR, NJ expedited CN, CT ALSA) or Article 46 / CCRC registration"),
    ("market", "Third-party market study: PMA, penetration, capture, rate shop"),
    ("fiscal", "Fiscal impact study for the town"),
    ("tax", "Assessor estimate and PILOT / abatement term sheet"),
    ("operator", "Operator LOI and management agreement terms"),
    ("capital", "Construction lender term sheet; equity commitment"),
]

REGULATORY = {
    "NY": {"rental_il": "Local zoning (special permit / floating zone typical)",
           "al_mc": "ALR / EALR / SNALR license; no bed-need test; ~9–18 months",
           "snf": "New beds presumed unneeded below 97% county occupancy (10 NYCRR 709.3); buy or contract",
           "ccrc": "Article 46 Certificate of Authority before 10% deposits; nonprofit norm",
           "tax_tool": "County IDA PILOT + sales-tax exemption"},
    "NJ": {"rental_il": "Local zoning / redevelopment plan",
           "al_mc": "Expedited CN (~12 months) + 10% Medicaid occupancy within 3 yrs, held permanently",
           "snf": "General bed call cancelled (86.6% vs. 90% target); buy existing beds",
           "ccrc": "DCA registration and disclosure",
           "tax_tool": "Redevelopment-area long-term PILOT"},
    "CT": {"rental_il": "Local zoning (P&Z special permit / text amendment)",
           "al_mc": "No CON (CGS 19a-638(b)(5)); ALSA license + managed residential community",
           "snf": "Moratorium, except CCRC beds not used for Medicaid",
           "ccrc": "DSS registration; for-profit precedent (Edgehill)",
           "tax_tool": "CGS 12-65b tax abatement agreement"},
}

COMPS = [
    {"name": "River’s Edge (RiverSpring)", "town": "Riverdale, Bronx, NY", "type": "Entrance-fee CCRC (IL)", "units": 260,
     "pricing": "$2.1M avg entrance fee, $9,200/mo", "status": "86% reserved at bond close; opening expected Dec 2028 (Multi-Housing News, not re-verified)",
     "url": "https://hjsims.com/riverspring-health-senior-living-inc-case-study-february-2026/"},
    {"name": "Broadview at Purchase College (LCS)", "town": "Purchase, NY", "type": "Institutional ground-lease CCRC", "units": 220,
     "pricing": "n/d", "status": "Independent living opened Dec 2023 and is fully occupied: 174 apartments and 46 villas (Westfair, Sept 2025)",
     "url": "https://westfaironline.com/construction/high-point-opens-at-broadview-complex/"},
    {"name": "Benchmark at Mount Pleasant", "town": "Thornwood, NY", "type": "Rental AL/MC", "units": 114,
     "pricing": "from $7,605 studio, $9,275 one-bedroom (operator, Dec 24, 2026)", "status": "Approved 2022, opened late 2025",
     "url": "https://westfaironline.com/apartments/benchmark-senior-facility-opens-in-thornwood"},
    {"name": "Erickson at Arrowwood", "town": "Rye Brook, NY", "type": "Large CCRC", "units": 834,
     "pricing": "n/d", "status": "Positive declaration Aug 2026, DEIS required",
     "url": "https://dec.ny.gov/news/environmental-notice-bulletin/2026-08-12/seqr/village-of-rye-brook-erickson-living-properties-llc"},
    {"name": "CopperWood (Pfizer campus)", "town": "Peapack-Gladstone, NJ", "type": "IL/AL/MC", "units": 225,
     "pricing": "n/d", "status": "$84.7M bonds closed Aug 2026; the 225 units include 11 extended-stay",
     "url": "https://seniorshousingbusiness.com/?p=32457"},
    {"name": "Sunrise of Scarsdale", "town": "Scarsdale, NY", "type": "Rental AL", "units": None,
     "pricing": "from $11,100 studio, $12,900 one-bedroom; care extra (operator, Dec 24, 2026)", "status": "Operating",
     "url": "https://www.sunriseseniorliving.com/communities/ny/sunrise-of-scarsdale"},
    {"name": "Sturges Ridge", "town": "Fairfield, CT", "type": "Rental AL", "units": None,
     "pricing": "from $11,560 one-bedroom (operator, Dec 24, 2026)", "status": "Operating",
     "url": "https://www.benchmarkseniorliving.com/senior-living/ct/fairfield/sturges-ridge-of-fairfield/"},
    {"name": "The Delaney at The Green", "town": "Florham Park, NJ", "type": "Rental AL", "units": None,
     "pricing": "operator does not publish its price (Dec 24, 2026)", "status": "Operating",
     "url": "https://delaneyatthegreen.com/residences/"},
    {"name": "Paramus 731 Pascack Rd (land trade)", "town": "Paramus, NJ", "type": "Land comp", "units": 162,
     "pricing": "$9.25M ($57K per approved 55+ unit)", "status": "Sold Jan 2026",
     "url": "https://re-nj.com/paramus-tract-slated-for-162-unit-luxury-senior-housing-project-sells-for-9-25-million/"},
]


def main():
    a = json.loads((ROOT / "model" / "assumptions.json").read_text())
    sites = json.loads((ROOT / "data" / "sites_underwritten.json").read_text())
    src = research_sources()
    markets = rows(ROOT / "data" / "markets.csv")
    for s in sites:
        s["research"] = src.get(s["id"], {})
        s["diligence"] = [{"key": k, "item": v, "status": "Not started"} for k, v in DILIGENCE]
        s["regulatory"] = REGULATORY[s["state"]]
        if "NYC" in s["municipality"]:  # the five boroughs have their own agency
            s["regulatory"] = {**s["regulatory"], "tax_tool": "NYCIDA PILOT + sales-tax exemption"}
        s.pop("market", None)  # county row lives in markets[]; join on state+county
    funnel = {
        "sourced": len(src), "underwritten": len(sites),  # one row per site in research/sites-*.csv
        "survive": sum(1 for s in sites if s["verdict"] != "Pass"),
        "shortlist": sum(1 for s in sites if s["verdict"].startswith("Pursue")),
    }
    out = {
        "meta": {"title": "Senior Living Site Pipeline: RiverSpring-model communities, NY / CT / NJ",
                 "as_of": date.today().isoformat(), "hurdle_yoc": a["hurdle_yoc"],
                 "drive_bands_min": a["gates"]["max_drive_min"],
                 "note": "Indices marked [I] in markets are calibrated estimates; replace with NIC MAP + assessor data before LOI."},
        "funnel": funnel,
        "assumptions": a,
        "markets": markets,
        "regulatory": REGULATORY,
        "comps": COMPS,
        "sites": sites,
    }
    p = ROOT / "build-spec" / "site-data.json"
    p.write_text(json.dumps(out, indent=1))
    print(f"wrote {p} ({p.stat().st_size // 1024} KB), {len(sites)} sites, funnel {funnel}")


if __name__ == "__main__":
    main()
