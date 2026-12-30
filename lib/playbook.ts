// Approval playbook: likelihood, step-by-step path, who to talk to, means and methods, and the case to make.
// Shortlist sites carry researched contacts and notes (data/playbook.json); every site gets the derived path,
// sequencing, framing numbers and role-based contacts.
import pb from "@/data/playbook.json";
import { dossier, type Path } from "./entitlement";
import { money, unmarked } from "./format";

export interface Contact { group: string; name: string; role: string; phone?: string; email?: string; src?: string }
export interface Step { t: string; d: string; who: string; start: number; end: number; gate?: boolean; parallel?: boolean }

const CURATED: Record<string, any> = (pb as any).sites || {};
export const PLAYBOOK_DATE: string = (pb as any).researched_at;

/** Who controls the land, where the research names them. A site not listed has no confirmed owner to call. */
const OWNER: Record<string, string> = {
  "NJ-03": "Melillo", "NJ-04": "Garden Homes", "NJ-06": "JMF", "NJ-10": "Diversified Properties", "NY-01": "George Comfort & Sons", "NY-03": "VS Construction", "NY-05": "B2K",
  "CT-01": "Hines", "CT-02": "Senior Living Development (De Pecol)",
};

const govTitle = (s: any) => {
  const m = String(s.municipality || "");
  if (s.state === "CT") return /Farmington|Southington/.test(m) ? "Town Council Chair / Town Manager" : /Windsor/.test(m) ? "Mayor / Town Manager" : /Stamford|Wallingford|Torrington|New Milford/.test(m) ? "Mayor" : "First Selectman";
  if (s.state === "NY") return /NYC/.test(m) ? "Borough President" : /^Village/.test(m) ? "Mayor" : "Town Supervisor";
  return "Mayor";
};

const isNYC = (s: any) => /NYC/.test(String(s.municipality)); // the five boroughs: City Planning, Landmarks, and Buildings in place of a town planning board

function roleContacts(s: any, path: Path, owner: string | null): Contact[] {
  const nyc = isNYC(s), town = String(s.municipality).replace(/^NYC - /, "");
  const out: Contact[] = [];
  if (owner) out.push({ group: "Counterparty", name: owner, role: "Owner / current applicant: site control, existing approvals, and purchase terms" });
  out.push({ group: "Municipal staff", name: s.state === "CT" ? `${town} ${/Stamford|Torrington/.test(town) ? "City" : "Town"} Planner / Land Use Office` : nyc ? `NYC Department of City Planning, ${town} office` : s.state === "NY" ? `${town} Planning Department` : `${town} Land Use Administrator / Board Secretary`, role: "First call: path, submission checklist, escrow, consultants, and calendar" });
  out.push({ group: "Municipal staff", name: s.state === "NJ" ? "Zoning Officer" : nyc ? `NYC Department of Buildings, ${town} office` : s.state === "NY" ? "Building Inspector / Code Enforcement" : "Zoning Enforcement Officer", role: "Written zoning determination on the use" });
  out.push({ group: "Elected", name: nyc ? `${town} Borough President and the local City Council member` : `${town} ${govTitle(s)}`, role: nyc ? "Brief both before any filing: the borough president’s ULURP recommendation is advisory, and the City Council can review the action and vote" : path === "rezone" || path === "redev" || path === "disposition" || path === "amend" || path === "unknown" ? "Legislative sponsor: brief before any filing" : "Courtesy briefing before the public hearing" });
  out.push({ group: "Boards", name: s.state === "CT" ? "Planning & Zoning Commission chair" : nyc ? "City Planning Commission and the local community board" : path === "variance" ? "Zoning Board of Adjustment chair" : "Planning Board chair", role: "Through staff only: concept review on the record" });
  out.push({ group: "Counsel and consultants", name: s.state === "NJ" ? `${s.county} County land-use counsel with local board history` : nyc ? "New York City land-use counsel with ULURP and CEQR experience" : s.state === "NY" ? `${s.county} County land-use counsel with SEQRA experience` : "Connecticut land-use counsel with wetlands-commission experience", role: "Retain counsel who has appeared before this board on a recent approval; confirm conflicts" });
  out.push({ group: "State and county", name: s.state === "NJ" ? "NJ DOH Certificate of Need and Licensing; county planning board" : nyc ? "NYS DOH Adult Care Facilities; NYC Landmarks Preservation Commission where the site is in a historic district" : s.state === "NY" ? "NYS DOH Adult Care Facilities; county planning (GML 239-m)" : "CT DPH Facility Licensing; CT DOT OSTA; regional COG", role: "Licensure and referral agencies" });
  return out;
}

