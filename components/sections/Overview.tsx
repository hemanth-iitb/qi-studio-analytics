"use client";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill, Btn } from "@/components/ui/Primitives";
import { BarChart, Donut, HBar } from "@/components/ui/Charts";
import { AGENTS, ALERTS, RECOMMENDATIONS, DAYS, COST_GPT41, COST_EMBED, MODELS } from "@/lib/mock-data";
import { fmtNum } from "@/lib/utils";

export function Overview() {
  const totalCost = AGENTS.reduce((s, a) => s + a.cost, 0);
  const totalTokens = AGENTS.reduce((s, a) => s + a.tokens, 0);

  const typeEmoji: Record<string, string> = { cost: "💰", prompt: "✍️", knowledge: "📚", cache: "⚡", chunk: "🔧" };

  return (
    <div className="space-y-4">
      {/* KPIs */}
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total AI Unit Cost" value={`$${totalCost.toFixed(2)}`} sub="+14% vs prev 7d" color="#1a6ef5" deltaUp />
        <KpiCard label="Budget Remaining" value="$100.0K" sub="99.94% left" color="#16a34a" />
        <KpiCard label="Total Tokens" value={fmtNum(totalTokens)} sub="Input + Output + Embed" color="#7c3aed" />
        <KpiCard label="Active Agents" value={AGENTS.filter(a => a.env === "PROD").length} sub="3 environments" color="#0f172a" />
        <KpiCard label="Total Sessions" value="4,692" sub="362 unique users" color="#0f172a" />
        <KpiCard label="Avg Latency" value="3.1s" sub="+0.4s vs prev" color="#f59e0b" deltaDown />
        <KpiCard label="Error Rate" value="2.8%" sub="-0.3% vs prev" color="#ef4444" deltaUp />
        <KpiCard label="Governance Alerts" value="5" sub="2 high severity" color="#ef4444" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <SectionHeader title="Daily AI unit cost" sub="Last 7 days · stacked by model" />
          <div className="flex gap-4 mb-3">
            {[["gpt-4.1", "#1a6ef5"], ["text-embedding", "#00897b"]].map(([l, c]) => (
              <span key={l} className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
          <BarChart
            labels={DAYS}
            datasets={[
              { name: "gpt-4.1", values: COST_GPT41, color: "#1a6ef5" },
              { name: "text-embedding", values: COST_EMBED, color: "#00897b" },
            ]}
            height={170}
            currency
            stacked
          />
        </Card>

        <Card>
          <SectionHeader title="Cost by model" />
          <div className="flex flex-col items-center gap-3">
            <Donut size={110} segments={MODELS.map((m, i) => ({
              label: m.name, value: m.cost,
              color: ["#1a6ef5", "#00897b", "#16a34a", "#7c3aed"][i],
            }))} />
            <div className="w-full space-y-1.5">
              {MODELS.map((m, i) => (
                <div key={m.name} className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-sm shrink-0" style={{ background: ["#1a6ef5", "#00897b", "#16a34a", "#7c3aed"][i] }} />
                  <span className="text-slate-500 flex-1 truncate">{m.name}</span>
                  <span className="font-semibold text-slate-700">${m.cost.toFixed(2)}</span>
                  <span className="text-slate-400">({Math.round((m.cost / 75.92) * 100)}%)</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Two col row */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionHeader title="Top agents by cost" />
          {[...AGENTS].sort((a, b) => b.cost - a.cost).slice(0, 5).map((a) => (
            <HBar key={a.id} label={a.name} value={a.cost} max={42} color="#1a6ef5" prefix="$" />
          ))}
        </Card>

        <Card>
          <SectionHeader title="Recent alerts" />
          <div className="space-y-3">
            {ALERTS.slice(0, 4).map((a) => (
              <div key={a.id} className="flex gap-2.5 items-start">
                <span className="text-base shrink-0 mt-0.5">{a.sev === "high" ? "🔴" : a.sev === "medium" ? "🟡" : "🟢"}</span>
                <div className="flex-1">
                  <p className="text-xs text-slate-700 leading-snug">{a.msg}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Optimization strip */}
      <Card>
        <SectionHeader title="Optimization opportunities" sub="AI-powered recommendations" />
        <div className="grid grid-cols-3 gap-3">
          {RECOMMENDATIONS.slice(0, 3).map((r) => (
            <div key={r.id} className="p-3 border border-slate-200 rounded-lg bg-slate-50/50">
              <div className="flex justify-between items-start mb-2">
                <Pill color={r.type === "cost" ? "blue" : r.type === "prompt" ? "amber" : r.type === "cache" ? "teal" : "gray"} size="xs">
                  {r.type}
                </Pill>
                <span className="text-xs font-bold text-emerald-600">{r.saving}</span>
              </div>
              <p className="text-xs font-semibold text-slate-800 mb-1">{r.title}</p>
              <p className="text-[11px] text-slate-500 leading-snug">{r.desc.slice(0, 80)}…</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
