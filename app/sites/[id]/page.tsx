import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteMap from "@/components/SiteMap";
import SubNav from "@/components/SubNav";
import WhatIf from "@/components/WhatIf";
import Massing3D from "@/components/Massing3D";
import PrintButton from "@/components/PrintButton";
import Diligence from "@/components/Diligence";
import CapitalDeployment from "@/components/CapitalDeployment";
import Downside from "@/components/Downside";
import Structuring from "@/components/Structuring";
import RentComps, { rentEvidence } from "@/components/RentComps";
import EntitlementDossier from "@/components/EntitlementDossier";
import ApprovalPlaybook from "@/components/ApprovalPlaybook";
import ModelDownload from "@/components/ModelDownload";
import { gcFor } from "@/lib/contractors";
import Absorption, { absorptionFor } from "@/components/Absorption";
import icFlags from "@/data/ic-flags.json";
import ops from "@/data/operators.json";
import { playbook } from "@/lib/playbook";
import { capitalPlan } from "@/lib/capital";
import { VerdictChip, I, NV, Bar, SectionHead, Evidence } from "@/components/ui";
import { onHold, sites, siteById, marketOf, markets, assumptions, comps, HURDLE, TARGET, VERDICT_COLOR, STATE_NAME, breakevenLine, trackOf, isShortlist } from "@/lib/data";
import { pct, bps, usdM, usdK, usd, int, mult, unmarked } from "@/lib/format";
import { inHighlands } from "@/lib/entitlement";

