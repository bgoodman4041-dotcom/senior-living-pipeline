import { ATCO, GCG } from "@/lib/brand";

/** Great Captain Group wordmark. `h` is its height in px. `stacked` uses the two-line mark with the lighthouse. */
export function GcgLogo({ h = 22, dark = false, stacked = false, className = "" }: { h?: number; dark?: boolean; stacked?: boolean; className?: string }) {
  const src = stacked ? (dark ? GCG.markWhite : GCG.mark) : dark ? GCG.lineWhite : GCG.line;
  const ratio = stacked ? GCG.markRatio : GCG.lineRatio;
  return <img src={src} alt={GCG.name} className={`gcg-logo${className ? ` ${className}` : ""}`} width={Math.round(h * ratio)} height={h} />;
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
