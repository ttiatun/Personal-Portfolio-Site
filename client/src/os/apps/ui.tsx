import type { ReactNode } from "react";

export function Dot({ color }: { color: string }) {
  return <span className="inline-block w-2 h-2 rounded-full flex-none" style={{ background: color }} />;
}

export function DemoBadge() {
  return (
    <span
      title="Illustrative data. Real numbers are set in client/src/os/data/portfolio.ts"
      className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-current opacity-50"
    >
      demo data
    </span>
  );
}

export function Sparkline({ data, color = "currentColor", height = 36 }: { data: number[]; color?: string; height?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * 100},${100 - ((v - min) / (max - min || 1)) * 90 - 5}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: "100%", height }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div>
      <div className="text-[12px] opacity-60">{label}</div>
      <div className="text-2xl font-semibold tabular-nums mt-0.5">{value}</div>
      {sub && <div className="text-[12px] mt-0.5">{sub}</div>}
    </div>
  );
}

export const fmt = (n: number) => (n >= 1_000_000 ? (n / 1_000_000).toFixed(1) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n));
