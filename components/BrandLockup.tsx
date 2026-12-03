import { ATCO, GCG } from "@/lib/brand";

/** Great Captain Group wordmark. `h` is its height in px. */
export function GcgLogo({ h = 44, dark = false, className = "" }: { h?: number; dark?: boolean; className?: string }) {
  return <img src={dark ? GCG.logoWhite : GCG.logo} alt={GCG.name} className={`gcg-logo${className ? ` ${className}` : ""}`} width={Math.round(h * GCG.ratio)} height={h} />;
}

/** "In affiliation with [ATCO logo]": the affiliate credit for footers and document feet. */
export function AtcoAffiliate({ h = 26, className = "" }: { h?: number; className?: string }) {
  return (
    <span className={`affiliate${className ? ` ${className}` : ""}`}>
      <span className="affiliate-label">In affiliation with</span>
      <span className="affiliate-chip"><img src={ATCO.logo} alt={ATCO.name} width={Math.round(h * ATCO.ratio)} height={h} /></span>
    </span>
  );
}
