"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill } from "@/components/ui/Primitives";
import { BUDGETS } from "@/lib/mock-data";

export function BudgetsQuotas() {
  const [quotas, setQuotas] = useState(BUDGETS);

  const nearLimit = quotas.filter((b) => (b.used / b.limit) > 0.75).length;
  const totalBudget = quotas.reduce((s, b) => s + b.limit, 0);
  const totalUsed = quotas.reduce((s, b) => s + b.used, 0);

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Active Quotas" value={quotas.length} color="#1a6ef5" />
        <KpiCard label="Near Limit (>75%)" value={nearLimit} sub="requires attention" color="#ef4444" />
        <KpiCard
          label="Total Budget"
          value={totalBudget >= 1000 ? `$${(totalBudget / 1000).toFixed(1)}K` : `$${totalBudget}`}
          color="#16a34a"
        />
        <KpiCard
          label="Total Consumed"
          value={`$${totalUsed.toFixed(2)}`}
          sub={`${((totalUsed / totalBudget) * 100).toFixed(2)}% of budget`}
          color="#00897b"
        />
      </div>

      <div className="space-y-3">
        {quotas.map((b, i) => {
          const pct = (b.used / b.limit) * 100;
          const barColor = pct > 80 ? "#ef4444" : pct > 60 ? "#f59e0b" : "#16a34a";
          const remaining = b.limit - b.used;

          return (
            <Card key={i}>
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                    <span className="text-sm font-semibold text-slate-800">{b.name}</span>
                    <Pill color="gray" size="xs">{b.dept}</Pill>
                    <Pill color={b.type === "hard" ? "red" : "amber"} size="xs">{b.type} limit</Pill>
                    {pct > 75 && <Pill color="red" size="xs">⚠ Near limit</Pill>}
                  </div>

                  {/* Progress bar */}
                  <div className="bg-slate-100 rounded-sm h-2.5 mb-2">
                    <div
                      className="h-2.5 rounded-sm transition-all duration-500"
                      style={{ width: `${Math.min(pct, 100)}%`, background: barColor }}
                    />
                  </div>

                  {/* Labels */}
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">${b.used.toFixed(2)} used</span>
                    <span className="font-bold" style={{ color: barColor }}>{pct.toFixed(1)}% of ${b.limit >= 1000 ? (b.limit / 1000).toFixed(0) + "K" : b.limit}</span>
                    <span className="text-slate-400">${remaining.toFixed(2)} remaining</span>
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
                    Edit limit
                  </button>
                  <button className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
                    Set alert
                  </button>
                </div>
              </div>
            </Card>
          );
        })}

        {/* Add new */}
        <button className="w-full py-3.5 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-400 hover:border-brand hover:text-brand transition-colors">
          + Add new quota
        </button>
      </div>
    </div>
  );
}
