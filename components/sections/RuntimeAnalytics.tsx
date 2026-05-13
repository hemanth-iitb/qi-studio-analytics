"use client";
import { useState, useEffect } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill } from "@/components/ui/Primitives";
import { BarChart, HBar } from "@/components/ui/Charts";
import { AGENTS, DAYS, REQ_LLM, REQ_EMBED } from "@/lib/mock-data";

export function RuntimeAnalytics() {
  const [live, setLive] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, [live]);

  const liveReqs = 12 + (tick % 7);
  const concurrentSessions = 3 + (tick % 4);
  const rpm = 8 + (tick % 11);

  return (
    <div className="space-y-4">
      {/* Live toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setLive((l) => !l)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
            live ? "bg-emerald-50 border-emerald-300 text-emerald-700" : "bg-white border-slate-200 text-slate-500"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${live ? "bg-emerald-500 pulse-dot" : "bg-slate-300"}`} />
          {live ? "LIVE" : "PAUSED"}
        </button>
        <span className="text-xs text-slate-400">Auto-refreshing every 2s · Last update: just now</span>
      </div>

      {/* KPIs */}
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Active Requests" value={liveReqs} sub="in flight now" color="#1a6ef5" />
        <KpiCard label="Concurrent Sessions" value={concurrentSessions} color="#00897b" />
        <KpiCard label="Requests / min" value={rpm} color="#7c3aed" />
        <KpiCard label="Avg Latency (now)" value="3.4s" color="#f59e0b" />
        <KpiCard label="Errors (last 1h)" value="4" color="#ef4444" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionHeader title="Request volume" sub="Calls per day" />
          <div className="flex gap-4 mb-3">
            {[["LLM calls", "#1a6ef5"], ["Embeddings", "#00897b"]].map(([l, c]) => (
              <span key={l} className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
          <BarChart
            labels={DAYS}
            datasets={[
              { name: "LLM calls", values: REQ_LLM, color: "#1a6ef5" },
              { name: "Embeddings", values: REQ_EMBED, color: "#00897b" },
            ]}
            height={160}
            stacked
          />
        </Card>

        <Card>
          <SectionHeader title="Latency by agent" sub="Avg response time · color = severity" />
          {AGENTS.slice(0, 7).map((a) => (
            <HBar
              key={a.id}
              label={a.name}
              value={a.latency}
              max={8}
              color={a.latency > 5 ? "#ef4444" : a.latency > 3.5 ? "#f59e0b" : "#16a34a"}
              suffix="s"
            />
          ))}
        </Card>
      </div>

      {/* Live feed table */}
      <Card>
        <SectionHeader title="Live activity feed" sub="Last 10 executions" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Time", "Agent", "User", "Model", "Tokens", "Latency", "Cost", "Status"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 8 }).map((_, i) => {
                const agent = AGENTS[i % AGENTS.length];
                const ok = i !== 3 && i !== 6;
                const mins = i * 3 + (tick % 3);
                return (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-3 py-2.5 text-slate-400">{mins}m ago</td>
                    <td className="px-3 py-2.5 text-slate-700 max-w-[160px] truncate">{agent.name}</td>
                    <td className="px-3 py-2.5 text-slate-400 font-mono text-[10px]">dev.admin@gep.com</td>
                    <td className="px-3 py-2.5"><Pill color="blue" size="xs">{agent.model}</Pill></td>
                    <td className="px-3 py-2.5 text-slate-700">{(Math.floor(Math.random() * 4000) + 800 + tick).toLocaleString()}</td>
                    <td className="px-3 py-2.5" style={{ color: agent.latency > 5 ? "#ef4444" : "#64748b" }}>{agent.latency}s</td>
                    <td className="px-3 py-2.5 text-slate-700">${(Math.random() * 0.1).toFixed(4)}</td>
                    <td className="px-3 py-2.5"><Pill color={ok ? "green" : "red"} size="xs">{ok ? "OK" : "ERR"}</Pill></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
