"use client";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill } from "@/components/ui/Primitives";
import { BarChart, HBar } from "@/components/ui/Charts";
import { AGENTS, MODELS, DAYS, COST_DATA } from "@/lib/mock-data";
import { fmtNum } from "@/lib/utils";

const DEPT_COSTS = [
  { dept: "Procurement", cost: 44.2, color: "#1a6ef5" },
  { dept: "Legal", cost: 13.94, color: "#7c3aed" },
  { dept: "Risk", cost: 10.88, color: "#f59e0b" },
  { dept: "IT", cost: 7.14, color: "#00897b" },
  { dept: "Engineering", cost: 3.38, color: "#16a34a" },
];

export function CostAnalytics() {
  const agentTotalCost = AGENTS.reduce((s, a) => s + a.cost, 0);

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total Spend (7d)" value={`$${agentTotalCost.toFixed(2)}`} sub="+14% vs prev" color="#1a6ef5" deltaUp />
        <KpiCard label="Projected Monthly" value="$257.6" sub="at current rate" color="#f59e0b" />
        <KpiCard label="Avg Cost / Session" value="$0.013" sub="all agents" color="#00897b" />
        <KpiCard label="Avg Cost / User" value="$11.98" sub="per active user" color="#7c3aed" />
        <KpiCard label="Highest Cost Agent" value="$41.20" sub="intelligent-buying-orch" color="#ef4444" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionHeader title="Daily spend trend" sub="GEP AI Units" />
          <BarChart
            labels={DAYS}
            datasets={[{ name: "Cost", values: COST_DATA, color: "#1a6ef5" }]}
            height={170}
            currency
          />
        </Card>
        <Card>
          <SectionHeader title="Cost by department" />
          <div className="pt-2">
            {DEPT_COSTS.map((d) => (
              <HBar key={d.dept} label={d.dept} value={d.cost} max={45} color={d.color} prefix="$" />
            ))}
          </div>
        </Card>
      </div>

      {/* Model table */}
      <Card>
        <SectionHeader title="Cost breakdown by model" sub="Requests · tokens · spend" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Model", "Provider", "Requests", "Total Tokens", "Input $/1K", "Output $/1K", "Total Cost", "$/Request"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">{h}</th>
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
                  <td className="px-3 py-2.5 text-slate-400">${m.inputCost}</td>
                  <td className="px-3 py-2.5 text-slate-400">{m.outputCost ? `$${m.outputCost}` : "—"}</td>
                  <td className="px-3 py-2.5 font-bold text-brand">${m.cost.toFixed(2)}</td>
                  <td className="px-3 py-2.5 text-slate-500">${(m.cost / m.requests).toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Agent cost ledger */}
      <Card>
        <SectionHeader title="Agent cost ledger" sub="Full breakdown" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Agent", "Dept", "Env", "Model", "Executions", "Tokens", "Success %", "Avg Latency", "Total Cost", "Share"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...AGENTS].sort((a, b) => b.cost - a.cost).map((a) => (
                <tr key={a.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-semibold text-slate-800 text-xs max-w-[200px] truncate">{a.name}</td>
                  <td className="px-3 py-2.5"><Pill color="gray" size="xs">{a.dept}</Pill></td>
                  <td className="px-3 py-2.5"><Pill color={a.env === "PROD" ? "green" : "amber"} size="xs">{a.env}</Pill></td>
                  <td className="px-3 py-2.5"><Pill color="blue" size="xs">{a.model}</Pill></td>
                  <td className="px-3 py-2.5 text-slate-700">{a.execs.toLocaleString()}</td>
                  <td className="px-3 py-2.5 text-slate-700">{fmtNum(a.tokens)}</td>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: a.success > 97 ? "#16a34a" : a.success > 94 ? "#f59e0b" : "#ef4444" }}>
                    {a.success}%
                  </td>
                  <td className="px-3 py-2.5" style={{ color: a.latency > 5 ? "#ef4444" : "#64748b" }}>{a.latency}s</td>
                  <td className="px-3 py-2.5 font-bold" style={{ color: a.cost > 20 ? "#ef4444" : a.cost > 5 ? "#f59e0b" : "#0f172a" }}>
                    ${a.cost.toFixed(2)}
                  </td>
                  <td className="px-3 py-2.5 w-24">
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 bg-slate-100 rounded-sm h-1.5">
                        <div className="h-1.5 rounded-sm bg-brand" style={{ width: `${(a.cost / 42) * 100}%` }} />
                      </div>
                      <span className="text-[10px] text-slate-400 w-6">{Math.round((a.cost / agentTotalCost) * 100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

}
