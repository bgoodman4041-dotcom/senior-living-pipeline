import { VERDICT_COLOR, type Verdict } from "@/lib/data";
import { MARK } from "@/lib/format";

export function VerdictChip({ v, hold }: { v: Verdict; hold?: boolean }) {
  return (
    <span className={`chip v-${v}`}>
      <span className="dot" style={{ background: VERDICT_COLOR[v] }} />
      {v}{hold ? " · on hold" : ""}
    </span>
  );
}

export function I({ tip = "Calibrated estimate. See Methodology." }: { tip?: string }) {
  return <a href="/method#data-gaps" className="badge-i" title={tip}>I</a>;
}

export function NV({ v, children }: { v: any; children?: React.ReactNode }) {
  if (v === null || v === undefined || String(v).trim() === "") return <span className="muted">Not yet verified</span>;
  return <>{children ?? String(v)}</>;
}

export function Bar({ value, max = 100, color = "var(--navy-600)" }: { value: number; max?: number; color?: string }) {
  return (
    <div className="bar-track" role="img" aria-label={`${value} of ${max}`}>
      <div className="bar-fill" style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%`, background: color }} />
    </div>
  );
}

export function SectionHead({ n, title, sub, id }: { n?: string; title: string; sub?: React.ReactNode; id?: string }) {
  return (
    <div className="section-head anchor" id={id}>
      <div>
        <h2>{n && <span className="sec-num" aria-hidden="true">{n}</span>}{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  );
}

/** Render research text with each Verified / Inferred mark as a badge after the statement it belongs to. */
export function Evidence({ text }: { text?: string }) {
  const t = String(text ?? "").trim();
  if (!t) return <span className="muted">Not yet verified</span>;
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const m of t.matchAll(MARK)) {
    out.push(t.slice(at, m.index), m[1].trim() && ` (${m[1].trim()})`, " ",
      /^\s*[([]V(?!\/)/.test(m[0]) ? <span key={m.index} className="tag" title="Verified from a cited source">Verified</span> : <I key={m.index} tip="Inferred by analyst; verify before LOI" />);
    at = m.index! + m[0].length;
  }
  return <>{out}{t.slice(at)}</>;
}