function steps(s: any, d: ReturnType<typeof dossier>): Step[] {
  const st = s.state, path = d.path, nyc = isNYC(s);
  const legislative = path === "rezone" || path === "redev" || path === "amend" || path === "special" || path === "disposition" || path === "unknown";
  const out: Step[] = [];
  let t = 0;
  const add = (x: Omit<Step, "start" | "end">, months: number, overlap = 0) => { const start = Math.max(0, t - overlap); const end = start + months; out.push({ ...x, start, end }); t = Math.max(t, end); };
  add({ t: "Site control, contingent on approvals", d: "", who: "GCG, owner, counsel", gate: true }, 1.5);
  add({ t: "Zoning opinion and concept", d: "Counsel’s written zoning opinion; bulk check of the massing against the district; Phase I, wetlands flagging, and survey ordered.", who: "Counsel, civil engineer, architect" }, 1.5);
  add({ t: "Staff pre-application meeting", d: st === "NJ" ? "Meet the land use administrator, planner, and engineer; optional informal concept review before the board (N.J.S.A. 40:55D-10.1, non-binding)." : nyc ? "Meet the Department of City Planning’s borough office and NYCEDC; ask which land-use actions the program needs, whether any goes through ULURP, and how environmental review (CEQR) will be handled." : st === "NY" ? "Meet the planning director; ask how lead agency and SEQRA classification will be handled and which consultants review." : "Meet the town planner and, for wetlands, the agent of the Inland Wetlands and Watercourses Agency (IWWA); optional informal pre-application review by the commission (CGS 7-159b).", who: "Planning staff" }, 1);
  if (legislative) add({ t: "Brief elected leadership", d: `Private briefing of the ${govTitle(s).toLowerCase()}${nyc ? ", the City Council member, and the community board chair" : " and the board majority"} before anything is public. Bring the fiscal summary and the operator.`, who: "Elected officials" }, 0.5);
  add({ t: "Neighbor and community outreach", d: "Meet abutters (200-ft list from the assessor), HOAs, senior centers, clergy, and the hospital before the first hearing; hold an open house with renderings.", who: "GCG, operator, outreach consultant" }, 2, 0.5);
  if (st === "CT" && path !== "entitled") add({ t: "Inland wetlands permit", d: "Wetlands / upland-review-area application; the commission must decide before Planning & Zoning acts (CGS 8-3(g)).", who: "IWWA" }, 3);
  if (legislative) add({ t: path === "redev" ? "Redevelopment plan adoption / amendment" : path === "disposition" ? "Municipal disposition (RFP / referendum)" : path === "special" ? "Special permit or floating zone" : path === "amend" ? "Amend the existing approval" : "Zoning text or map amendment", d: d.pathDesc, who: st === "CT" ? (path === "disposition" ? "Town’s legislative body" : d.boards[1].body) : d.boards[0]?.body || "Governing body" }, Math.max(3, Math.round((d.schedule.lo + d.schedule.hi) / 2) - 7));
  if (st === "NY" && path !== "entitled") add({ t: nyc ? "Environmental review (SEQRA as CEQR)" : "SEQRA", d: d.review[0]?.v || "Environmental review", who: "Lead agency" }, d.schedule.adders.some((a) => /SEQRA/.test(a.t)) ? 8 : 3, 3);
  if (path === "entitled") add({ t: "Remaining approvals and conditions", d: "Confirm the approvals run with the land, are not near expiry, and transfer to the buyer; then architectural review, construction management plan, and resolution conditions.", who: st === "CT" ? "Planning & Zoning staff" : "Planning Board / building department", gate: true }, 3);
  else if (nyc) add({ t: "Site plan: Landmarks and Buildings", d: "Landmarks Preservation Commission approval where the site is in a historic district, then Department of Buildings plan approval. New York City has no planning board site plan hearing.", who: "NYC Landmarks Preservation Commission; NYC Department of Buildings", gate: true }, 4);
  else   add({ t: path === "variance" ? "Use variance and site plan" : "Site plan approval", d: path === "variance" && st === "NJ" ? "Use variance (N.J.S.A. 40:55D-70d) and preliminary and final major site plan, heard by the same board (40:55D-76); county planning board sign-off." : st === "NJ" ? "Preliminary and final major site plan; 95-day decision clock after completeness; county planning board sign-off." : st === "NY" ? "Planning Board site plan with public hearing; GML 239-m county referral; ZBA area variances if needed." : "Special permit and site plan public hearing (CGS 8-3c); OSTA certificate if a major traffic generator.", who: st === "CT" ? d.boards[1].body : d.boards.find((b) => b.body === "Zoning Board of Adjustment")?.body || "Planning Board", gate: true }, 4);
  add({ t: st === "NJ" ? "DOH expedited certificate of need" : st === "NY" ? "DOH ALR / EALR licensure" : "DPH ALSA / MRC licensing", d: d.licensing[0]?.v || "State licensing", who: st === "CT" ? "CT DPH" : `${st} DOH`, parallel: true }, st === "NJ" ? 12 : st === "NY" ? 12 : 6, 8);
  add({ t: "Appeal period and conditions", d: st === "NJ" ? "45 days from publication of the decision (R. 4:69-6); satisfy resolution conditions; developer’s agreement and PILOT if any." : nyc ? "Article 78 window of four months from the City’s final decision (CPLR 217); satisfy conditions." : st === "NY" ? "Article 78 window of 30 days from filing of the decision (4 months for legislative acts); satisfy conditions." : "15 days from publication of the decision (CGS 8-8(b)); satisfy conditions; sign any 12-65b abatement agreement.", who: "Counsel", gate: true }, nyc ? 4 : 1.5);
  add({ t: "Building permits and financial close", d: "Construction documents, permits, GMP, lender closing; the capital model’s financial close.", who: "GCG, GC, lender" }, 3);
  out[0].d = `LOI, then a fee-simple purchase contract or option with ${approvalTerm(d, out)}+ months of approval period, extension rights, seller cooperation on applications, and a pursuit-cost cap of ${money(d.budgetTotal)}.`; // last, because the period covers the whole path
  return out;
}

