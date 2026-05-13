"use client";
import {
  BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend,
} from "recharts";

// ── BarChart ──────────────────────────────────────────────────────────────────
interface BarChartProps {
  labels: string[];
  datasets: { values: number[]; color: string; name: string }[];
  height?: number;
  currency?: boolean;
  stacked?: boolean;
}
export function BarChart({ labels, datasets, height = 180, currency = false, stacked = false }: BarChartProps) {
  const data = labels.map((label, i) => {
    const entry: Record<string, string | number> = { label };
    datasets.forEach((ds) => { entry[ds.name] = ds.values[i] ?? 0; });
    return entry;
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ReBarChart data={data} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#94a3b8", fontFamily: "Poppins" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 10, fill: "#94a3b8", fontFamily: "Poppins" }} axisLine={false} tickLine={false}
          tickFormatter={(v) => currency ? `$${v}` : v} />
        <Tooltip
          contentStyle={{ fontSize: 11, fontFamily: "Poppins", border: "1px solid #e2e8f0", borderRadius: 8 }}
          formatter={(v: number) => [currency ? `$${v.toFixed(2)}` : v, ""]}
        />
        {datasets.map((ds) => (
          <Bar key={ds.name} dataKey={ds.name} fill={ds.color} stackId={stacked ? "s" : undefined} radius={stacked ? [0, 0, 0, 0] : [3, 3, 0, 0]} maxBarSize={36} />
        ))}
      </ReBarChart>
    </ResponsiveContainer>
  );
}

// ── Donut ─────────────────────────────────────────────────────────────────────
interface DonutSegment { label: string; value: number; color: string }
interface DonutProps { segments: DonutSegment[]; size?: number }
export function Donut({ segments, size = 120 }: DonutProps) {
  return (
    <PieChart width={size} height={size}>
      <Pie data={segments} dataKey="value" cx="50%" cy="50%" innerRadius="55%" outerRadius="80%" paddingAngle={2}>
        {segments.map((s, i) => <Cell key={i} fill={s.color} />)}
      </Pie>
      <Tooltip contentStyle={{ fontSize: 11, fontFamily: "Poppins", border: "1px solid #e2e8f0", borderRadius: 8 }}
        formatter={(v: number) => [`$${Number(v).toFixed(2)}`, ""]}
      />
    </PieChart>
  );
}

// ── HorizontalBar (single bar with label) ────────────────────────────────────
interface HBarProps {
  label: string;
  value: number;
  max: number;
  color?: string;
  suffix?: string;
  prefix?: string;
  avatar?: string;
}
export function HBar({ label, value, max, color = "#1a6ef5", suffix = "", prefix = "", avatar }: HBarProps) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex items-center gap-3 mb-2.5">
      {avatar && (
        <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-xs font-bold text-blue-800 shrink-0">
          {avatar}
        </div>
      )}
      <div className="text-xs text-slate-600 truncate shrink-0" style={{ width: avatar ? 160 : 130 }}>{label}</div>
      <div className="flex-1 bg-slate-100 rounded-sm h-1.5">
        <div className="h-1.5 rounded-sm transition-all duration-300" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="text-xs font-semibold text-slate-700 text-right shrink-0 w-12">
        {prefix}{typeof value === "number" && !Number.isInteger(value) ? value.toFixed(2) : value.toLocaleString()}{suffix}
      </div>
    </div>
  );
}
