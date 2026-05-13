"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill } from "@/components/ui/Primitives";
import { RECOMMENDATIONS } from "@/lib/mock-data";

const TYPE_EMOJI: Record<string, string> = {
  cost: "💰", prompt: "✍️", knowledge: "📚", cache: "⚡", chunk: "🔧",
};

export function OptimizationCenter() {
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [dismissed, setDismissed] = useState<Record<string, boolean>>({});

  const totalSavings = RECOMMENDATIONS.reduce((s, r) => s + parseFloat(r.saving), 0);
  const appliedCount = Object.values(applied).filter(Boolean).length;

  const visible = RECOMMENDATIONS.filter((r) => !dismissed[r.id]);

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total Opportunities" value={RECOMMENDATIONS.length} color="#1a6ef5" />
        <KpiCard label="Potential Monthly Savings" value={`$${totalSavings.toFixed(1)}/mo`} color="#16a34a" />
        <KpiCard label="High Impact" value={RECOMMENDATIONS.filter((r) => r.impact === "high").length} color="#f59e0b" />
        <KpiCard label="Applied" value={appliedCount} color="#00897b" />
      </div>

      <div className="space-y-3">
        {visible.map((r) => (
          <Card key={r.id}>
            <div className="flex gap-4 items-start">
              <span className="text-3xl shrink-0 mt-0.5">{TYPE_EMOJI[r.type]}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                  <h3 className="text-sm font-bold text-slate-800">{r.title}</h3>
                  <Pill color={r.impact === "high" ? "red" : r.impact === "medium" ? "amber" : "gray"}>
                    {r.impact} impact
                  </Pill>
                  <Pill color={r.type === "cost" ? "blue" : r.type === "prompt" ? "purple" : r.type === "knowledge" ? "teal" : "green"} size="xs">
                    {r.type}
                  </Pill>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-3">{r.desc}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-bold text-emerald-600">Savings: {r.saving}</span>
                  {!applied[r.id] ? (
                    <button
                      onClick={() => setApplied((p) => ({ ...p, [r.id]: true }))}
                      className="text-xs px-4 py-1.5 bg-brand text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                      Apply recommendation
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600">✓ Applied</span>
                  )}
                  <button
                    onClick={() => setDismissed((p) => ({ ...p, [r.id]: true }))}
                    className="text-xs px-3 py-1.5 border border-slate-200 rounded-lg text-slate-400 hover:bg-slate-50 transition-colors"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {visible.length === 0 && (
          <Card>
            <div className="py-8 text-center">
              <p className="text-2xl mb-2">🎉</p>
              <p className="text-sm font-semibold text-slate-700">All recommendations actioned!</p>
              <p className="text-xs text-slate-400 mt-1">New recommendations will appear here as AI detects optimization opportunities.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
