import type { Metadata } from "next";
import ev from "@/data/lp-evidence.json";
import icFlags from "@/data/ic-flags.json";
import RentComps from "@/components/RentComps";
import { shortlist, markets, assumptions, sites, onHold } from "@/lib/data";
import { capitalPlan } from "@/lib/capital";
import { structuring, recLabel } from "@/lib/structuring";
import { waterfall, WF } from "@/lib/waterfall";
import { pct, usdM, mult, int, dates, longDate } from "@/lib/format";
import studies from "@/data/market-studies.json";

export const metadata: Metadata = { title: "LP diligence", description: "The questions an institutional LP will ask, the public evidence behind each answer, and what still needs GCG's action." };

type Ctl = { owner: string; status: string; path: string; assessed?: string; src: [string, string][] };
type Rdv = { status: string; text: string; src: [string, string][] };

const Src = ({ s }: { s: [string, string][] }) => <>{s.map((x, i) => <span key={x[0]}>{i ? "; " : ""}{x[1] ? <a href={x[1]} target="_blank" rel="noopener">{x[0]}</a> : x[0]}</span>)}</>;

export default function Diligence() {
  const control = ev.control as unknown as Record<string, Ctl>;
  const rdv = ev.redevelopment as unknown as Record<string, Rdv>;
  const flags = icFlags as Record<string, { label: string }>;
  const rentIds = Object.keys(ev.rents).filter((k) => !k.startsWith("_"));
  const cush = shortlist.map((s) => {
    const r = structuring(s, markets, assumptions);
    const p = capitalPlan(s, assumptions);
    const w = p.struct === "Entrance fee" ? null : waterfall(p.levCF);
    if (!r) return { s, r: null, p, w, best: null };
    const best = r.opts.filter((o) => o.available && o.key !== "fee").sort((a, b) => b.down.profit - a.down.profit)[0];
    return { s, r, p, w, best };
  });
  const score: [string, "Closed" | "Partly closed" | "Needs GCG", string, string][] = [
    ["Are the rents real?", "Partly closed", "Public comp set for every shortlist market. Florham Park and Whippany are supported on one-bedrooms, not studios (operators' prices, Dec 24, 2026); Montville matches the Morris set, but listed rents in its own market are far lower (see its market study); Cortlandt was cut to about 3% above the Class A median; Trumbull was cut and now sits about 20% above it; Poughkeepsie was cut 14% and dropped to Pass.", "#rents"],
    ["Is the cost realistic?", "Partly closed", "Six public NJ/NY cost comps. Comps show about 969 SF a unit (Benchmark East Brunswick, the Cortlandt site plan); the model was raised from 828 to about 900 SF a unit on the AL/MC mix (AL 950, MC 800), adding about 8% to all-in cost. A Florham Park GC budget is ready to price.", "#costs"],
    ["Do you control the land?", "Partly closed", "Great Captain Group (GCG) develops the land, which it plans to buy and own outright in fee simple. These are acquisitions, not ground leases or JVs. This section gives the owner of record, deal status, and an acquisition path for each site. No site is under contract, LOI, or option yet.", "#control"],
    ["Is the NJ PILOT real?", "Partly closed", "Florham Park (Ord. 26-03, March 11, 2026) and Montville (Ord. 2026-19, June 23, 2026) have adopted redevelopment plans, so a PILOT is legally possible at both. AL/MC needs a plan amendment at Montville and likely at Florham Park, and no PILOT was found for either. Whippany's approval is for a non-senior plan.", "#redevelopment"],
    ["What if it goes wrong?", "Closed", "Every rental site is tested against each shock, alone and combined, and shown with the structure that keeps it at breakeven and the cushion that is left.", "#cushion"],
    ["What do LPs actually net?", "Partly closed", `Illustrative waterfall: ${pct(WF.pref, 0)} preferred return, then ${Math.round(WF.lpSplit * 100)}/${Math.round((1 - WF.lpSplit) * 100)}. GCG to set final terms.`, "#waterfall"],
    ["Who operates it?", "Needs GCG", "A lead operator is named for each site, with draft outreach letters and term-sheet outlines (internal). None is signed.", "#operators"],
    ["Is there a pipeline behind Florham Park?", "Partly closed", "Every other site was re-run on the tougher assumptions, and none clears with acceptable approval odds. Two new Morris and Somerset pads with approvals in hand (Woodmont Parsippany, Peapack) are partner targets.", "#pipeline"],
    ["Is there a market study?", "Partly closed", "GCG internal market studies for all five active shortlist sites (PMA, 75+ demand, supply, pipeline, capture, rents, and absorption), as PDFs below. They are internal, not third-party: a NIC MAP pull or a commissioned study confirms them before LOI.", "#market-studies"],
  ];
  const tone = { "Closed": "go", "Partly closed": "warn", "Needs GCG": "bad" } as const;
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><div>
          <div className="eyebrow">LP diligence</div><h1 className="page-h1">The Questions an LP Will Ask, Answered with Evidence</h1>
          <p>Each answer cites public sources pulled {longDate(ev.as_of)}, with operators&apos; prices read {longDate(ev.rents_read)}, and the Florham Park, Montville, Cortlandt, Rye Brook, and Trumbull town records read December 28, 2026. Where the evidence disagreed with the model, the model changed. The items marked &quot;Needs GCG&quot; call for action by GCG rather than more research.</p>
        </div></div>

        <div className="card" style={{ marginBottom: 18 }}><div className="table-wrap"><table className="t stack">
          <thead><tr><th>LP question</th><th>Status</th><th>What we did</th></tr></thead>
          <tbody>{score.map(([q, st, t, h]) => (
            <tr key={q}><td style={{ minWidth: 170 }}><a href={h}><b>{q}</b></a></td><td><span className={`ic-chip ic-${tone[st]}`}>{st}</span></td><td data-th="What we did" className="small">{t}</td></tr>))}</tbody>
        </table></div></div>

        <h2 id="rents" className="anchor as-h3">1 · Rents</h2>
        <div className="grid" style={{ gap: 18, gridTemplateColumns: "minmax(0, 1fr)", marginBottom: 24 }}>
          {rentIds.filter((k) => !(ev.rents as Record<string, { same_as?: string }>)[k].same_as).map((k) => (
            <div key={k}><div className="small" style={{ marginBottom: 6 }}><b>{sites.find((x) => x.id === k)?.municipality}</b> ({k}){k === "NJ-04" ? ", also the comp set for Whippany and Montville" : ""}</div><RentComps id={k} /></div>))}
        </div>

        <h2 id="costs" className="anchor as-h3">2 · Construction Cost</h2>
        <div className="card" style={{ marginBottom: 12 }}><div className="table-wrap"><table className="t">
          <thead><tr><th>Project</th><th>Program</th><th>Public figure</th><th className="num">$ / unit</th><th className="num">SF / unit</th><th>Source</th></tr></thead>
          <tbody>{(ev.costs.comps as (string | number | null)[][]).map((c) => (
            <tr key={String(c[0])}><td>{c[0]}</td><td className="small">{c[1]}</td><td className="small">{c[2]}</td><td className="num">{c[3] ? `$${int(Math.round(Number(c[3]) / 1000))}K` : "—"}</td><td className="num">{c[4] ?? "—"}</td><td className="xs"><a href={String(c[6])} target="_blank" rel="noopener">{c[5]}</a></td></tr>))}
            {shortlist.filter((s) => s.uw.prototype?.startsWith("C")).slice(0, 1).map((s) => (
              <tr key="model" className="row-base"><td><b>GCG model, 114-unit AL/MC pad</b></td><td className="small">78 AL / 36 MC</td><td className="small">All-in incl. land, reserves</td><td className="num"><b>${int(Math.round(s.uw.total_cost / s.uw.units / 1000))}K</b></td><td className="num"><b>{Math.round(s.uw.gsf / s.uw.units)}</b></td><td className="xs">This site</td></tr>))}
          </tbody>
        </table></div></div>
        <p className="small">{ev.costs.verdict} Hard-cost benchmarks: {ev.costs.psf.map((p) => `${p[0]} ${p[1]} (${p[2]})`).join("; ")} (<a href={ev.costs.psf_src} target="_blank" rel="noopener">Senior Housing News</a>).</p>
        <p className="small" style={{ marginBottom: 24 }}><a className="btn" href="/models/GCG-NJ-04-GC-budget.xlsx" download>Florham Park GC budget outline (.xlsx)</a> CSI-division budget from the model, with blank columns for a GC to price.</p>

        <h2 id="control" className="anchor as-h3">3 · Site Control</h2>
        <p className="small" style={{ marginTop: 0 }}>GCG develops the land, which it plans to buy and own outright in fee simple. These are acquisitions, not ground leases or JVs. The model carries land as a purchase price at closing, and max land is the most GCG can pay and still clear the floor. No site is under contract, LOI, or option yet.</p>
        <div className="card" style={{ marginBottom: 24 }}><div className="table-wrap"><table className="t stack">
          <thead><tr><th>Site</th><th>Owner of record</th><th>Status</th><th>Acquisition path</th></tr></thead>
          <tbody>{Object.entries(control).map(([id, c]) => { const s = sites.find((x) => x.id === id)!; return (
            <tr key={id}><td style={{ minWidth: 130 }}><a href={`/sites/${id}`} className="site-name">{s.municipality}</a><div className="xs muted">{id}{flags[id] ? ` · ${flags[id].label}` : ""}</div></td><td data-th="Owner of record" className="small">{c.owner}</td><td data-th="Status" className="small">{c.status}<div className="xs muted"><Src s={c.src} /></div></td><td data-th="Acquisition path" className="small">{c.path}</td></tr>); })}</tbody>
        </table></div></div>

        <h2 id="redevelopment" className="anchor as-h3">4 · NJ Redevelopment and PILOT Status</h2>
        <div className="card" style={{ marginBottom: 24 }}><div className="table-wrap"><table className="t stack">
          <thead><tr><th>Site</th><th>Status</th><th>Evidence</th></tr></thead>
          <tbody>{Object.entries(rdv).map(([id, r]) => (
            <tr key={id}><td><a href={`/sites/${id}`} className="site-name">{sites.find((x) => x.id === id)?.municipality}</a></td><td><span className={`ic-chip ic-${r.status === "Designated" ? "go" : r.status === "Not found" ? "bad" : "warn"}`}>{r.status}</span></td><td data-th="Evidence" className="small">{r.text}<div className="xs muted"><Src s={r.src} /></div></td></tr>))}</tbody>
        </table></div></div>

        <h2 id="cushion" className="anchor as-h3">5 · Downside Cushion</h2>
        <div className="card" style={{ marginBottom: 12 }}><div className="table-wrap"><table className="t stack">
          <thead><tr><th>Site</th><th>Structure</th><th className="num">Downside profit</th><th className="num">Cushion, % of cost</th><th>What would raise it</th></tr></thead>
          <tbody>{cush.map(({ s, r, best, p }) => (
            <tr key={s.id}><td><a href={`/sites/${s.id}#structuring`} className="site-name">{s.municipality}</a></td>
              <td data-th="Structure" className="small">{r ? recLabel(r, onHold(s)) : "Entrance-fee campus"}</td>
              <td data-th="Downside profit" className="num">{r ? usdM(r.rec.sponsorProfitDown, 1) : "n/m"}{r?.rec.key === "fee" && <div className="xs muted">GCG fee</div>}</td>
              <td data-th="Cushion, % of cost" className="num">{r && r.rec.key !== "fee" ? pct(r.rec.down.profit / r.rec.down.total, 1) : "n/m"}</td>
              <td data-th="What would raise it" className="small">{!r ? `Judged on fee coverage (${Math.round(s.uw.entrance_fee.coverage * 100)}%) and presales; it needs a nonprofit sponsor and 70% presales before construction.` : best && best.key !== r.rec.key && best.down.profit >= r.rec.down.profit + 50_000 ? `${best.label}: ${usdM(best.down.profit, 2)} downside profit, against ${usdM(r.rec.down.profit, 2)} as recommended. ${best.availability || ""}` : "Already the strongest available structure; a lower land basis and a rent premium confirmed by a rate shop are the remaining levers."}</td></tr>))}</tbody>
        </table></div></div>
        <p className="small" style={{ marginBottom: 24 }}>Florham Park&apos;s cushion with a GMP alone is thin. The redevelopment plan adopted March 11, 2026, makes a PILOT possible, which is the cheapest way to widen it.</p>

        <h2 id="waterfall" className="anchor as-h3">6 · What LPs Net</h2>
        <div className="card" style={{ marginBottom: 12 }}><div className="table-wrap"><table className="t">
          <thead><tr><th>Site</th><th className="num">Project levered IRR</th><th className="num">LP net IRR</th><th className="num">LP multiple</th><th className="num">GP IRR</th><th className="num">GP promote</th></tr></thead>
          <tbody>{cush.map(({ s, p, w }) => (
            <tr key={s.id}><td><a href={`/sites/${s.id}#capital`} className="site-name">{s.municipality}</a>{onHold(s) && <span className="xs muted"> · on hold</span>}</td>
              {w ? <><td className="num">{pct(p.irrLevered, 1)}</td><td className="num"><b>{pct(w.lpIrr, 1)}</b></td><td className="num">{mult(w.lpMultiple)}</td><td className="num">{pct(w.gpIrr, 1)}</td><td className="num">{usdM(w.promote, 2)}</td></>
                : <td colSpan={5} className="small muted">Entrance-fee campus: returns depend on sponsor structure (see dossier)</td>}</tr>))}</tbody>
        </table></div></div>
        <p className="small" style={{ marginBottom: 24 }}>Illustrative terms: LP {pct(WF.lpShare, 0)} / GP {pct(1 - WF.lpShare, 0)} of equity, pari passu; {pct(WF.pref, 0)} compounding preferred return; then {Math.round(WF.lpSplit * 100)}% LP / {Math.round((1 - WF.lpSplit) * 100)}% GP. Base case, sale at stabilization. GCG sets the final terms.</p>

        <h2 id="operators" className="anchor as-h3">7 · Operators</h2>
        <p className="small" style={{ marginBottom: 24 }}>The lead operator for each site is on the <a href="/operators">Operators</a> page. Draft outreach letters and term-sheet outlines for B2K Development (formerly Engel Burman), Benchmark / National Development, Sunrise, and LCS are prepared for GCG (internal, not published). None is signed.</p>

        <h2 id="pipeline" className="anchor as-h3">8 · What Sits Behind the Anchor Deal</h2>
        <p className="small">{dates(ev.rescreen._note)}</p>
        <div className="card" style={{ marginBottom: 12 }}><div className="table-wrap"><table className="t stack">
          <thead><tr><th>Watch site</th><th className="num">YOC fully taxed</th><th className="num hide-sm">With PILOT</th><th className="num hide-sm">Approval</th><th>Why it stays on Watch</th></tr></thead>
          <tbody>{(ev.rescreen.rows as string[][]).map((r) => { const w = sites.find((x) => x.id === r[0])!; return (
            <tr key={r[0]}><td style={{ minWidth: 120 }}><a href={`/sites/${r[0]}`} className="site-name">{r[1]}</a><div className="xs muted">{r[0]}</div></td><td data-th="YOC fully taxed" className="num">{pct(w.uw.yoc)}</td><td data-th="With PILOT" className="num hide-sm">{pct(w.uw.yoc_by_tax_structure.pilot)}</td><td data-th="Approval" className="num hide-sm">{w.scores.approval}</td><td data-th="Why it stays on Watch" className="small">{r[2]}</td></tr>); })}</tbody>
        </table></div></div>
        <p className="small">{dates(ev.candidates._note)}</p>
        <div className="card" style={{ marginBottom: 24 }}><div className="table-wrap"><table className="t stack">
          <thead><tr><th>New candidate</th><th>Program and status</th><th>Fit</th><th>GCG&apos;s way in</th></tr></thead>
          <tbody>{(ev.candidates.rows as { name: string; place: string; program: string; status: string; fit: string; route: string; tone: string; src: [string, string][] }[]).map((c) => (
            <tr key={c.name}><td style={{ minWidth: 150 }}><b>{c.name}</b><div className="xs muted">{c.place}</div><span className={`ic-chip ic-${c.tone}`} style={{ marginTop: 4 }}>{c.tone === "go" ? "Pursue as partner" : "Comp only"}</span></td>
              <td data-th="Program and status" className="small">{c.program}. {c.status}<div className="xs muted"><Src s={c.src} /></div></td><td data-th="Fit" className="small">{c.fit}</td><td data-th="GCG&apos;s way in" className="small">{c.route}</td></tr>))}</tbody>
        </table></div></div>

        <p className="small" style={{ marginTop: -12, marginBottom: 24 }}>{ev.candidates.screened_out} <span className="xs muted"><Src s={ev.candidates.screened_src as [string, string][]} /></span></p>

        <h2 id="market-studies" className="anchor as-h3">9 · Market Studies</h2>
        <p className="small">GCG&apos;s own market study for each active shortlist site, prepared {longDate(studies.as_of)}: primary market area, age 75+ demographics and income-qualified demand, existing and pipeline supply (Woodmont Parsippany as contingent supply; Peapack and Benchmark Cedar Grove tracked), penetration and capture, rent comps, and absorption. <b>Internal studies, not third-party studies.</b> NIC MAP data is not available to GCG, so New York occupancy comes from state DOH filings and several Connecticut and New Jersey capacities are estimates. Whippany is on hold and has no study.</p>
        <div className="card" style={{ marginBottom: 24 }}><div className="table-wrap"><table className="t">
          <thead><tr><th>Site</th><th className="num">75+ qualified households</th><th className="num">AL/MC capture, 10% need</th><th className="num hide-sm">Penetration with project</th><th><span className="sr-only">Study</span></th></tr></thead>
          <tbody>{(studies.order as string[]).map((id) => { const m = (studies.studies as Record<string, { q75: number; base: { capture: number | null }; penetration: number }>)[id]; const s = sites.find((x) => x.id === id)!; return (
            <tr key={id}><td><a href={`/study/${id}`} className="site-name">{s.municipality}</a><div className="xs muted">{id}</div></td><td className="num">{int(m.q75)}</td><td className="num">{m.base.capture === null ? "none unmet" : pct(m.base.capture, 0)}</td><td className="num hide-sm">{pct(m.penetration, 1)}</td>
              <td className="small"><a href={`/studies/GCG-${id}-market-study.pdf`} download>PDF</a> · <a href={`/study/${id}`}>View</a></td></tr>); })}</tbody>
        </table></div></div>

        <h2 id="gaps" className="anchor as-h3">10 · Still Open, and Who Closes It</h2>
        <div className="card card-pad"><ul className="list-clean small">
          <li><b>NIC MAP pull or third-party market study</b> to confirm GCG&apos;s internal studies, starting with Florham Park: property-level occupancy, rents, and pipeline. <span className="muted">GCG: buy or commission.</span></li>
          <li><b>GC pricing</b> of the Florham Park budget by KBE or IMC: replaces the model hard cost. <span className="muted">GCG: send the budget outline.</span></li>
          <li><b>Site control:</b> LOI, then a fee-simple purchase contract or option, with Garden Homes (Florham Park) and Diversified (Montville). <span className="muted">GCG.</span></li>
          <li><b>Plan amendments and PILOT conversations:</b> Florham Park redevelopment counsel, Montville administrator. First, get the adopted Florham Park plan from the Borough Clerk and read its permitted uses. <span className="muted">GCG or land-use counsel.</span></li>
          <li><b>Operator LOIs:</b> letters are drafted. <span className="muted">GCG: send.</span></li>
          <li><b>Fund terms:</b> pref, promote, fees, and GP commitment. <span className="muted">GCG.</span></li>
          <li><b>Partner calls:</b> Woodmont (Parsippany approval) and Peapack Senior Living (CN in hand) as JV, equity, or GC targets. <span className="muted">GCG.</span></li>
          <li><b>Track record:</b> GCG&apos;s senior-housing or comparable ground-up history for the LP deck. <span className="muted">GCG.</span></li>
        </ul></div>
      </div>
    </section>
  );
}
