"use client";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill } from "@/components/ui/Primitives";
import { BarChart, Donut } from "@/components/ui/Charts";
import { MODELS } from "@/lib/mock-data";
import { fmtNum } from "@/lib/utils";

export function ModelAnalytics() {
  const totalCost = MODELS.reduce((s, m) => s + m.cost, 0);
  const cheapest = [...MODELS].sort((a, b) => (a.cost / a.requests) - (b.cost / b.requests))[0];

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Models in use" value={MODELS.length} color="#1a6ef5" />
        <KpiCard label="Total Requests" value={MODELS.reduce((s, m) => s + m.requests, 0).toLocaleString()} color="#7c3aed" />
        <KpiCard label="Total Tokens" value={fmtNum(MODELS.reduce((s, m) => s + m.tokens, 0))} color="#00897b" />
        <KpiCard label="Total Model Cost" value={`$${totalCost.toFixed(2)}`} color="#1a6ef5" />
        <KpiCard label="Cheapest Model" value={cheapest.name.slice(0, 14)} sub={`$${(cheapest.cost / cheapest.requests).toFixed(4)}/req`} color="#16a34a" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionHeader title="Cost share by model" />
          <div className="flex gap-6 items-center">
            <Donut
              size={130}
              segments={MODELS.map((m, i) => ({
                label: m.name,
                value: m.cost,
                color: ["#1a6ef5", "#00897b", "#16a34a", "#7c3aed"][i],
              }))}
            />
            <div className="flex-1 space-y-2">
              {MODELS.map((m, i) => (
                <div key={m.name} className="flex items-center gap-2 text-xs">
                  <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: ["#1a6ef5", "#00897b", "#16a34a", "#7c3aed"][i] }} />
                  <span className="text-slate-500 flex-1 truncate">{m.name}</span>
                  <span className="font-bold text-slate-700">${m.cost.toFixed(2)}</span>
                  <span className="text-slate-400">({Math.round((m.cost / totalCost) * 100)}%)</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <SectionHeader title="Request volume by model" />
          <BarChart
            labels={MODELS.map((m) => m.name.slice(0, 12))}
            datasets={[{ name: "Requests", values: MODELS.map((m) => m.requests), color: "#7c3aed" }]}
            height={170}
          />
        </Card>
      </div>

      <Card>
        <SectionHeader title="Model comparison" sub="Full breakdown by cost and performance" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Model", "Provider", "Requests", "Total Tokens", "Avg Latency", "Input $/1K", "Output $/1K", "Total Cost", "$/Request"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODELS.map((m) => (
                <tr key={m.name} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-semibold text-slate-800">{m.name}</td>
                  <td className="px-3 py-2.5"><Pill color={m.provider === "OpenAI" ? "blue" : "purple"} size="xs">{m.provider}</Pill></td>
                  <td className="px-3 py-2.5 text-slate-700">{m.requests.toLocaleString()}</td>
                  <td className="px-3 py-2.5 text-slate-700">{fmtNum(m.tokens)}</td>
                  <td className="px-3 py-2.5 font-medium" style={{ color: m.latency > 3 ? "#f59e0b" : "#64748b" }}>{m.latency}s</td>
                  <td className="px-3 py-2.5 text-slate-400">${m.inputCost}</td>
                  <td className="px-3 py-2.5 text-slate-400">{m.outputCost ? `$${m.outputCost}` : "—"}</td>
                  <td className="px-3 py-2.5 font-bold text-brand">${m.cost.toFixed(2)}</td>
                  <td className="px-3 py-2.5 text-slate-500 font-mono">${(m.cost / m.requests).toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
