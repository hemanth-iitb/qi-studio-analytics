"use client";

interface KpiCardProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
  icon?: React.ReactNode;
  deltaUp?: boolean;
  deltaDown?: boolean;
}

export function KpiCard({ label, value, sub, color = "#1a6ef5", icon, deltaUp, deltaDown }: KpiCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1 min-w-[140px]">
      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5 font-medium">
        {icon && <span className="text-sm">{icon}</span>}
        {label}
      </div>
      <div className="text-2xl font-bold tracking-tight" style={{ color }}>
        {value}
      </div>
      {sub && (
        <div className={`text-xs mt-1 font-medium ${deltaUp ? "text-emerald-600" : deltaDown ? "text-red-500" : "text-slate-400"}`}>
          {deltaUp && "↑ "}{deltaDown && "↓ "}{sub}
        </div>
      )}
    </div>
  );
}
