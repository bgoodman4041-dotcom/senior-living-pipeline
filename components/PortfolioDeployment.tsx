import { capitalPlan } from "@/lib/capital";
import { CHART, niceTicks, tickM } from "@/lib/chart";
import { scenarios } from "@/lib/scenarios";
import { structuring } from "@/lib/structuring";
import { markets, onHold } from "@/lib/data";

export const START_YEAR = 2027; // first site control, Q1
import { pct, usdM, mult } from "@/lib/format";

/** Shortlist capital deployment: one closing per quarter in rank order, equity first then loan, per site. */
export default function PortfolioDeployment({ shortlist, a }: { shortlist: any[]; a: any }) {
  const rows = shortlist.slice().sort((x, y) => x.rank - y.rank).map((s, i) => ({ s, i, p: capitalPlan(s, a) }));
  const rental = rows.filter((r) => r.p.struct !== "Entrance fee");
  const months = Math.max(...rows.map((r) => r.i * 3 + r.p.N)) + 1;
  const cumE = new Array(months).fill(0), cumL = new Array(months).fill(0);
  for (const r of rows) {
    for (const m of r.p.months) {
      const t = r.i * 3 + m.m;
      for (let k = t; k < months; k++) { cumE[k] += m.equity; cumL[k] += m.loan; }
    }
  }
  const peakEquity = cumE[months - 1];
  const sum = (f: (r: (typeof rows)[number]) => number, rs = rental) => rs.reduce((acc, r) => acc + f(r), 0);
  const eqR = sum((r) => r.p.equityCommit);
  const wIrrL = sum((r) => r.p.equityCommit * r.p.irrLevered) / eqR;
  const wEm = sum((r) => r.p.equityCommit * r.p.equityMultiple) / eqR;
  const wIrrU = sum((r) => r.p.uses.total * r.p.irrUnlevered) / sum((r) => r.p.uses.total);
  const atRisk = sum((r) => r.p.atRiskPreEntitlement, rows);
  // capital calendar: calendar-year equity calls, loan draws and distributions (sale at stabilization less loan payoff)
  const cal: { y: number; equity: number; loan: number; dist: number; sales: string[] }[] = [];
  for (const r of rows) {
    for (const m of r.p.months) {
      const k = Math.floor((r.i * 3 + m.m) / 12);
      cal[k] ??= { y: START_YEAR + k, equity: 0, loan: 0, dist: 0, sales: [] };
      cal[k].equity += m.equity; cal[k].loan += m.loan;
    }
    if (r.p.struct !== "Entrance fee") {
      const k = Math.floor((r.i * 3 + r.p.N) / 12);
      cal[k].dist += r.p.netSale - r.p.months[r.p.N].cumLoan; cal[k].sales.push(r.s.municipality);
    }
  }
  for (let k = 0; k < cal.length; k++) cal[k] ??= { y: START_YEAR + k, equity: 0, loan: 0, dist: 0, sales: [] };
  let net = 0; const calRows = cal.map((c) => { net += c.dist - c.equity; return { ...c, net }; });
  // portfolio downside: equity-weighted levered IRR with every shock applied at once
  const held = rental.filter((r) => onHold(r.s));
  const down = rental.filter((r) => !onHold(r.s)).map((r) => ({ r, d: scenarios(r.s, markets, a)?.at(-1) })).filter((x) => x.d);
  const dEq = down.reduce((acc, x) => acc + x.d!.equity, 0);
  const dIrr = down.reduce((acc, x) => acc + x.d!.equity * x.d!.irrL, 0) / (dEq || 1);
  const dProfit = down.reduce((acc, x) => acc + x.d!.profit, 0);
  const base = down.map((x) => x.r), bIrr = sum((r) => r.p.equityCommit * r.p.irrLevered, base) / (sum((r) => r.p.equityCommit, base) || 1); // the same sites the downside covers
  const dHold = down.filter((x) => x.d!.profit > 0).map((x) => x.r.s.municipality);
  // with each site's recommended structure (lib/structuring.ts); fee-development sites contribute the fee and no equity
  const stAll = rental.map((r) => ({ r, x: structuring(r.s, markets, a)!, d: scenarios(r.s, markets, a)?.at(-1), hold: onHold(r.s) })).filter((y) => y.x);
  const st = stAll.filter((y) => !y.hold);
  const owned = st.filter((y) => y.x.rec.key !== "fee");
  const sEq = owned.reduce((acc, y) => acc + y.x.rec.down.equity, 0);
  const sIrr = owned.reduce((acc, y) => acc + y.x.rec.down.equity * y.x.rec.down.irrL, 0) / (sEq || 1);
  const sProfit = st.reduce((acc, y) => acc + y.x.rec.sponsorProfitDown, 0);
  const sBreak = st.filter((y) => y.x.rec.ok).length;

  const W = 760, H = 220, pl = 58, pr = 12, pt = 12, pb = 30;
  const yTicks = niceTicks(cumE[months - 1] + cumL[months - 1]);
  const max = yTicks[yTicks.length - 1], yStep = yTicks[1] ?? max;
  const x = (m: number) => pl + (m / (months - 1)) * (W - pl - pr);
  const y = (v: number) => pt + (1 - v / max) * (H - pt - pb);
  const line = (arr: number[], add?: number[]) => arr.map((v, m) => `${m ? "L" : "M"}${x(m).toFixed(1)},${y(v + (add ? add[m] : 0)).toFixed(1)}`).join(" ");
  const eqArea = `${line(cumE)} L${x(months - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const loanArea = `${line(cumL, cumE)} ${cumE.map((v, m) => `L${x(months - 1 - m).toFixed(1)},${y(cumE[months - 1 - m]).toFixed(1)}`).join(" ")} Z`;
  const years = Array.from({ length: Math.ceil(months / 12) + 1 }, (_, k) => k * 12).filter((m) => m < months);

  return (
    <div className="grid" style={{ gap: 18, gridTemplateColumns: "minmax(0, 1fr)" }}>
      <div className="grid g4">
        <div className="card kpi"><div className="label">Shortlist capitalization</div><div className="v">{usdM(sum((r) => r.p.uses.total, rows), 0)}</div><div className="s">{usdM(sum((r) => r.p.uses.total), 0)} rental · {usdM(sum((r) => r.p.uses.total, rows) - sum((r) => r.p.uses.total), 0)} entrance-fee campuses</div></div>
        <div className="card kpi"><div className="label">Equity required · all {rows.length} sites</div><div className="v">{usdM(peakEquity, 0)}</div><div className="s">Fully drawn by month {cumE.findIndex((v) => v >= peakEquity - 1)} with one closing per quarter</div></div>
        <div className="card kpi"><div className="label">At risk before entitlement</div><div className="v">{usdM(atRisk, 1)}</div><div className="s">{pct(atRisk / peakEquity, 1)} of equity, spread over {rows.length} sites</div></div>
        <div className="card kpi"><div className="label">Rental portfolio returns</div><div className="v">{pct(wIrrL, 1)}</div><div className="s">Levered IRR, equity-weighted · {mult(wEm)} multiple · {pct(wIrrU, 1)} unlevered{held.length ? ` · includes ${held.map((r) => r.s.municipality).join(", ")}, on hold` : ""}</div></div>
      </div>
      <div className="grid g-side">
        <div className="card card-pad">
          <div className="label" style={{ marginBottom: 8 }}>Cumulative portfolio capital drawn · one closing per quarter in rank order</div>
          <svg viewBox={`0 0 ${W} ${H}`} className="svg-chart" role="img" aria-label="Cumulative portfolio equity and loan draws by month" style={{ width: "100%", height: "auto" }}>
            {yTicks.map((t) => (
              <g key={t}><line x1={pl} x2={W - pr} y1={y(t)} y2={y(t)} stroke={CHART.grid} /><text x={pl - 6} y={y(t) + 4} textAnchor="end" fontSize="10.5" fill={CHART.axis}>{tickM(t, yStep)}</text></g>
            ))}
            {years.map((m) => <text key={m} x={x(m)} y={H - 10} textAnchor="middle" fontSize="10.5" fill={CHART.axis}>Yr {m / 12}</text>)}
            <path d={loanArea} fill={CHART.debt} />
            <path d={eqArea} fill={CHART.equity} stroke={CHART.seam} strokeWidth="1" strokeLinejoin="round" />
          </svg>
          <div className="xs muted" style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 6 }}>
            <span><span style={{ display: "inline-block", width: 10, height: 10, background: CHART.equity, marginRight: 6 }} />Equity</span>
            <span><span style={{ display: "inline-block", width: 10, height: 10, background: CHART.debt, marginRight: 6 }} />Senior construction loans</span>
          </div>
        </div>
        <div className="card card-pad">
          <h3>How Capital Is Allocated</h3>
          <ul className="list-clean small">
            <li><b>Pursuit capital only until approvals.</b> Each site gets its land deposit and design money; no further equity until the site plan or special permit is in hand.</li>
            <li><b>Pursue sites first.</b> PILOT sites close only with a signed PILOT term sheet; entrance-fee campuses only with a nonprofit sponsor and 70% presales.</li>
            <li><b>Land discipline.</b> No LOI above the site&apos;s max land at a {pct(a.hurdle_yoc, 1)} yield on cost.</li>
            <li><b>Pacing.</b> One closing per quarter keeps the equity call even and lets each construction loan stand on its own, with no cross-collateral.</li>
            <li><b>Reporting.</b> Quarterly investor report and annual audit at portfolio and site level.</li>
          </ul>
        </div>
      </div>
      <div className="card"><div className="table-wrap"><table className="t">
        <thead><tr><th>Site</th><th>Structure</th><th className="num">Site control</th><th className="num">Stabilized</th><th className="num">Equity</th><th className="num">Loan</th><th className="num">At risk pre-approval</th><th className="num">Unlevered IRR</th><th className="num">Levered IRR</th><th className="num">Multiple</th><th>Model</th></tr></thead>
        <tbody>{rows.map(({ s, i, p }) => {
          const ef = p.struct === "Entrance fee";
          return (
            <tr key={s.id}>
              <td style={{ minWidth: 200 }}><a href={`/sites/${s.id}#capital`} className="site-name">{s.name}</a><div className="xs muted">{s.municipality}, {s.state}</div></td>
              <td>{p.struct}</td><td className="num">Q{i + 1}</td><td className="num">Q{i + 1 + Math.floor(p.N / 3)}</td>
              <td className="num">{usdM(p.equityCommit)}</td><td className="num">{usdM(p.loanCommit)}</td><td className="num">{usdM(p.atRiskPreEntitlement, 2)}</td>
              <td className="num">{ef ? <span className="muted">n/m</span> : pct(p.irrUnlevered, 1)}</td>
              <td className="num" style={{ fontWeight: 700 }}>{ef ? <span className="muted">n/m</span> : pct(p.irrLevered, 1)}</td>
              <td className="num">{ef ? <span className="muted">n/m</span> : mult(p.equityMultiple)}</td>
              <td><a href={`/models/GCG-${s.id}-proforma.xlsx`} download>.xlsx</a></td>
            </tr>
          );
        })}</tbody>
      </table></div></div>
      <div className="grid" style={{ gap: 18, gridTemplateColumns: "minmax(0, 1fr)" }}>
        <div className="card"><div className="table-wrap"><table className="t">
          <caption className="label" style={{ textAlign: "left", padding: "14px 16px 4px" }}>Capital calendar · first site control Q1 {START_YEAR}, one closing per quarter</caption>
          <thead><tr><th>Year</th><th className="num">Equity called</th><th className="num">Construction loan drawn</th><th className="num">Distributions</th><th className="num">Cumulative net to equity</th><th className="hide-sm">Sales at stabilization</th></tr></thead>
          <tbody>{calRows.map((c) => (
            <tr key={c.y}><td>{c.y}</td><td className="num">{c.equity ? usdM(c.equity, 1) : "—"}</td><td className="num">{c.loan ? usdM(c.loan, 1) : "—"}</td>
              <td className="num">{c.dist ? usdM(c.dist, 1) : "—"}</td><td className="num" style={{ fontWeight: 700, color: c.net < 0 ? "#7e2023" : "#1f4e8c" }}>{usdM(c.net, 1)}</td>
              <td className="small hide-sm">{c.sales.join(", ") || "—"}</td></tr>))}</tbody>
        </table></div>{rows.length > rental.length && <p className="xs muted" style={{ padding: "8px 16px 12px", margin: 0 }}>Equity called includes {usdM(sum((r) => r.p.equityCommit, rows) - eqR, 1)} for the {rows.length - rental.length} entrance-fee campuses. Their entrance fees and sale proceeds are not shown, so the running total does not return to zero.</p>}</div>
        <div className="card">
          <div className="card-pad" style={{ paddingBottom: 6 }}>
            <h3>Portfolio Downside, and How We Structure Around It</h3>
            <p className="small" style={{ marginBottom: 0 }}>Every active rental site with rents −10%, hard costs +10%, exit cap +50 bps, and lease-up +6 months, all at once.{held.length ? ` Excludes sites on hold: ${held.map((r) => `${r.s.name} (${r.s.municipality})`).join(", ")}.` : ""}</p>
          </div>
          <div className="grid g2" style={{ padding: "8px 24px 4px", gap: 18 }}>
            <div className="kpi" style={{ padding: 0 }}><div className="label">As underwritten · levered IRR</div><div className="v" style={{ color: dIrr < 0 ? "#7e2023" : undefined }}>{pct(dIrr, 1)}</div>
              <div className="s">{dProfit >= 0 ? `${usdM(dProfit, 1)} portfolio profit` : `${usdM(-dProfit, 1)} portfolio loss`} vs. a {pct(bIrr, 1)} base-case levered IRR for the same sites. {dHold.length ? `Still profitable: ${dHold.join(", ")}.` : "No site stays profitable."}</div></div>
            <div className="kpi" style={{ padding: 0 }}><div className="label">With recommended structures · levered IRR</div><div className="v" style={{ color: sIrr < 0 ? "#7e2023" : "#1f4e8c" }}>{pct(sIrr, 1)}</div>
              <div className="s">{sProfit >= 0 ? `${usdM(sProfit, 1)} to GCG and its investors` : `${usdM(-sProfit, 1)} loss`} on {usdM(sEq, 0)} of equity, fees included. {sBreak === st.length ? "Every active site at or above breakeven." : `${st.length - sBreak} site(s) still below breakeven.`}</div></div>
          </div>
          <div className="table-wrap"><table className="t">
            <thead><tr><th>Site</th><th>Recommended structure</th><th className="num">Downside profit, as underwritten</th><th className="num">Downside profit, structured</th><th className="hide-sm">Condition</th></tr></thead>
            <tbody>{stAll.map(({ r, x, d, hold }) => hold ? (
              <tr key={r.s.id} style={{ background: "#F3F1EC" }}><td><a href={`/sites/${r.s.id}#structuring`} className="site-name">{r.s.municipality}</a></td><td><b>On hold</b> (absorption)<div className="xs muted">Contingency: {x.rec.label}</div></td>
                <td className="num">{d ? usdM(d.profit, 1) : "—"}</td><td className="num">{usdM(x.rec.sponsorProfitDown, 1)}<div className="xs muted">if revived</div></td>
                <td className="small hide-sm">Excluded from both totals until a NIC MAP pull shows the demand</td></tr>) : (
              <tr key={r.s.id}><td><a href={`/sites/${r.s.id}#structuring`} className="site-name">{r.s.municipality}</a></td><td>{x.rec.label}</td>
                <td className="num" style={{ color: (d?.profit ?? 0) < 0 ? "#7e2023" : undefined }}>{d ? usdM(d.profit, 1) : "—"}</td>
                <td className="num" style={{ fontWeight: 700, color: x.rec.sponsorProfitDown < 0 ? "#7e2023" : "#1f4e8c" }}>{usdM(x.rec.sponsorProfitDown, 1)}{x.rec.key === "fee" && <div className="xs muted">GCG fee</div>}</td>
                <td className="small hide-sm">{x.rec.key === "fee" ? "Nonprofit sponsor willing to own it" : x.rec.key.includes("pilot") ? (x.rec.availability || "PILOT") : r.p.struct === "PILOT" ? "Signed PILOT term sheet" : "GMP signed at financial close"}</td></tr>))}</tbody>
          </table></div>
        </div>
      </div>
      <div className="xs muted">IRRs assume sale at stabilization at a {pct(a.exit_cap)} cap on NOI trended 3% a year from today, less 2% sale costs; equity funds before the {pct(a.debt.ltc, 0)} LTC construction loan. {rows.length > rental.length ? "Entrance-fee campuses are excluded from the rental return figures." : ""}</div>
    </div>
  );
}
