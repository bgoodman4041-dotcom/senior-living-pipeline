import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ms from "@/data/market-studies.json";
import ev from "@/data/lp-evidence.json";
import pb from "@/data/playbook.json";
import { siteById } from "@/lib/data";
import { rentEvidence } from "@/components/RentComps";
import { pct, int, longDate } from "@/lib/format";
import { GcgLogo } from "@/components/BrandLockup";
import { GCG, NOT_AFFILIATED } from "@/lib/brand";

type Run = { demand: number; unmet: number; capture: number | null };
type Study = (typeof ms.studies)["NJ-04"] & { il: any; local_comps: any; local_comps_src: any; tract: any; occupancy_doh: number | null; with_contingent: Run | null; supply_src_url: string | null; not_counted: [string, number][]; not_counted_half: [string, number][]; not_counted_src: [string, string] | null };

const ORDER = ms.order as string[];
export function generateStaticParams() { return ORDER.map((id) => ({ id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = siteById((await params).id);
  if (!s) return { title: "Market study", robots: { index: false } };
  return { title: `Market study · ${s.municipality}`, description: `Internal market study for ${s.name}, ${s.municipality}: demand, competing supply, capture, rents, and absorption.`, robots: { index: false } };
}

const cap = (r: Run | null | undefined) => (!r ? "—" : r.capture === null || r.capture === undefined ? "no unmet demand" : r.capture > 1 ? "> 100%" : pct(r.capture, 0));

/** Analyst conclusions per site. Headline capture figures quoted here are checked against data/market-studies.json by tests/run.ts. */
const READ: Record<string, { status: string; tone: "go" | "warn" | "bad" | "info"; lead: string; findings: string[]; absorb: string; next: string[] }> = {
  "NJ-04": {
    status: "Not yet supported on public supply data", tone: "warn",
    lead: "The 7-mile market has the second-deepest income-qualified 75+ base of the five sites, after Rye Brook. On the supply counted here, the project must capture about 46% of unmet AL/MC demand at a 10% need rate (20% at 12%), far above the 10–15% that lenders prefer, and about 67% if Woodmont’s approved Parsippany building goes ahead. Fifteen more licensed residences are not yet counted: eight in the towns counted in full (605 beds) and seven within 7 miles in the two towns counted at half (601 beds). If all their licensed beds were counted, the first eight alone would leave no unmet demand. A full supply count comes before any LOI.",
    findings: [
      "Rents are supported only for a building of mostly one-bedrooms. The model’s $10,780 private-pay AL rate is about 15% above the Class A one-bedroom median ($9,400), the low end of the 15–20% premium CBRE says new product needs, but 33% above the Class A studio median ($8,100). The Delaney at The Green does not publish its price.",
      "Memory care: studios at the four Sunrise communities start at $11,200–13,700 (median $12,050), and three of the four charge care on top. The model’s $14,700 is about 22% above that median, so it holds only as an all-in rate with care included. Confirm in the rate shop.",
      "Much of the stock is older product starting at $6,300–8,060 (Brighton Gardens, Brookdale, Juniper Village, and Benchmark at Roseland). The Delaney at The Green is the newest Class A building, so a new building competes on product, not just price.",
      "Arbor Terrace Florham Park (80 AL/MC) is counted; as of October 2026 it was financed and construction was set to begin. Benchmark at Cedar Grove (about 9 miles) and Peapack Senior Living (about 16 miles) sit outside the PMA and are not counted, but both draw from the same adult-child catchment and should be tracked as lease-up comps.",
    ],
    absorb: "The model assumes 30 months to stabilization, about 3.5 net move-ins a month. That is within the industry norm of 2–4 a month. With capture at 46% or more, pre-leasing of 30–40% of AL units before opening (deposits from a priority list) is needed but does not close the gap by itself.",
    next: ["Buy a NIC MAP PMA pull (occupancy, rents, pipeline) for the 7-mile ring before LOI, and check it against every residence on the state license list.", "Call Woodmont: a JV or a purchase of its approval would remove the largest supply risk.", "Settle the studio and one-bedroom mix, then rate shop the nine comps, including care-level fees."],
  },
  "NJ-10": {
    status: "Not supported at model rents", tone: "bad",
    lead: "Montville’s market has about as many 75+ residents as Florham Park’s but lower incomes and a cheaper existing stock. The project must capture about 33% of unmet demand at a 10% need rate, or about 43% if Woodmont is built. The conservative case shows no unmet demand at all. Eight more licensed residences in the towns counted in full (459 beds) are not yet counted. The bigger problem is rent: listed prices inside this market are mostly $4,500–6,000 a month, far below the $9,680 the model takes from the Morris County Class A set.",
    findings: [
      "The model rent is borrowed from Florham Park’s comp set (Madison, Livingston, Summit). Those towns are outside Montville’s market. Only Sunrise of Mountain Lakes and Sunrise of West Essex list above $8,000 here.",
      "Weighted 65+ household income across the market is about $89,000, against about $103,000 around Florham Park. About 56% of 65+ households clear $75,000 (62% around Florham Park).",
      "Woodmont’s 80 approved AL/MC units in Parsippany are about 4 miles from the site, closer than they are to Florham Park. Benchmark at Cedar Grove (opening 2027) is at the eastern edge and is counted at about 90 AL/MC units.",
    ],
    absorb: "At 30 months and about 3.5 move-ins a month, the lease-up assumption is already within the industry norm, but with local rents 40% below the model, a building priced like Florham Park would lease more slowly. Do not proceed on the Morris comp set.",
    next: ["Rate shop Mira Vie, The Bristal at Wayne, Sunrise of Wayne, and Sunrise of Mountain Lakes before any further work.", "Re-underwrite at a local Class A rent (about $8,200) to see whether the project still clears the 6.5% floor with a PILOT.", "Hold behind Florham Park; both sites would compete with the same Woodmont units."],
  },
  "NY-03": {
    status: "Marginal; partner role only", tone: "warn",
    lead: "Northern Westchester has a solid, mid-income 75+ base, but state data show its licensed AL beds are not full. Across the eight private-pay residences in the market, the DOH-reported census is about 72% of certified beds. In the base case, the project must capture about 31% of unmet demand (18% at a 12% need rate); the conservative case shows no unmet demand. The newest buildings lease well (Artis Briarcliff 98%, Artis Somers 92%, The Club at Briarcliff 81%), so the opportunity is product replacement, not unmet need.",
    findings: [
      "Cortlandt itself has no Class A AL. The model’s $9,680 is about 3% above the Class A median ($9,415), which comes from Briarcliff and Thornwood, 10–13 miles south.",
      "Weighted 65+ household income is about $97,000; Peekskill ($64,000) and Croton ($74,000) pull it down, while Yorktown, Briarcliff, and Chappaqua lift it.",
      "Benchmark at Mount Pleasant (114 units, opened November 2025) is the live comp: 46 residents seven months in. Benchmark was also the named operator for this site until July 2026, when the applicant told the town that Sunrise had replaced it.",
      "Certified beds overstate operating units (semi-private rooms, wings held offline), so true unit occupancy is higher than 72%. A NIC MAP pull would settle it; NIC MAP is not available to GCG today.",
    ],
    absorb: "The model’s 29-month lease-up (about 3.5 move-ins a month) is within the industry norm. The first seven months at Benchmark at Mount Pleasant (about 6.5 a month gross) show a new Class A building can lease faster than older stock, but its absorption comes partly from this market.",
    next: ["Stay in the partner or fee role (capital or GC to VS Construction and Sunrise) rather than act as sponsor.", "Ask Benchmark for Mount Pleasant’s lease-up curve and rate card.", "Confirm the Planning Board’s December 1, 2026, vote on the assisted living site plan."],
  },
  "CT-02": {
    status: "Supported for a life plan campus", tone: "go",
    lead: "The Trumbull market’s 75+ base is comparable to Florham Park’s, incomes are lower, and AL/MC penetration is moderate. The 90 AL/MC units must capture about 14% of unmet demand at a 10% need rate (10% at 12%), inside the lender band. The 103 IL units must capture about 13% of income-qualified IL demand. The base case holds, but the conservative case does not: it needs about 49% AL/MC capture, and lenders treat anything over 25% as a red flag. Connecticut capacities are estimated because the state publishes no machine-readable unit counts.",
    findings: [
      "Class A one-bedrooms start at a median of $8,100 (Sturges Ridge $11,560, Sunrise of Fairfield $8,100, Benchmark at Split Rock $7,450). The model’s $9,680 is about 20% above that median, the top of the 15–20% premium CBRE says new product needs. Studios start at $5,930–6,500, so the unit mix matters.",
      "Memory care studios start at $12,000 (Sunrise of Fairfield, care extra), $10,495 (Sturges Ridge), and $8,515 (Benchmark at Split Rock). The model’s $13,200 is about 26% above the middle one, so it holds only as an all-in rate with care included.",
      "65+ incomes vary widely: Easton ($202,000) and Southport ($133,000) at the top, north Bridgeport ($60,000) and south Stratford ($54,000) at the bottom. An entrance-fee campus draws on home equity, so median home values matter more than income here.",
      "No approved-but-unbuilt AL/MC pad was found in the market. The approved Rivers Edge program at this site is the only pipeline item; its five-year limit ran to about October 1, 2026, and no extension was found, so its validity still needs to be confirmed.",
    ],
    absorb: "For an entrance-fee campus, the test is presales, not monthly move-ins: 70% of IL units reserved with deposits before construction. The 24-month rental lease-up in the model (about 4 IL and 3.4 AL/MC a month) applies only if the campus is run as a rental, which does not clear the hurdle.",
    next: ["Confirm with Trumbull P&Z that the 4-1 approval, effective October 1, 2021, is still valid.", "Get unit counts for the 11 competitors from the Connecticut Department of Public Health (eLicense lookup) or a NIC MAP / CBRE study.", "Test presale depth with a nonprofit sponsor’s priority-list campaign."],
  },
  "NY-01": {
    status: "Demand supported; rent and Erickson are the risks", tone: "warn",
    lead: "Rye Brook sits in the wealthiest market of the five: weighted 65+ household income of about $115,000, with Purchase, Armonk, Scarsdale, and backcountry Greenwich well above that. The 85 AL units must capture about 8% of unmet demand, and the 126 IL units about 10% of IL demand. But licensed AL beds in the market report about 75% occupancy, recent openings have leased slowly, and Erickson’s proposed 834-unit campus in the same village would take most of the IL headroom.",
    findings: [
      "The model’s $11,550 AL rate is about 25% above the Class A median ($9,275), over the 15–20% band CBRE gives for new product. Only Sunrise of Scarsdale (formerly The Ambassador) lists higher, at $12,900 for a one-bedroom. Three of the five Class A prices are directory listings, so a rate shop decides this.",
      "Brightview Harrison opened in November 2024 and reported 71 of 99 beds filled in mid-2026, about 3.7 a month. High Point at Broadview (an LCS campus) reported 20 of 68 after about 16 months.",
      "If Erickson’s 834 units go ahead, IL capture in the high-propensity case rises from about 7% to about 12%, still workable, but the two campuses would presell to the same households at the same time.",
      "Sunrise is already the contract vendee at 900 King Street, so GCG’s path is fee development or GC with a nonprofit sponsor, not ownership.",
    ],
    absorb: "For an entrance-fee campus, the test is presales: 70% of IL reserved before construction. River’s Edge in Riverdale shows deep presale demand for a well-capitalized nonprofit sponsor in this region; the comparison is to the sponsor model, not to its numbers. The AL wing at $11,550 should be underwritten with a 30-month fill, not 24.",
    next: ["Track Erickson’s state environmental review (SEQRA); a denial or downsizing is the single biggest swing in this study.", "Rate shop Sunrise of Scarsdale, Brightview Harrison, and Waterstone, including IL monthly fees.", "Keep the role to fee development and GC unless a nonprofit sponsor signs."],
  },
};

export default async function MarketStudy({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const s = siteById(id);
  const m = (ms.studies as unknown as Record<string, Study>)[id];
  if (!s || !m) notFound();
  const r = READ[id];
  const A = ms.method;
  const u = s.uw;
  const mix = (u.lines as { care: string; units: number }[]).map((l) => `${l.units} ${l.care}`).join(" · ");
  const re = rentEvidence(id);
  const comps: [string, string, number | null, string][] = m.local_comps ?? re?.base.comps ?? [];
  const classA = comps.filter((c) => /Class A/.test(c[3]) && c[2]).map((c) => c[2] as number).sort((a, b) => a - b);
  const med = (v: number[]) => (v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2);
  const classAMed = re && !m.local_comps ? re.base.classA_median : classA.length ? med(classA) : null;
  const rentModel = m.rent_model ?? (u.lines as { care: string; monthly_rate: number }[]).find((l) => l.care === "AL")?.monthly_rate;
  const lo = !m.tract;
  const uncounted = m.not_counted.reduce((x, r) => x + Number(r[1]), 0);
  const pace = (m.almc_units * 0.91) / u.leaseup_months;
  const doh = m.supply.some((x: any) => x.census !== undefined && x.census !== null);
  const treat: Record<string, string> = { counted: "Counted", counted_part: "Counted (AL/MC share)", contingent: "Contingent: sensitivity", secondary: "Outside PMA: not counted", not_senior: "Not senior housing: not counted", subject: "This site" };
  return (
    <div className="memo">
      <div className="memo-bar no-print"><a href="/diligence#market-studies">← LP diligence</a><a href={`/sites/${id}`}>Site dossier</a><a className="btn" href={`/studies/GCG-${id}-market-study.pdf`} download>Download PDF</a></div>
      <article className="memo-page study">
        <header className="memo-head">
          <GcgLogo h={46} stacked />
          <div style={{ textAlign: "right" }}><div className="memo-eyebrow">Internal market study · Confidential</div><div className="xs">{longDate(ms.as_of)}, prices read {longDate(ev.rents_read)}{(pb.sites as any)[id]?.researched_at ? `, approvals checked ${longDate((pb.sites as any)[id].researched_at)}` : ""} · Site {id}</div></div>
        </header>
        <div className="study-flag">Prepared by Great Captain Group for its own underwriting. This is not a third-party market study or an appraisal, and it is not a substitute for a NIC MAP pull or a study commissioned from CBRE, JLL, or a similar firm.</div>
        <h1>Market Study: {s.municipality}</h1>
        <div className="memo-sub">{s.name} · {s.county} County, {s.state} · {u.units} units ({mix}) · {s.acres} acres</div>
        <div className={`memo-rec ic-${r.tone}`}><b>Finding: {r.status}.</b> {r.lead}</div>
        <div className="memo-kpis">
          <div><span>Age 75+ in the market area</span><b>{int(m.pop75)}</b></div>
          <div><span>Income-qualified 75+ households</span><b>{int(m.q75)}</b></div>
          <div><span>Competitive AL/MC units + pipeline</span><b>{int(m.existing)} + {int(m.pipeline_counted)}</b></div>
          <div><span>AL/MC capture · 10% (12%) need</span><b>{cap(m.base)} ({cap(m.hi)})</b></div>
          <div><span>Penetration with this project</span><b>{pct(m.penetration, 1)}</b></div>
          <div><span>Model AL rent vs. Class A median</span><b>${int(rentModel)} vs. {classAMed ? `$${int(classAMed)}` : "—"}</b></div>
        </div>

        <h2>1 · Primary Market Area (PMA)</h2>
        <p className="memo-note" style={{ marginTop: 0 }}><b>{m.pma_label}.</b> {m.pma_why}</p>
        <div className="memo-scroll"><table className="memo-t full"><thead><tr><th>Town</th><th className="num">Population counted</th><th className="num">75+ (est.)</th><th className="num">65+ household median income</th></tr></thead>
          <tbody>{m.towns.map((t: any) => <tr key={t.name}><td>{t.name}{t.frac < 1 ? <span className="xs muted"> ({Math.round(t.frac * 100)}%)</span> : null}</td><td className="num">{int(t.pop)}</td><td className="num">{int(t.pop75)}</td><td className="num">{t.med65 ? `$${int(t.med65)}` : "—"}{t.zips.length ? <span className="xs muted"> {t.zips.join(", ")}</span> : null}</td></tr>)}
            <tr className="tot"><td>PMA, town method</td><td className="num">{int(m.pma_pop)}</td><td className="num">{int(m.pma_pop75_town)}</td><td className="num">${int(m.med65_weighted)}</td></tr>
          </tbody></table></div>
        <p className="memo-note xs">Population: 2020 Census, rounded. 75+ by town is the county’s 75+ share applied to town population, which understates affluent suburbs. 65+ medians: ACS 2024 5-year by ZIP, weighted by estimated 75+ population.</p>

        <h2>2 · Age 75+ Demographics and Income Qualification</h2>
        <div className="memo-scroll"><table className="memo-t full"><tbody>
          <tr><td>Age 75+ in the PMA{m.tract ? " (tract-level ACS, 7-mile ring)" : ` (town method × ${A.cal.toFixed(2)} calibration)`}</td><td className="num"><b>{int(m.pop75)}</b></td></tr>
          {!m.tract && <tr><td className="muted">Conservative case: town method, uncalibrated</td><td className="num muted">{int(m.pma_pop75_town)}</td></tr>}
          <tr><td>75+ households ({A.hh_per_75} per person)</td><td className="num">{int(m.hh75)}</td></tr>
          <tr><td>Share of 65+ households with income ≥ $75,000 (≥ $100,000 · ≥ $150,000)</td><td className="num">{pct(m.share75k, 0)} ({pct(m.share100k, 0)} · {pct(m.share150k, 0)})</td></tr>
          <tr className="tot"><td>Income-qualified 75+ households (≥ $75,000, before home equity)</td><td className="num">{int(m.q75)}</td></tr>
          {m.il && <tr><td>IL-qualified 75+ households (≥ $100,000)</td><td className="num">{int(m.q100)}</td></tr>}
        </tbody></table></div>
        <p className="memo-note xs">{m.tract ? `Primary figures are tract-level ACS 2024 (B01001, B19037) within 7 miles. For the same area, the town method gives ${int(m.pma_pop75_town)} people 75+ and a ${pct(m.share75k_town, 0)} qualified share. The tract count is ${A.cal.toFixed(2)} times the town-method count, and that ratio calibrates the other four studies.` : `Census tract tables could not be pulled for this study. The town-method 75+ counts are therefore multiplied by ${A.cal.toFixed(2)}, the ratio of the tract count to the town-method count at Florham Park, where both are available. Income shares come from ZIP-level 65+ medians, converted with an income spread calibrated to Florham Park’s tract data. That spread reproduces Florham Park’s 61.9% share at $75,000 within half a point.`} An income of $75,000, combined with home equity, supports roughly $9,000–10,000 a month of AL for 4–5 years in markets with $550,000+ home values.</p>

        <div className="memo-keep">
        <h2>3 · Existing Competitive Supply</h2>
        <div className="memo-scroll"><table className="memo-t full"><thead><tr><th>Community</th><th>Town</th><th>Type</th><th className="num">Units / beds</th>{doh && <th className="num">Census</th>}<th className="num">Opened</th></tr></thead>
          <tbody>{m.supply.map((x: any) => <tr key={x.name}><td>{x.src ? <a href={x.src} target="_blank" rel="noreferrer">{x.name}</a> : x.name}</td><td>{x.town}</td><td>{x.type}</td><td className="num">{int(x.units)}{x.basis === "I" ? <span className="xs muted"> est.</span> : null}</td>{doh && <td className="num">{x.census ? `${x.census}${x.beds !== x.units ? ` of ${x.beds} beds` : ""} (${pct(x.census / x.beds, 0)})` : "—"}</td>}<td className="num">{x.opened ?? "—"}</td></tr>)}
            <tr className="tot"><td colSpan={3}>Existing competitive AL/MC</td><td className="num">{int(m.existing)}</td>{doh && <td className="num">{m.occupancy_doh ? pct(m.occupancy_doh, 0) : ""}</td>}<td></td></tr>
          </tbody></table></div>
        <p className="memo-note xs">Source: {m.supply_src_url ? <a href={m.supply_src_url} target="_blank" rel="noreferrer">{m.supply_src}</a> : m.supply_src}. “est.” marks GCG estimates where capacity is not published.{m.excluded.length ? ` Excluded as Medicaid beds that do not compete with private pay: ${m.excluded.map((e: any) => `${e[0]} (${e[1]})`).join("; ")}.` : ""}{doh ? " Census is the number of residents reported to DOH. Dividing it by certified beds understates unit occupancy, because certified beds exceed operating units." : ""}{m.not_counted_src && <> Also licensed in the towns counted in full above, but not in this table: {m.not_counted.map(([n, b]) => `${n} (${b})`).join("; ")}. That is {int(uncounted)} licensed beds in all (<a href={m.not_counted_src[1]} target="_blank" rel="noreferrer">{m.not_counted_src[0]}</a>). Their unit counts and private-pay shares are not confirmed.{m.not_counted_half.length > 0 && <> West Orange and Parsippany, each counted at half, have {m.not_counted_half.length === 7 ? "seven" : m.not_counted_half.length} more within 7 miles that are not in this table: {m.not_counted_half.map(([n, b]) => `${n} (${b})`).join("; ")}. That is {int(m.not_counted_half.reduce((x, r) => x + Number(r[1]), 0))} licensed beds.</>} If all their licensed beds were counted, the residences in the towns counted in full would leave no unmet demand{uncounted > m.hi.unmet ? `, even at a ${pct(A.need_hi, 0)}` : ` at a ${pct(A.need, 0)}`} need rate.</>}</p>
        </div>

        <h2>4 · Pipeline</h2>
        <div className="memo-scroll"><table className="memo-t full"><thead><tr><th>Project</th><th>Program</th><th className="num">Units</th><th className="num">Miles</th><th>Status</th><th>Treatment</th></tr></thead>
          <tbody>{m.pipeline.map((p: any) => <tr key={p.name}><td>{p.src ? <a href={p.src} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</td><td>{p.type}</td><td className="num">{int(p.units)}</td><td className="num">{p.treat === "subject" ? "—" : p.miles === null ? "in village" : p.miles.toFixed(1)}</td><td className="xs">{p.status}</td><td className="xs"><b>{treat[p.treat]}</b></td></tr>)}</tbody></table></div>
        {id === "NJ-04" || id === "NJ-10" ? <p className="memo-note xs">Woodmont Parsippany’s 80 AL/MC units are approved but unbuilt, so they are treated as contingent supply. Peapack Senior Living (CN July 2026) and Benchmark at Cedar Grove are tracked for both Morris County studies.</p> : null}

        <div className="memo-keep">
        <h2>5 · Demand, Penetration, and Capture</h2>
        <div className="memo-scroll"><table className="memo-t full"><thead><tr><th><span className="sr-only">Measure</span></th><th className="num">Base</th>{lo && <th className="num">Conservative</th>}</tr></thead><tbody>
          <tr><td>AL/MC demand at a {pct(A.need, 0)} need rate ÷ {pct(A.pma_share, 0)} PMA share</td><td className="num">{int(m.base.demand)}</td>{lo && <td className="num">{int(m.low.demand)}</td>}</tr>
          <tr><td>Less existing and counted pipeline</td><td className="num">−{int(m.existing + m.pipeline_counted)}</td>{lo && <td className="num">−{int(m.existing + m.pipeline_counted)}</td>}</tr>
          <tr className="tot"><td>Unmet AL/MC demand</td><td className="num">{int(m.base.unmet)}</td>{lo && <td className="num">{int(m.low.unmet)}</td>}</tr>
          <tr><td>Capture needed for {m.almc_units} AL/MC units, {pct(A.need, 0)} need</td><td className="num"><b>{cap(m.base)}</b></td>{lo && <td className="num">{cap(m.low)}</td>}</tr>
          <tr><td>Capture at a {pct(A.need_hi, 0)} need rate</td><td className="num">{cap(m.hi)}</td>{lo && <td className="num">{cap(m.low_hi)}</td>}</tr>
          {m.with_contingent && <tr><td>Capture if contingent supply is built (+{m.contingent} units)</td><td className="num">{cap(m.with_contingent)}</td>{lo && <td className="num">—</td>}</tr>}
          <tr><td>Penetration today (existing + pipeline ÷ qualified households)</td><td className="num">{pct(m.penetration_now, 1)}</td>{lo && <td className="num"></td>}</tr>
          <tr><td>Penetration with this project</td><td className="num">{pct(m.penetration, 1)}</td>{lo && <td className="num"></td>}</tr>
        </tbody></table></div>
        <p className="memo-note xs">Benchmarks: lenders want project capture under 10–15% for AL/MC and treat over 25% as a red flag; AL penetration of 6–10% of qualified households is typical of mature markets.{lo ? " The conservative case uses the uncalibrated town method." : " Demand uses tract-level ACS counts, so no calibrated range is needed."}</p>
        <div className="memo-scroll"><table className="memo-t full" style={{ marginTop: 8 }}><thead><tr><th>Need rate (share of qualified 75+ households needing AL/MC)</th>{Object.keys(m.grid).map((k) => <th key={k} className="num">{pct(Number(k), 0)}</th>)}</tr></thead>
          <tbody><tr><td>Capture, base supply</td>{Object.values(m.grid).map((g: any, i) => <td key={i} className="num">{cap(g.base)}</td>)}</tr>
            {m.with_contingent && <tr><td>Capture with contingent supply</td>{Object.values(m.grid).map((g: any, i) => <td key={i} className="num">{cap(g.contingent)}</td>)}</tr>}</tbody></table></div>
        </div>

        {m.il && <div className="memo-keep">
          <h2>6 · Independent Living Demand (Life Plan Campus)</h2>
          <div className="memo-scroll"><table className="memo-t full"><tbody>
            <tr><td>IL-qualified 75+ households (≥ $100,000 income, before home equity)</td><td className="num">{int(m.il.q100)}</td></tr>
            <tr><td>IL demand at {pct(A.il_propensity, 0)} ({pct(A.il_propensity_hi, 1)}) propensity ÷ {pct(A.il_pma_share, 0)} PMA share</td><td className="num">{int(m.il.base.demand)} ({int(m.il.hi.demand)})</td></tr>
            <tr><td>Less existing IL / CCRC units in the market (est.)</td><td className="num">−{int(m.il.supply)}</td></tr>
            <tr className="tot"><td>Capture needed for {m.il.units} IL units</td><td className="num">{cap(m.il.base)} ({cap(m.il.hi)})</td></tr>
            {m.il.with_pipeline && <tr><td>Capture if the {int(m.il.pipeline)}-unit contingent campus is built (high propensity)</td><td className="num">{cap(m.il.with_pipeline)}</td></tr>}
          </tbody></table></div>
          <p className="memo-note xs">IL supply: {m.il_supply.map((x: any) => `${x.name} ${int(x.units)}${x.basis === "I" ? " (est.)" : ""}`).join("; ")}. Lenders look for IL capture under 15–20%.</p>
        </div>}

        <div>
        <h2>{m.il ? "7" : "6"} · Rent Comparables</h2>
        <div className="memo-scroll"><table className="memo-t full"><thead><tr><th>Community</th><th>Town</th><th className="num">Listed AL from</th><th>Note</th></tr></thead>
          <tbody><tr className="tot"><td>This site (model, private-pay AL)</td><td>—</td><td className="num">${int(rentModel)}</td><td className="xs">{classAMed ? `${pct(rentModel / classAMed - 1, 0)} vs. Class A median` : ""}</td></tr>
            {comps.map((c) => <tr key={c[0]}><td>{c[0]}</td><td>{c[1]}</td><td className="num">{c[2] ? `$${int(c[2])}` : "n/p"}</td><td className="xs">{c[3]}</td></tr>)}</tbody></table></div>
        <p className="memo-note xs">{!m.local_comps && re?.base.basis ? `${re.base.basis} Not a rate shop.` : "Listed starting prices from public directories, before level-of-care fees ($1,000–3,500 a month); not a rate shop."} Sources: {(m.local_comps_src ?? re?.base.src ?? []).map((x: any, i: number) => <span key={x[1]}>{i ? "; " : ""}<a href={x[1]} target="_blank" rel="noreferrer">{x[0]}</a></span>)}.{id === "NJ-10" ? ` The Morris County Class A set used by the model (one-bedroom median $${int(re?.base.classA_median ?? 0)}) is in the Florham Park study.` : ""}</p>
        </div>

        <h2>{m.il ? "8" : "7"} · Absorption</h2>
        <p className="memo-note" style={{ marginTop: 0 }}>{r.absorb} Implied pace for the {m.il ? (s.uw.lines as { care: string }[]).some((l) => l.care === "MC") ? "AL/MC wing" : "AL wing" : "AL/MC building"}: about {pace.toFixed(1)} net move-ins a month to {pct(0.91, 0)} occupancy in {u.leaseup_months} months.</p>

        <div className="memo-keep">
        <h2>{m.il ? "9" : "8"} · Findings and Next Steps</h2>
        <ul>{r.findings.map((f) => <li key={f.slice(0, 40)}>{f}</li>)}</ul>
        <ol style={{ marginTop: 6 }}>{r.next.map((n) => <li key={n}>{n}</li>)}</ol>
        </div>

        <h2>Method, Sources, and Limits</h2>
        <p className="memo-note xs" style={{ marginTop: 0 }}>Demand follows the standard AL/MC method: income-qualified 75+ households × share needing help with daily living ÷ share of move-ins from the PMA, less existing and pipeline competitive units (see the <a href="/method">Method page</a>). National context: NIC MAP reports senior housing occupancy above 90% in Q3 2026 and the fewest units under construction since 2012; CBRE’s H2 2026 survey (December 17, 2026) puts Class A AL cap rates at 6.5%, and its H1 2026 survey says new development needs rents 15–20% above market. <b>NIC MAP PMA data (property-level occupancy, rents, and pipeline) is not available to GCG</b>; the occupancy figures in these studies come from New York State DOH filings where they exist. CoStar was not used. Census API access was not available, so 75+ counts outside Florham Park are estimates calibrated to Florham Park’s tract data. Every figure marked “est.” should be replaced by a NIC MAP pull or a third-party study before LOI. {NOT_AFFILIATED.replace(/\.$/, "")}; RiverSpring is referenced only as the inspiration for the program.</p>
        <footer className="memo-foot"><span>{GCG.name} · Internal market study for screening, not a third-party study, appraisal, offer, or investment advice. Site dossier: senior-living-pipeline-1cia.vercel.app/sites/{id} · IC memo: /memos/GCG-{id}-IC-memo.pdf</span></footer>
      </article>
    </div>
  );
}