export function generateStaticParams() {
  return sites.map((s) => ({ id: s.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const s = siteById(id);
  return s ? { title: `${s.name}, ${s.municipality}`, description: `${s.verdict}: ${s.verdict_reason}. YOC ${(s.uw.yoc * 100).toFixed(2)}% fully taxed.` } : {};
}

const COST_COLORS = ["#0f1d33", "#4A5668", "#1F4E8C", "#a9beda", "#8A5A33", "#d9bf82", "#B08D3F", "#A3282C"];

function Hbar({ items, max, hurdle, target }: { items: { label: string; v: number; note?: string }[]; max: number; hurdle: number; target?: number }) {
  const x = (v: number) => `${Math.max(0, Math.min(1, v / max)) * 100}%`;
  return (
    <div className="grid" style={{ gap: 12 }}>
      {items.map((it) => (
        <div key={it.label}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
            <span>{it.label}{it.note && <span className="muted xs"> · {it.note}</span>}</span>
            <b className="tnum" style={{ color: it.v >= hurdle ? "var(--pursue)" : "var(--danger)" }}>{pct(it.v)}</b>
          </div>
          <div style={{ position: "relative", height: 14, background: "#ececec", borderRadius: 4 }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: x(it.v), background: it.v >= hurdle ? "#1f4e8c" : "#A3A3A3", borderRadius: 4 }} />
            <div title={`${pct(hurdle, 1)} floor`} style={{ position: "absolute", left: x(hurdle), top: -3, bottom: -3, borderLeft: "2px dashed #A3282C" }} />
            {target && <div title={`${pct(target, 1)} target`} style={{ position: "absolute", left: x(target), top: -3, bottom: -3, borderLeft: "2px dashed #B08D3F" }} />}
          </div>
        </div>
      ))}
      <div className="xs muted"><span style={{ borderLeft: "2px dashed #A3282C", paddingLeft: 6 }}>{pct(hurdle, 1)} floor</span>{target && <span style={{ borderLeft: "2px dashed #B08D3F", paddingLeft: 6, marginLeft: 14 }}>{pct(target, 1)} target</span>}</div>
    </div>
  );
}

export default async function SitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = siteById(id);
  if (!s) notFound();
  const u = s.uw;
  const m = marketOf(s);
  const r = s.research || {};
  const reg = s.regulatory || {};
  const ef = u.entrance_fee;
  const a = assumptions;
  const idx = sites.findIndex((x) => x.id === s.id);
  const ordered = [...sites].sort((x, y) => x.rank - y.rank);
  const pos = ordered.findIndex((x) => x.id === s.id);
  const prev = ordered[pos - 1], next = ordered[pos + 1];
  void idx;

  const costItems = [
    { k: "Hard cost", v: u.hard, basis: `$${a.hard_cost_psf}/SF × ${int(u.gsf)} GSF × county cost index` },
    { k: "Site work", v: u.site_work, basis: `$${int(a.site_work_per_acre)}/acre × typical acres` },
    { k: "FF&E", v: u.ffe, basis: `$${int(a.ffe_per_unit)}/unit` },
    { k: "Soft cost", v: u.soft, basis: `${pct(a.soft_cost_pct, 0)} of hard + site` },
    { k: "Construction carry", v: u.carry, basis: `${pct(a.construction_interest_pct_of_cost, 1)} of pre-land cost` },
    { k: "Lease-up deficit", v: u.leaseup, basis: `${pct(a.leaseup.deficit_share_of_noi, 0)} of stabilized NOI over a ${u.leaseup_months}-month lease-up` },
    { k: "Contingency", v: u.contingency, basis: `${pct(a.contingency_pct, 0)} of hard + site` },
    { k: "Land", v: u.land_cost, basis: `Basis: ${u.land_cost_basis}` },
  ];
  const acresUsed = String(u.prototype).endsWith("*")
    ? Math.min(Number(s.acres), a.prototypes[String(u.prototype).replace("*", "")].site_acres_typ * 1.5)
    : a.prototypes[String(u.prototype).replace("*", "")]?.site_acres_typ;
  const mix = u.lines as { care: string; units: number; monthly_rate: number; revenue: number; opex: number }[];
  const ilUnits = mix.find((l) => l.care === "IL")?.units || 0;
  const staff = Math.round(u.units * 0.35);
  const parking = Math.round(ilUnits * 1.0 + (u.units - ilUnits) * 0.25 + staff * 0.5);
  const stateComps = comps.filter((c) => c.town.includes(` ${s.state}`) || c.town.endsWith(s.state));

  const risks: { t: string; d: string }[] = [];
  if (s.opposition_risk) risks.push({ t: `Opposition: ${s.opposition_risk}`, d: s.approval_case ? `${s.approval_case}.` : "" });
  if (u.breakeven_rent_ratio > 0.95) risks.push({ t: "Thin rent cushion", d: breakevenLine(s) });
  if (!/Verified|\(V\)/.test(r.sewer_water || "")) risks.push({ t: "Utilities unverified", d: `Sewer and water: ${unmarked(r.sewer_water) || "not yet verified"}. Will-serve letters are needed.` });
  if (s.state === "NJ") risks.push({ t: "NJ Medicaid set-aside", d: "The expedited certificate of need (CN) requires 10% of AL residents to be on Medicaid within 3 years, held permanently. This is already priced into AL rates." });
  if (inHighlands(s)) risks.push({ t: "NJ Highlands", d: "The town is in the Highlands Region; Highlands Act review may limit disturbance and septic density." });
  // read from this site's own record, not its source links; Simsbury's appeal is over the McLean campus, a separate property
  if (s.id === "NJ-12") risks.push({ t: "Active litigation", d: "The Zoning Board denied the project and a builder's remedy suit is pending; nothing is approved until it settles." });
  else if (s.id !== "CT-05" && /litigation|appeal|lawsuit/i.test(`${s.entitlement_status} ${s.approval_case}`)) risks.push({ t: "Litigation history", d: "Prior appeal or litigation noted in the record; confirm it is resolved and the approval vested." });
  if (u.land_cost_basis === "market comp/unit") risks.push({ t: "Land basis is a market comp", d: "No ask or estimate on file; the land cost is the county comp per unit. Price discovery is the first diligence step." });
  if (s.kills?.length) risks.push({ t: "Gate failure", d: `${s.kills.join("; ")}.` });
  const programRisks = [
    "Calibrated rent, tax, and land indices [I]: confirm with NIC MAP, rate shops, and an assessor letter.",
    `Lease-up pace: ${u.leaseup_months} months to stabilization at industry-norm move-ins (AL/MC 2.5–3.5, IL 4–5 a month); the operating deficit is funded in the budget. A slower fill erodes equity returns and adds reserve.`,
    `Exit-cap spread: Class A AL trades near ${pct(a.exit_cap)} (CBRE H2 2026) and our Northeast research range is 6.75–7.25% [I]; the development spread depends on clearing the ${pct(TARGET, 1)} yield-on-cost target.`,
    "Labor and agency cost in AL/MC operations; margin assumptions are operator-dependent.",
  ];

  const fit = (ops.fit as Record<string, { first: string; second: string; why: string; watch: string }>)[s.id];
  const gcr = gcFor(s);
  const flag = (icFlags as Record<string, { tone: string; label: string; text: string; href: string }>)[s.id];
  const hasAbs = !!absorptionFor(s.id);
  const partners = ops.partners.filter((p) => p.sites.includes(s.id));
  const sub = [
    ["snapshot", "Snapshot"], ["location", "Site & surroundings"], ["massing", "3D massing"], ["entitlement", "Entitlement"], ["playbook", "Approval playbook"], ["market", "Market & need"], ["program", "Program"],
    ["proforma", "Pro forma"], ["tax", "Tax structure"], ["stress", "Stress"], ...(ef ? [["fees", "Entrance fees"]] : []),
    ["whatif", "What-if"], ["capital", "Capital deployment"], ["model", "Excel model"], ...(fit ? [["operators", "Operator partners"]] : []), ["builder", "General contractor"], ["risks", "Risks"], ["diligence", "Diligence"], ["sources", "Sources"],
  ];
  const cp = capitalPlan(s, assumptions), pilot = cp.struct === "PILOT";
  const pbk = playbook(s, assumptions);
  let n = 0;
  const N = () => String(++n).padStart(2, "0");

  return (
    <>
      <section className="site-hero">
        <div className="wrap">
          <div className="crumbs"><a href="/">Pipeline</a> / <a href="/#pipeline">{STATE_NAME[s.state]}</a> / {s.id}</div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
            <VerdictChip v={s.verdict} hold={onHold(s)} />
            <span className="small meta">Rank #{s.rank} of {sites.length}{isShortlist(s) ? " · Shortlist" : ""} · {trackOf(s)}</span>
            <span className="hero-actions"><a className="btn btn-xl no-print" href={`/models/GCG-${s.id}-proforma.xlsx`} download>Download Excel model</a>{isShortlist(s) && <a className="btn no-print" href={`/memos/GCG-${s.id}-IC-memo.pdf`} download>IC memo PDF</a>}{s.id === "NJ-04" && <a className="btn no-print" href="/anchor">Anchor-deal package</a>}<a className="btn no-print hide-sm" href="#model">What is in it</a><PrintButton /></span>
          </div>
          <h1>{s.name}</h1>
          <div className="sub">{s.municipality} · {s.county} County, {STATE_NAME[s.state]} · {s.acres} acres · {s.drive_min_midtown} min to Midtown</div>
          <div className="verdict-bar">
            <div>
              <div className="label">Verdict</div>
              <div className="big reason">{s.verdict_reason}</div>
              <div className="cap">Next step: <b>{s.next_step}</b></div>
            </div>
            <div><div className="label">YOC · taxed</div><div className={`big ${u.yoc >= HURDLE ? "good" : "bad"}`}>{pct(u.yoc)}</div><div className="cap">PILOT {pct(u.yoc_by_tax_structure.pilot)}</div></div>
            <div><div className="label">Max land @ {pct(HURDLE, 1)}</div><div className="big">{usdM(u.max_land)}</div><div className="cap">vs. {usdM(u.land_cost)} basis</div></div>
            <div><div className="label">Composite</div><div className="big">{s.scores.total}</div><div className="cap">A {s.scores.approval} · R {s.scores.rent_support} · N {s.scores.need} · Y {s.scores.yield}</div></div>
            <div><div className="label">Program</div><div className="big">{u.units} units</div><div className="cap">{u.prototype_name}</div></div>
          </div>
          {flag && <a href={flag.href} className={`ic-flag ic-${flag.tone}`}><b>Investment committee: {flag.label}.</b> {flag.text}</a>}
          <div className="need-bar" aria-label="Capital needed">
            <div className="need-title">
              <div className="label">Capital needed</div>
              <div className="need-split" aria-label="Equity and debt split">
                <span style={{ width: `${(cp.equityCommit / cp.uses.total) * 100}%` }} title="Equity" />
                <span style={{ width: `${(cp.loanCommit / cp.uses.total) * 100}%` }} title="Construction debt" />
              </div>
              <div className="cap">{Math.round((cp.equityCommit / cp.uses.total) * 100)}% equity · {Math.round((cp.loanCommit / cp.uses.total) * 100)}% debt<span className="no-print"> · <a href="#capital">how it is deployed ›</a></span></div>
            </div>
            <div><div className="label">Total capitalization</div><div className="big">{usdM(cp.uses.total, 1)}</div><div className="cap">{usdK(cp.uses.total / u.units)} per unit · land {usdM(u.land_cost, 1)}</div></div>
            <div><div className="label">Equity required</div><div className="big">{usdM(cp.equityCommit, 1)}</div><div className="cap">LP {usdM(cp.lp, 1)} · GP / GCG {usdM(cp.gp, 1)}</div></div>
            <div><div className="label">Construction debt</div><div className="big">{usdM(cp.loanCommit, 1)}</div><div className="cap">{pct(assumptions.debt.ltc, 0)} LTC · funds after equity</div></div>
            <div><div className="label">Town approval</div><div className="big"><a href="#playbook" style={{ color: "inherit" }}>{pbk.like}%</a></div><div className="cap">{pbk.likeBand} · {pbk.d.pathLabel} · ~{Math.round(pbk.totalMonths)} mo to permits</div></div>
            <div><div className="label">At risk pre-approval</div><div className="big">{usdM(cp.atRiskPreEntitlement, 2)}</div><div className="cap">Deposit, design, and entitlement, months 0–{cp.P - 1}</div></div>
          </div>
        </div>
      </section>
      <SubNav items={sub as [string, string][]} />

      <div className="wrap">
        {/* 1 Verdict detail + 2 Snapshot */}
        <section className="section">
          <SectionHead id="snapshot" n={N()} title="Verdict and Snapshot" sub="The three owner tests, scored 0–100, with the composite weighting from the model." />
          <div className="grid g-side">
            <div className="card card-pad">
              <div className="grid g2" style={{ gap: 18 }}>
                {[
                  { k: "Town approval", v: s.scores.approval, w: a.score_weights.approval, d: s.entitlement_status === "None" ? "No approval or application on record" : s.entitlement_status },
                  { k: "Rent support", v: s.scores.rent_support, w: a.score_weights.rent_support, d: breakevenLine(s) },
                  { k: "Need", v: s.scores.need, w: a.score_weights.need, d: m ? `County unmet-demand ratio ${m.unmet_demand_ratio}` : "" },
                  { k: "Yield", v: s.scores.yield, w: a.score_weights.yield, d: `${bps(u.yoc - HURDLE)} vs. ${pct(HURDLE, 1)} floor, fully taxed` },
                ].map((g) => (
                  <div key={g.k} className="gauge">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span style={{ fontWeight: 600 }}>{g.k} <span className="xs muted">· weight {pct(g.w, 0)}</span></span>
                      <span style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 600 }}>{g.v}</span>
                    </div>
                    <Bar value={g.v} color={g.v >= 75 ? "#1f4e8c" : g.v >= 55 ? "#8A5A33" : g.v >= 35 ? "#B08D3F" : "#A3A3A3"} />
                    <div className="xs muted">{g.d}</div>
                  </div>
                ))}
              </div>
              {s.kills?.length > 0 && <div className="callout" style={{ marginTop: 16 }}><b>Gate failures:</b> {s.kills.join("; ")}.</div>}
            </div>
            <div className="card card-pad">
              <table className="kv"><tbody>
                <tr><td>Municipality</td><td>{s.municipality}</td></tr>
                <tr><td>County / state</td><td>{s.county}, {s.state}</td></tr>
                <tr><td>Acres</td><td>{s.acres}</td></tr>
                <tr><td>Drive to Midtown</td><td>{s.drive_min_midtown} min</td></tr>
                <tr><td>Deal route</td><td><NV v={s.deal_route} /></td></tr>
                <tr><td>Land</td><td><NV v={s.land_note} /></td></tr>
                <tr><td>Land basis</td><td>{usdM(u.land_cost)} <span className="muted">({u.land_cost_basis})</span>{u.land_cost_basis === "market comp/unit" && <I tip="County land comp per unit; see Markets" />}</td></tr>
                <tr><td>Prior use</td><td><Evidence text={r.prior_use} /></td></tr>
                <tr><td>Coordinates</td><td className="tnum">{Number(s.lat).toFixed(4)}, {Number(s.lon).toFixed(4)}</td></tr>
              </tbody></table>
            </div>
          </div>
        </section>

        <section className="section">
          <SectionHead id="location" n={N()} title="Site and Surroundings" sub="Satellite view with the tax parcel under the pin, the program footprint to scale, and the hospitals, transit, retail, and competing senior communities around it." />
          <SiteMap id={s.id} name={s.name} lat={Number(s.lat)} lon={Number(s.lon)} state={s.state} county={s.county} acres={Number(s.acres)} pinBasis={(s as any).pin_basis} pinAddress={(s as any).pin_address} hasSnapshot={existsSync(path.join(process.cwd(), "public", "places", `${s.id}.json`))} verdictColor={VERDICT_COLOR[s.verdict as keyof typeof VERDICT_COLOR]} />
        </section>

        <section className="section">
          <SectionHead id="massing" n={N()} title="Concept Massing in 3D" sub={`What the underwritten ${u.units}-unit program looks like on the ground: drag to orbit, right-drag or Ctrl-drag to tilt, hover a wing for its use.`} />
          <Massing3D name={s.name} lat={Number(s.lat)} lon={Number(s.lon)} acres={Number(s.acres)} units={u.units} parking={parking}
            lines={mix.map((l) => ({ care: l.care, units: l.units }))}
            gsfPerUnit={Object.fromEntries(Object.entries<any>(a.care_levels).map(([k, v]) => [k, v.gsf_per_unit]))} />
        </section>

        <section className="section">
          <SectionHead id="entitlement" n={N()} title="Entitlement and Town Approval" sub="Approval path, boards, environmental screening from official GIS, utilities, traffic, licensing, a risk score, and the pursuit budget and schedule." />
          <EntitlementDossier site={s} a={a} evidence={
            <table className="kv"><tbody>
              <tr><td>Current zoning</td><td><Evidence text={r.zoning} /></td></tr>
              <tr><td>Senior-use path</td><td><Evidence text={r.senior_use_path} /></td></tr>
              <tr><td>Entitlement status</td><td><NV v={s.entitlement_status === "None" ? "No approval or application on record" : s.entitlement_status} /></td></tr>
              <tr><td>Approval case</td><td><NV v={s.approval_case} /></td></tr>
              <tr><td>Precedent</td><td><Evidence text={r.approval_evidence} /></td></tr>
              <tr><td>Opposition risk</td><td><NV v={s.opposition_risk} /></td></tr>
              <tr><td>Approval score</td><td><b>{s.scores.approval}</b> / 100 <span className="muted small">({s.scores.approval >= 90 ? "entitled" : s.scores.approval >= 75 ? "clear path with precedent" : s.scores.approval >= 55 ? "credible discretionary path" : s.scores.approval >= 35 ? "uncertain" : "not credible"})</span></td></tr>
              <tr><td>Tax tool</td><td><NV v={reg.tax_tool} /></td></tr>
              <tr><td>Skilled nursing</td><td><NV v={reg.snf} /></td></tr>
            </tbody></table>
          } />
        </section>

        <section className="section">
          <SectionHead id="playbook" n={N()} title="Approval Playbook" sub="How likely the town is to approve, the step-by-step path, who to talk to, and how to run the approval." />
          <ApprovalPlaybook site={s} a={a} />
        </section>

        <section className="section">
          <SectionHead id="market" n={N()} title="Market, Rent Support, and Need" sub={breakevenLine(s)} />
          {hasAbs && <div id="absorption" className="anchor" style={{ marginBottom: 18 }}><Absorption id={s.id} units={u.units} /></div>}
          {rentEvidence(s.id) && <div id="rent-comps" className="anchor" style={{ marginBottom: 18 }}><RentComps id={s.id} /></div>}
          <div className="grid g3">
            <div className="card card-pad">
              <h3>{s.county} County</h3>
              {m ? (
                <table className="kv"><tbody>
                  <tr><td>Population 75+</td><td className="num">{int(m.pop75)}</td></tr>
                  <tr><td>Median HH income 65+</td><td className="num">{usd(Number(m.med_hh_inc_65plus))}</td></tr>
                  <tr><td>Median home value</td><td className="num">{usd(Number(m.med_home_value))}</td></tr>
                  <tr><td>State AL median / mo</td><td className="num">{usd(Number(m.al_monthly_state_median))}</td></tr>
                  <tr><td>County rent index <I /></td><td className="num">{Number(m.rent_index).toFixed(2)}</td></tr>
                  <tr><td>Submarket rent index <I /></td><td className="num">{s.rent_index_site ? Number(s.rent_index_site).toFixed(2) : "County"}</td></tr>
                  <tr><td>Unmet-demand ratio <I /></td><td className="num">{m.unmet_demand_ratio}</td></tr>
                  {m.metro_occupancy && <tr><td>Metro occupancy</td><td className="num" style={{ fontWeight: 400 }}>{m.metro_occupancy}</td></tr>}
                </tbody></table>
              ) : <span className="muted">Not yet verified</span>}
            </div>
            <div className="card card-pad">
              <h3>Modeled Rates by Care Level</h3>
              <div className="table-wrap"><table className="t"><thead><tr><th>Care</th><th className="num">Units</th><th className="num">$/mo</th><th className="num">Revenue</th></tr></thead>
                <tbody>{mix.map((l) => <tr key={l.care}><td>{l.care}</td><td className="num">{l.units}</td><td className="num">{usd(l.monthly_rate)}</td><td className="num">{usdM(l.revenue, 2)}</td></tr>)}</tbody></table></div>
              <div style={{ marginTop: 14 }}>
                <div className="label">Breakeven rent ratio</div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 600 }}>{u.breakeven_rent_ratio?.toFixed(3) ?? "—"}</div>
                <div className="small muted">Rent needed for {pct(HURDLE, 1)} ÷ modeled rent. Below 1.00 means headroom.</div>
                {s.state === "NJ" && m?.al_medicaid_share && <div className="small" style={{ marginTop: 8 }}>NJ CN set-aside: {pct(Number(m.al_medicaid_share), 0)} of AL at {usd(Number(m.al_medicaid_monthly))}/mo is blended into the AL rate.</div>}
              </div>
            </div>
            <div className="card card-pad">
              <h3>Need</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}><span style={{ fontFamily: "var(--serif)", fontSize: 34, fontWeight: 600 }}>{s.scores.need}</span><span className="muted">/ 100</span></div>
              <Bar value={s.scores.need} />
              <p className="small muted" style={{ marginTop: 10 }}>Need = 25 × unmet-demand ratio + 25, where the ratio is income- and age-qualified demand less existing and pipeline supply, per proposed unit. {m?.basis && <>Basis: {m.basis}</>}</p>
              <h4 style={{ marginTop: 14 }}>Benchmark Communities</h4>
              <ul className="list-clean small">
                {(stateComps.length ? stateComps : comps.slice(0, 3)).slice(0, 4).map((c) => (
                  <li key={c.name}>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.name}</a> : <span>{c.name}</span>}<div className="xs muted">{[c.town, c.type, c.units && `${c.units} units`, c.pricing].filter(Boolean).join(" · ")}</div></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <SectionHead id="program" n={N()} title="Program" />
          <div className="grid g2">
            <div className="card card-pad">
              <div className="label" style={{ marginBottom: 8 }}>Unit mix</div>
              <div style={{ display: "flex", height: 34, borderRadius: 5, overflow: "hidden", gap: 2, background: "#fff" }}>
                {mix.map((l, i) => (
                  <div key={l.care} title={`${l.care}: ${l.units} units`} style={{ flex: l.units, background: ["#0f1d33", "#1f4e8c", "#8a5a33", "#7e6128"][i % 4], color: "#fff", display: "grid", placeItems: "center", fontSize: l.units / u.units < 0.1 ? 10 : 12, whiteSpace: "nowrap", fontWeight: 600 }}>
                    {l.care} {l.units}
                  </div>
                ))}
              </div>
              <table className="kv" style={{ marginTop: 14 }}><tbody>
                <tr><td>Prototype</td><td>{u.prototype} · {u.prototype_name}</td></tr>
                <tr><td>Units</td><td>{u.units}</td></tr>
                <tr><td>Gross SF</td><td>{int(u.gsf)} SF <span className="muted">({int(u.gsf / u.units)} SF/unit)</span></td></tr>
                <tr><td>Typical acreage for this program vs. site</td><td>{acresUsed?.toFixed(1)} vs. {Number(s.acres).toFixed(1)} ac{Number(acresUsed?.toFixed(1)) > Number(Number(s.acres).toFixed(1)) && <span className="muted"> · tighter than typical</span>}</td></tr>
                <tr><td>Parking (rule of thumb)</td><td>~{parking} spaces <span className="muted small">(1.0/IL, 0.25/AL-MC, 0.5/staff on {staff} FTE)</span> <I tip="Rule of thumb, not a zoning count" /></td></tr>
              </tbody></table>
            </div>
            <div className="card card-pad">
              <div className="label" style={{ marginBottom: 8 }}>Operating statement · stabilized</div>
              <table className="kv"><tbody>
                <tr><td>Revenue</td><td className="num">{usd(u.revenue)}</td></tr>
                <tr><td>Operating expenses</td><td className="num">({usd(u.opex)})</td></tr>
                <tr><td>Property taxes</td><td className="num">({usd(u.taxes)})</td></tr>
                <tr><td>Replacement reserves</td><td className="num">({usd(u.reserves)})</td></tr>
                <tr className="total"><td>Net operating income</td><td className="num">{usd(u.noi)}</td></tr>
                <tr><td>NOI margin</td><td className="num">{pct(u.noi_margin, 1)}</td></tr>
                <tr><td>NOI per unit</td><td className="num">{usd(u.noi / u.units)}</td></tr>
              </tbody></table>
            </div>
          </div>
        </section>

        <section className="section">
          <SectionHead id="proforma" n={N()} title="Development Budget and Returns" />
          <div className="grid g-side">
            <div className="card card-pad">
              <div className="label" style={{ marginBottom: 8 }}>All-in cost {usdM(u.total_cost)} · {usdK(u.total_cost / u.units)}/unit</div>
              <div style={{ display: "flex", height: 30, borderRadius: 5, overflow: "hidden", gap: 2, background: "#fff" }}>
                {costItems.map((c, i) => <div key={c.k} title={`${c.k}: ${usdM(c.v)}`} style={{ flex: c.v, background: COST_COLORS[i] }} />)}
              </div>
              <div className="table-wrap"><table className="t" style={{ marginTop: 14 }}>
                <thead><tr><th>Line</th><th className="num">Amount</th><th className="num">Per unit</th><th className="num">Share</th><th className="hide-sm">Basis</th></tr></thead>
                <tbody>
                  {costItems.map((c, i) => (
                    <tr key={c.k}><td><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: COST_COLORS[i], marginRight: 8 }} />{c.k}</td>
                      <td className="num">{usdM(c.v, 2)}</td><td className="num">{usdK(c.v / u.units)}</td><td className="num">{pct(c.v / u.total_cost, 1)}</td><td className="xs muted hide-sm">{c.basis}</td></tr>
                  ))}
                  <tr><td><b>Total development cost</b></td><td className="num"><b>{usdM(u.total_cost, 2)}</b></td><td className="num"><b>{usdK(u.total_cost / u.units)}</b></td><td className="num">100%</td><td className="hide-sm" /></tr>
                </tbody>
              </table></div>
            </div>
            <div className="card card-pad">
              <table className="kv"><tbody>
                <tr><td>Yield on cost</td><td className="num" style={{ color: u.yoc >= HURDLE ? "var(--pursue)" : "var(--danger)", fontSize: 18 }}>{pct(u.yoc)}</td></tr>
                <tr><td>Max land @ {pct(HURDLE, 1)}</td><td className="num">{usdM(u.max_land)}</td></tr>
                <tr><td>Max land per unit</td><td className="num">{usdK(u.max_land_per_unit)}</td></tr>
                <tr><td>Land basis</td><td className="num">{usdM(u.land_cost)}</td></tr>
                <tr className="total"><td>Land cushion</td><td className="num" style={{ color: (u.land_cushion ?? 0) >= 0 ? "var(--pursue)" : "var(--danger)" }}>{usdM(u.land_cushion)}</td></tr>
                <tr><td>Value at {pct(a.exit_cap)} exit cap</td><td className="num">{usdM(u.value_at_exit_cap)}</td></tr>
                <tr><td>Profit on cost</td><td className="num">{pct(u.profit_on_cost, 1)}</td></tr>
                <tr><td>Loan ({pct(a.debt.ltc, 0)} LTC)</td><td className="num">{usdM(u.loan)}</td></tr>
                <tr><td>Debt service ({pct(a.debt.rate)}, {a.debt.amort_years}-yr)</td><td className="num">{usdM(u.annual_debt_service, 2)}</td></tr>
                <tr><td>DSCR</td><td className="num">{mult(u.dscr)}</td></tr>
                <tr><td>Debt yield</td><td className="num">{pct(u.debt_yield)}</td></tr>
              </tbody></table>
            </div>
          </div>
        </section>

        <section className="section">
          <SectionHead id="tax" n={N()} title="Tax Structure" sub={`The swing factor in this region. ${STATE_NAME[s.state]} tool: ${reg.tax_tool || "Not yet verified"}. PILOT models ${pct(a.tax_structures.pilot, 0)} of full taxes; nonprofit-exempt models ${pct(a.tax_structures.nonprofit_exempt, 0)}.`} />
          <div className="grid g2">
            <div className="card card-pad">
              <Hbar max={0.12} hurdle={HURDLE} target={TARGET} items={[
                { label: "Fully taxed", v: u.yoc_by_tax_structure.full_tax, note: `${usd(u.taxes / u.units)}/unit` },
                { label: "PILOT", v: u.yoc_by_tax_structure.pilot, note: reg.tax_tool },
                { label: "Nonprofit exempt", v: u.yoc_by_tax_structure.nonprofit_exempt, note: "RiverSpring-style sponsor" },
              ]} />
            </div>
            <div className="card card-pad">
              <div className="table-wrap"><table className="t"><thead><tr><th>Structure</th><th className="num">YOC</th><th className="num">Max land</th><th className="num">Cushion</th></tr></thead>
                <tbody>{(["full_tax", "pilot", "nonprofit_exempt"] as const).map((k) => (
                  <tr key={k}><td>{k === "full_tax" ? "Fully taxed" : k === "pilot" ? "PILOT" : "Nonprofit exempt"}</td>
                    <td className="num" style={{ fontWeight: 700, color: u.yoc_by_tax_structure[k] >= HURDLE ? "var(--pursue)" : "var(--ink-2)" }}>{pct(u.yoc_by_tax_structure[k])}</td>
                    <td className="num">{usdM(u.max_land_by_tax_structure[k])}</td>
                    <td className="num" style={{ color: u.max_land_by_tax_structure[k] - u.land_cost >= 0 ? "var(--pursue)" : "var(--danger)" }}>{usdM(u.max_land_by_tax_structure[k] - u.land_cost)}</td></tr>
                ))}</tbody></table></div>
            </div>
          </div>
        </section>

        <section className="section">
          <SectionHead id="stress" n={N()} title="Stress Tests" sub="Fully taxed, against the floor. Rent stress cuts revenue 10% with opex as a margin; cost stress lifts cost ex-land 10%." />
          <div className="card card-pad">
            <Hbar max={0.12} hurdle={HURDLE} items={[
              { label: "Base case", v: u.yoc },
              { label: "Rents −10%", v: u.stress.yoc_rent_down_10 },
              { label: "Costs +10%", v: u.stress.yoc_cost_up_10 },
              { label: "Both", v: u.stress.yoc_both },
            ]} />
          </div>
        </section>

        {ef && (
          <section className="section">
            <SectionHead id="fees" n={N()} title="Entrance-Fee Test" sub="How the River's Edge (Riverdale, Bronx) and Broadview (Purchase, NY) campuses pencil: the IL is judged on first-generation fee coverage, not on stabilized YOC." />
            <div className="grid g4">
              <div className="card kpi"><div className="label">Average fee</div><div className="v">{usdK(ef.avg_fee)}</div><div className="s">{pct(a.entrance_fee.fee_to_home_value, 0)} of submarket home value</div></div>
              <div className="card kpi"><div className="label">Fee pool</div><div className="v">{usdM(ef.fee_pool)}</div><div className="s">{ilUnits} IL × {pct(a.entrance_fee.presale_occupancy, 0)} presold</div></div>
              <div className="card kpi"><div className="label">IL cost</div><div className="v">{usdM(ef.il_cost)}</div><div className="s">IL share of all-in cost by GSF</div></div>
              <div className="card kpi"><div className="label">Coverage</div><div className="v" style={{ color: ef.viable ? "var(--pursue)" : "var(--danger)" }}>{Math.round(ef.coverage * 100)}%</div><div className="s">{ef.viable ? "Viable" : "Below"} vs. {pct(a.entrance_fee.min_coverage, 0)} minimum · developer fee {usdM(ef.developer_fee)}</div></div>
            </div>
          </section>
        )}

        <section className="section">
          <SectionHead id="whatif" n={N()} title="What-If" sub="Move the inputs that decide this deal. YOC and max land recompute live with the underwriting model." />
          <div className="card card-pad"><WhatIf site={s} markets={markets} a={assumptions} /></div>
        </section>

        <section className="section">
          <SectionHead id="capital" n={N()} title="Capital Deployment" sub={<>How the capital is raised, released, and returned: sources and uses, the draw schedule, the gates that release each tranche, cost controls, and returns per dollar. <a href={`/models/GCG-${s.id}-proforma.xlsx`} download>Download the Excel model</a>.</>} />
          <CapitalDeployment site={s} a={assumptions} />
          <div id="downside" style={{ marginTop: 18 }}><Downside site={s} markets={markets} a={assumptions} /></div>
          <div id="structuring" style={{ marginTop: 18 }}><Structuring site={s} markets={markets} a={assumptions} /></div>
          <div className="card card-pad" style={{ marginTop: 18 }}>
            <div className="label" style={{ marginBottom: 8 }}>Exit and take-out</div>
            <ul className="list-clean small">
              <li><b>Stabilized sale to REIT or operator</b> at {pct(a.exit_cap)} cap: {usdM(cp.noi / a.exit_cap)} on today&apos;s NOI{pilot && ", with the PILOT"}, {pct(cp.noi / a.exit_cap / u.total_cost - 1, 1)} profit on cost.</li>
              <li><b>HUD 232 refinance</b> after stabilization; long-term, non-recourse take-out of the construction loan.</li>
              <li><b>Hold with operator</b> under a management agreement; DSCR {mult(cp.noi / u.annual_debt_service)} on construction-loan terms.</li>
              {ef && <li><b>Entrance-fee life plan campus</b>: first-generation fees retire temporary debt; a nonprofit sponsor plus a fee developer is the financeable form.</li>}
            </ul>
          </div>
        </section>

        <section className="section">
          <SectionHead id="model" n={N()} title="Excel Model" sub="Download the working pro forma behind this page and follow every number from rent to IRR." />
          <ModelDownload site={s} cp={cp} />
        </section>

        {fit && (
          <section className="section">
            <SectionHead id="operators" n={N()} title="Operator Partners" sub={<>Who to bring to this site and why. <a href="/operators">All operator research</a>.</>} />
            <div className="grid g2">
              <div className="card card-pad">
                <div className="label">First call</div>
                <div className="op-first">{fit.first}</div>
                <p className="small">{fit.why}</p>
                <div className="label" style={{ marginTop: 12 }}>Second call</div>
                <div className="small"><b>{fit.second}</b></div>
                <div className="callout warn" style={{ marginTop: 14 }}><b>Watch:</b> {fit.watch}</div>
              </div>
              <div className="card card-pad">
                <div className="label" style={{ marginBottom: 8 }}>Partner profiles</div>
                {partners.length ? partners.map((p) => (
                  <div key={p.name} style={{ marginBottom: 14 }}>
                    <b>{p.name}</b> <span className="xs muted">· lead partner #{p.rank}</span>
                    <div className="small">{p.structure}.</div>
                    <div className="xs muted">{p.signal}</div>
                  </div>
                )) : <p className="small">See the bench and nonprofit sponsors on the <a href="/operators">Operators</a> page.</p>}
              </div>
            </div>
          </section>
        )}

        <section className="section">
          <SectionHead id="builder" n={N()} title="General Contractor" sub="Who should build it, on the evidence of comparable senior living projects in the region, and where GCG should self-perform." />
          <div className="grid g-side">
            <div className="card card-pad">
              <div className="label">Recommended GC</div>
              <div className="op-first">{gcr.primary.name}</div>
              <div className="xs muted" style={{ marginBottom: 12 }}>{gcr.primary.role} · {gcr.primary.hq}</div>
              <div className="label" style={{ marginBottom: 6 }}>Comparable senior living work</div>
              <ul className="list-clean small gc-comps">{gcr.primary.comps.slice(0, 4).map((c) => <li key={c.p}><a href={c.url} target="_blank" rel="noreferrer"><b>{c.p}</b></a>, {c.where}. <span className="muted">{c.what}.</span></li>)}</ul>
              <div className="label" style={{ margin: "14px 0 6px" }}>Alternate: {gcr.alt.name}</div>
              <div className="small">{gcr.alt.comps.slice(0, 2).map((c, i) => <span key={c.p}>{i ? "; " : ""}<a href={c.url} target="_blank" rel="noreferrer">{c.p}</a> ({c.where})</span>)}.</div>
            </div>
            <div className="card card-pad">
              <div className="label">GCG&apos;s role in construction</div>
              <div className={`gc-mode gc-${gcr.mode}`}>{gcr.mode === "self" ? "GCG self-performs" : gcr.mode === "jv" ? "GCG builds alongside a partner" : "Third-party GC, GCG as owner's rep"}</div>
              <p className="small">{gcr.role}</p>
              <table className="kv small"><tbody>
                <tr><td>Construction contract (hard, site work, contingency)</td><td className="tnum"><b>{usdM(u.hard + u.site_work + u.contingency, 1)}</b></td></tr>
                <tr><td>Per unit</td><td className="tnum"><b>{usdK((u.hard + u.site_work + u.contingency) / u.units)}</b></td></tr>
                <tr><td>Total capital needed</td><td className="tnum"><b>{usdM(cp.uses.total, 1)}</b></td></tr>
              </tbody></table>
              <p className="xs muted" style={{ marginTop: 10 }}>{gcr.note}</p>
            </div>
          </div>
        </section>

        <section className="section">
          <SectionHead id="risks" n={N()} title="Risks" />
          <div className="grid g2">
            <div className="card card-pad"><h3>Site-Specific</h3>
              <ul className="list-clean small">{risks.map((x) => <li key={x.t}><b>{x.t}.</b> {x.d}</li>)}</ul></div>
            <div className="card card-pad"><h3>Program-Level</h3>
              <ul className="list-clean small">{programRisks.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>

        <section className="section">
          <SectionHead id="diligence" n={N()} title="Diligence Checklist" />
          <div className="card card-pad"><Diligence id={s.id} items={s.diligence} /></div>
        </section>

        <section className="section">
          <SectionHead id="sources" n={N()} title="Sources" />
          <div className="card card-pad">
            <ol className="sources small" style={{ paddingLeft: 18, margin: 0 }}>
              {(r.sources || []).map((u2: string) => <li key={u2} style={{ marginBottom: 6 }}><a href={u2} target="_blank" rel="noreferrer">{u2}</a></li>)}
            </ol>
            {!r.sources?.length && <span className="muted">Not yet verified</span>}
          </div>
        </section>

        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0 30px", flexWrap: "wrap" }}>
          {prev ? <a className="btn" href={`/sites/${prev.id}`}>← #{prev.rank} {prev.name}</a> : <span />}
          {next ? <a className="btn" href={`/sites/${next.id}`}>#{next.rank} {next.name} →</a> : <span />}
        </div>
      </div>
    </>
  );
}