/** Months of approval period to ask the seller for: the longer of the schedule's high end plus a cushion and the whole step path. */
const approvalTerm = (d: ReturnType<typeof dossier>, plan: Step[]) => Math.ceil(Math.max(d.schedule.hi + 3, ...plan.map((x) => x.end)));

const PM_MF = 0.39; // ITE 221 multifamily mid-rise, PM peak per unit (comparison only)

export function playbook(s: any, a: any) {
  const d = dossier(s, a);
  const u = s.uw;
  const cur = CURATED[s.id];
  const owner = OWNER[s.id] || null;
  const contacts: Contact[] = cur?.contacts || roleContacts(s, d.path, owner);

  // likelihood: town approval score blended with the inverse of entitlement risk
  const like = Math.max(5, Math.min(95, Math.round(0.65 * s.scores.approval + 0.35 * (100 - d.risk.score))));
  const likeBand = like >= 80 ? "Very likely" : like >= 65 ? "Likely" : like >= 50 ? "Even" : like >= 35 ? "Uphill" : "Unlikely";
  const reasons: string[] = [];
  if (s.approval_case) reasons.push(s.approval_case);
  if (s.research?.approval_evidence) reasons.push(`Precedent: ${unmarked(s.research.approval_evidence)}`);
  reasons.push(`Opposition risk: ${s.opposition_risk || "unknown"}.`);
  d.risk.flags.filter((f) => !/^Path|^Opposition/.test(f.t)).slice(0, 3).forEach((f) => reasons.push(f.t));

  // the case to make, with this site's numbers
  const lines: any[] = u.lines || [];
  const staff = Math.round(u.units * 0.35);
  const pmTrips = lines.reduce((x, l) => x + ({ IL: 0.25, AL: 0.24, MC: 0.2, SNF: 0.33 } as any)[l.care] * l.units, 0);
  const pmMf = PM_MF * u.units;
  const framing = [
    { k: "Property taxes", v: u.taxes >= 1e6 ? `$${(u.taxes / 1e6).toFixed(2)}M / yr` : `$${Math.round(u.taxes / 1000)}K / yr`, d: "Fully taxed, with no children from this site in the town’s schools." },
    { k: "Schoolchildren", v: "0", d: "Age-qualified and licensed care residents; no school cost." },
    { k: "PM peak trips", v: `~${Math.round(pmTrips)}`, d: `About ${Math.round((1 - pmTrips / pmMf) * 100)}% fewer than ${u.units} market-rate apartments (~${Math.round(pmMf)}); shift changes fall outside the commuter peak.` },
    { k: "Local jobs", v: `~${staff} FTE`, d: "Permanent care, dining, and maintenance jobs, plus construction work." },
    { k: "Who lives here", v: "Local parents", d: "Most AL/MC residents move within 5–10 miles to be near adult children who already live in town." },
    { k: "EMS", v: "Mitigate", d: "Senior communities raise EMS calls. Offer an on-site clinical protocol, a non-emergency transport contract, and a voluntary EMS contribution." },
  ];
  const methods: string[] = cur?.methods || [
    "Call staff before anyone else. Ask which path they see, who reviews for the town, the escrow amount, and the next open agenda.",
    d.path === "rezone" || d.path === "unknown" ? "Do not file a rezoning cold. Line up the governing body’s sponsor and a staff memo of support first; a legislative act can be refused for any rational reason." : "Keep the program inside what the code or approval already allows, so review stays administrative and findings-based.",
    "Lead with the operator and the residents: licensed care for the town’s own older residents, near their families.",
    "Bring fiscal impact, traffic (ITE 252/254), and EMS studies to the first hearing, not in response to objections.",
    s.state === "CT" ? "Sequence wetlands first. Planning & Zoning cannot act until the wetlands commission decides." : s.state === "NY" ? "Settle lead agency and SEQRA classification at the first meeting; a positive declaration adds two quarters." : "File the CN as soon as site control and a site plan exist; it runs about 12 months in parallel.",
  ];
  const plan = steps(s, d);
  const gates = gatesFor(s, d, plan);
  const loi = loiTerms(s, d, plan, owner);
  return {
    d, like, likeBand, reasons, contacts, curated: !!cur, pathNote: cur?.path_note || null, likelihoodNote: cur?.likelihood_note || null,
    methods, framing, steps: plan, gates, loi, totalMonths: Math.max(...plan.map((x) => x.end)), sources: cur?.sources || [], asOf: cur?.researched_at || PLAYBOOK_DATE,
  };
}

