import { GCG } from "@/lib/brand";

/** Great Captain Group wordmark. `h` is its height in px. `stacked` uses the two-line mark with the lighthouse. */
export function GcgLogo({ h = 22, dark = false, stacked = false, className = "" }: { h?: number; dark?: boolean; stacked?: boolean; className?: string }) {
  const src = stacked ? (dark ? GCG.markWhite : GCG.mark) : dark ? GCG.lineWhite : GCG.line;
  const ratio = stacked ? GCG.markRatio : GCG.lineRatio;
  return <img src={src} alt={GCG.name} className={`gcg-logo${className ? ` ${className}` : ""}`} width={Math.round(h * ratio)} height={h} />;
}
