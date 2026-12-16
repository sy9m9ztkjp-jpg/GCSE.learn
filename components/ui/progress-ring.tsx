import { cn } from "@/lib/utils";

/**
 * Circular progress in the current subject colour. The percentage is printed
 * in the middle and exposed to screen readers, so colour is never the only cue.
 */
export function ProgressRing({
  value,
  size = 64,
  stroke = 8,
  label,
  className,
}: {
  value: number; // 0–100
  size?: number;
  stroke?: number;
  label: string; // e.g. "Maths progress"
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--hair)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--subject)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          className="transition-[stroke-dashoffset] duration-300 ease-out"
        />
      </svg>
      <span className="absolute font-display text-sm font-bold">{pct}%</span>
    </div>
  );
}