const SITE_PLAN = /^Site plan|^Use variance|^Remaining approvals/;
// Pursuit spend accrues by step; each gate is a go / no-go with the cumulative dollars at risk if we walk there.
const WEIGHT: [RegExp, number][] = [
  [/^Site control/, 0.03], [/^Zoning opinion/, 0.1], [/^Staff pre/, 0.02], [/^Brief elected/, 0.01], [/^Neighbor/, 0.05],
  [/^Inland wetlands/, 0.1], [/SEQRA/, 0.16], [SITE_PLAN, 0.24], [/licens|certificate of need/i, 0.04], [/^Appeal/, 0.03], [/^Building permits/, 0],
];
export interface Gate { name: string; month: number; atRisk: number; test: string; kill: string }
function gatesFor(s: any, d: ReturnType<typeof dossier>, plan: Step[]): Gate[] {
  const w = plan.map((st) => WEIGHT.find(([r]) => r.test(st.t))?.[1] ?? 0.22); // legislative step falls through to 0.22
  const sum = w.reduce((a, b) => a + b, 0) || 1;
  const spentBy = (i: number) => d.budgetTotal * plan.slice(0, i + 1).reduce((a, _, j) => a + w[j], 0) / sum;
  const at = (re: RegExp) => plan.findIndex((x) => re.test(x.t));
  const out: Gate[] = [];
  const g = (i: number, name: string, test: string, kill: string) => { if (i >= 0) out.push({ name: `Gate ${out.length + 1} · ${name}`, month: plan[i].end, atRisk: spentBy(i), test, kill }); };
  g(at(/^Zoning opinion/), "Feasibility", `${d.path === "unknown" ? "Counsel identifies the approval path" : `Counsel confirms the approval path (${d.pathLabel.toLowerCase()})`}; the massing meets the bulk and parking limits; the Phase I and wetlands flagging are clean.`, "Walk if the use needs a rezoning the code does not contemplate, or wetlands cut the buildable area below the program.");
  const pol = Math.max(at(/^Neighbor/), at(/^Brief elected/));
  g(pol, "Political read", `Staff sees a path; ${govTitle(s).toLowerCase()} and ${isNYC(s) ? "Council member" : "a board majority"} are neutral or supportive; no organized opposition after abutter meetings.`, "Walk or re-scope if the governing body will not sponsor a legislative step, or an HOA retains counsel before filing.");
  let leg = -1; plan.forEach((x, i) => { if (i > pol && !/^Inland|^Site plan|^Use variance|^Remaining approvals|licens|certificate|^Appeal|^Building/i.test(x.t)) leg = i; });
  g(leg >= 0 ? leg : at(/^Inland wetlands/), s.state === "NY" ? isNYC(s) ? "Zoning and environmental review" : "Zoning and SEQRA" : s.state === "CT" ? "Wetlands and zoning" : "Zoning in place", s.state === "NY" ? "Negative declaration or a scoped EIS that fits the schedule; the legislative act or special permit is adopted." : "The zoning action is adopted or the wetlands permit is issued with workable conditions.", `Walk if ${s.state === "NY" ? "a positive declaration" : "further review"} or permit conditions add more than two quarters or push yield on cost below the floor.`);
  g(at(SITE_PLAN), "Approval resolution", "The resolution is adopted, and the deal still clears the hurdle with its conditions priced in (off-site traffic, utilities, EMS contribution, and affordable set-aside).", "Renegotiate land or walk if conditions add more than 3% to cost ex-land.");
  g(at(/^Appeal/), "Unappealed and licensed path", "The appeal window runs with no filing, or counsel assesses the appeal as weak; state licensing is on track.", "Close land only on unappealed approvals; extend under the contract if an appeal is filed.");
  return out;
}
function loiTerms(s: any, d: ReturnType<typeof dossier>, plan: Step[], owner: string | null): { k: string; v: string }[] {
  const months = approvalTerm(d, plan);
  return [
    { k: "Structure", v: owner ? `Fee-simple purchase from ${owner} by contract or option, priced at or below the residual, closing on approvals` : "Contract of sale or option, closing on final unappealed approvals" },
    { k: "Approval period", v: `${months} months from contract, plus two 90-day extensions for a fee credited to price; tolled during any appeal or litigation` },
    { k: "Deposits", v: "Small initial deposit, refundable through feasibility; further deposits released only at the zoning and approval gates" },
    { k: "Seller cooperation", v: "Owner signs applications, joins in the petition, and does not oppose or object; access for borings, survey, and wetlands flagging" },
    { k: "Approval definition", v: `Final unappealed approvals for at least ${s.uw.units} units of the modeled mix on conditions acceptable to buyer, plus ${s.state === "NJ" ? "DOH certificate of need" : s.state === "NY" ? "DOH licensure path" : "DPH licensing path"} confirmed` },
    { k: "Price protection", v: "Price per approved unit, with a floor and a cap; credit for off-site improvements required as conditions" },
    { k: "Pursuit budget", v: `About ${money(d.budgetTotal)} of approval costs at risk before approval (further design and the land deposit are extra; see Capital deployment); GCG controls consultants and the application` },
    { k: "Exclusivity", v: "No-shop through approvals; right of first refusal on adjacent parcels and any later phase" },
  ];
}
