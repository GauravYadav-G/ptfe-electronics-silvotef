import { useMemo } from "react";
import { cn } from "@/utils/cn";

/** Concentric cable cross-section — conductor / insulation / jacket. */
export function Koru({ className, dir = 1 }: { className?: string; dir?: 1 | -1 }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("block", className)} fill="none" aria-hidden>
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
      <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
      <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1.6" opacity="0.85" />
      <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.55" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + (dir === 1 ? 0 : Math.PI / 12);
        const r1 = 36;
        const r2 = 45;
        return (
          <line
            key={i}
            x1={50 + r1 * Math.cos(a)}
            y1={50 + r1 * Math.sin(a)}
            x2={50 + r2 * Math.cos(a)}
            y2={50 + r2 * Math.sin(a)}
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.45"
          />
        );
      })}
    </svg>
  );
}

/**
 * Technical drawing sheet — a field of cross-sections, wave traces and
 * dimension marks used as a large watermark.
 */
export function KoruField({ className }: { className?: string }) {
  const nodes = useMemo(() => {
    const list: { cx: number; cy: number; r: number; rings: number }[] = [
      { cx: 22, cy: 28, r: 15, rings: 3 },
      { cx: 62, cy: 18, r: 11, rings: 2 },
      { cx: 100, cy: 30, r: 14, rings: 3 },
      { cx: 138, cy: 20, r: 10, rings: 2 },
      { cx: 40, cy: 62, r: 12, rings: 2 },
      { cx: 82, cy: 58, r: 16, rings: 3 },
      { cx: 120, cy: 62, r: 12, rings: 2 },
      { cx: 150, cy: 58, r: 9, rings: 2 },
    ];
    return list;
  }, []);

  const trace = useMemo(() => {
    // a damped sine trace across the sheet
    let d = "";
    for (let x = 0; x <= 160; x += 2) {
      const y = 40 + Math.sin(x / 6) * 9 * Math.exp(-x / 130) + Math.sin(x / 22) * 3;
      d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(2)}`;
    }
    return d;
  }, []);

  return (
    <svg
      viewBox="0 0 160 90"
      className={cn("block", className)}
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      {nodes.map((n, i) => (
        <g key={i} opacity="0.8">
          {Array.from({ length: n.rings }).map((_, j) => (
            <circle
              key={j}
              cx={n.cx}
              cy={n.cy}
              r={n.r - j * (n.r / (n.rings + 1.4))}
              stroke="currentColor"
              strokeWidth="0.9"
            />
          ))}
          <line
            x1={n.cx - n.r - 5}
            y1={n.cy}
            x2={n.cx + n.r + 5}
            y2={n.cy}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.5"
          />
        </g>
      ))}
      <path d={trace} stroke="currentColor" strokeWidth="0.8" opacity="0.75" />
    </svg>
  );
}

/** Company wordmark. */
export function Wordmark({ className, tight = false }: { className?: string; tight?: boolean }) {
  return (
    <div className={cn("flex flex-col items-center leading-none", className)}>
      <span
        className="font-display font-light text-bone"
        style={{ letterSpacing: tight ? "0.3em" : "0.36em" }}
      >
        PTFE ELECTRONICS
      </span>
      <span
        className="mt-[0.6em] font-mono text-[0.3em] font-light text-copper/85"
        style={{ letterSpacing: "0.6em" }}
      >
PVT. LTD.
      </span>
    </div>
  );
}
