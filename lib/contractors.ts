import gc from "@/data/contractors.json";

type Proj = { p: string; where: string; what: string; url: string };
type GC = { name: string; hq: string; role: string; projects: Proj[] };
const G = gc.gcs as Record<string, GC>;
const ST: Record<string, string> = { NY: "NY", NJ: "NJ", CT: "CT" };

export function gcFor(s: { id: string; state: string; county: string }) {
  const key = `${s.state} ${s.county}`;
  const [a, b] = (gc.byCounty as Record<string, string[]>)[key] || (s.state === "NJ" ? ["IMC", "KBE"] : s.state === "CT" ? ["KBE", "Floyd"] : ["KBE", "Andron"]);
  const rank = (p: Proj) => (p.where.includes(`${s.county} County`) ? 0 : p.where.endsWith(ST[s.state]) ? 1 : 2);
  const comps = (k: string) => [...G[k].projects].sort((x, y) => rank(x) - rank(y));
  const near = (gc.selfPerformNear as string[]).includes(key);
  const ov = (gc.override as Record<string, { role: string; mode: string }>)[s.id];
  const role = ov?.role ?? (near
    ? `Self-perform: GCG builds as GC/CM with its New York metro subcontractor base. Get a competitive bid from ${G[a].name} to benchmark the price, and draw on its senior-living preconstruction experience (licensure-driven MEP, nurse call, and memory care security).`
    : `Hire ${G[a].name} as GC with GCG as owner’s rep and construction monitor; the site sits outside the New York metro market where GCG self-performs, so a contractor with a local senior-living record carries less schedule risk.`);
  const mode = ov?.mode ?? (near ? "self" : "third");
  return { primary: { key: a, ...G[a], comps: comps(a) }, alt: { key: b, ...G[b], comps: comps(b) }, role, mode, note: gc.note };
}
export const allGCs = () => Object.entries(G).map(([k, v]) => ({ key: k, ...v }));
