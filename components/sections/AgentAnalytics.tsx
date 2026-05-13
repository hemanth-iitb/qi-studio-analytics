"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill, MiniBar, Btn } from "@/components/ui/Primitives";
import { BarChart } from "@/components/ui/Charts";
import { AGENTS, DAYS } from "@/lib/mock-data";
import type { Agent } from "@/types";
import { fmtNum } from "@/lib/utils";

function AgentDrilldown({ agent, onBack }: { agent: Agent; onBack: () => void }) {
  return (
    <div className="space-y-4">
      <button onClick={onBack} className="text-xs text-brand font-semibold flex items-center gap-1 hover:underline">
        ← Back to all agents
      </button>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl shrink-0">🤖</div>
        <div>
          <h2 className="text-base font-bold text-slate-800">{agent.name}</h2>
          <div className="flex gap-2 mt-1">
            <Pill color={agent.env === "PROD" ? "green" : "amber"}>{agent.env}</Pill>
            <Pill color="gray">{agent.dept}</Pill>
            <Pill color="blue">{agent.model}</Pill>
          </div>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total Executions" value={agent.execs.toLocaleString()} color="#1a6ef5" />
        <KpiCard label="Total Tokens" value={fmtNum(agent.tokens)} color="#7c3aed" />
        <KpiCard label="Total Cost" value={`$${agent.cost.toFixed(2)}`} color="#1a6ef5" />
        <KpiCard label="Avg Cost / Exec" value={`$${agent.avgCost.toFixed(4)}`} color="#00897b" />
        <KpiCard label="Avg Latency" value={`${agent.latency}s`} color={agent.latency > 5 ? "#ef4444" : "#f59e0b"} />
        <KpiCard label="Success Rate" value={`${agent.success}%`} color="#16a34a" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionHeader title="Token breakdown" />
          {[["Prompt tokens", 0.68, "#1a6ef5"], ["Completion tokens", 0.24, "#00897b"], ["Retrieval tokens", 0.08, "#7c3aed"]].map(([l, pct, c]) => (
            <div key={String(l)} className="flex items-center gap-3 mb-3">
              <span className="text-xs text-slate-600 w-36 shrink-0">{l}</span>
              <div className="flex-1"><MiniBar pct={Number(pct) * 100} color={String(c)} /></div>
              <span className="text-xs font-semibold text-slate-700 w-8 text-right">{Math.round(Number(pct) * 100)}%</span>
            </div>
          ))}
        </Card>
        <Card>
          <SectionHeader title="Cost breakdown" />
          {[["Model cost", agent.cost * 0.86, "#1a6ef5"], ["Embedding cost", agent.cost * 0.10, "#00897b"], ["Tool / API cost", agent.cost * 0.04, "#f59e0b"]].map(([l, v, c]) => (
            <div key={String(l)} className="flex items-center gap-3 mb-3">
              <span className="text-xs text-slate-600 w-36 shrink-0">{l}</span>
              <div className="flex-1"><MiniBar pct={(Number(v) / agent.cost) * 100} color={String(c)} /></div>
              <span className="text-xs font-semibold text-slate-700 w-12 text-right">${Number(v).toFixed(2)}</span>
            </div>
          ))}
        </Card>
      </div>

      <Card>
        <SectionHeader title="Daily execution trend" sub="Past 7 days" />
        <BarChart
          labels={DAYS}
          datasets={[{
            name: "Executions",
            values: DAYS.map(() => Math.floor((agent.execs / 7) * (0.5 + Math.random() * 1))),
            color: "#1a6ef5",
          }]}
          height={140}
        />
      </Card>
    </div>
  );
}

export function AgentAnalytics() {
  const [selected, setSelected] = useState<number | null>(null);

  if (selected !== null) {
    return <AgentDrilldown agent={AGENTS[selected]} onBack={() => setSelected(null)} />;
  }

  const totalCost = AGENTS.reduce((s, a) => s + a.cost, 0);

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total Agents" value={AGENTS.length} color="#1a6ef5" />
        <KpiCard label="PROD Agents" value={AGENTS.filter((a) => a.env === "PROD").length} color="#16a34a" />
        <KpiCard label="Total Executions" value={fmtNum(AGENTS.reduce((s, a) => s + a.execs, 0))} color="#7c3aed" />
        <KpiCard label="Total Tokens" value={fmtNum(AGENTS.reduce((s, a) => s + a.tokens, 0))} color="#00897b" />
        <KpiCard label="Total Cost" value={`$${totalCost.toFixed(2)}`} color="#1a6ef5" />
      </div>

      <Card>
        <SectionHeader title="All agents" sub="Click any row to drilldown" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Agent name", "Dept", "Env", "Model", "Executions", "Tokens", "Success %", "Avg Latency", "Total Cost"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((a, i) => (
                <tr key={a.id} onClick={() => setSelected(i)} className="border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
                  <td className="px-3 py-2.5 font-semibold text-brand text-xs">{a.name}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
