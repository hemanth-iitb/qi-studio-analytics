"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill, Btn } from "@/components/ui/Primitives";
import { ALERTS, AGENTS, MODELS } from "@/lib/mock-data";

export function Governance() {
  const [acked, setAcked] = useState<Record<string, boolean>>({});

  const QUOTAS = [
    { label: "Org monthly", used: 59.92, limit: 100000 },
    { label: "Legal department", used: 390, limit: 500 },
    { label: "Per-user daily", used: 3.38, limit: 10 },
    { label: "Knowledge ingestion", used: 0.08, limit: 50 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Active Alerts" value={ALERTS.length} sub="2 high severity" color="#ef4444" />
        <KpiCard label="PII Events" value="3" sub="last 7 days" color="#ef4444" />
        <KpiCard label="Unsafe Prompts Blocked" value="0" sub="all clear" color="#16a34a" />
        <KpiCard label="Token Quota Usage" value="0.06%" sub="$59.92 / $100K" color="#00897b" />
        <KpiCard label="Audit Log Entries" value="12,841" color="#7c3aed" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Alert center */}
        <Card>
          <SectionHeader title="Alert center" sub="Anomalies, spikes, compliance" />
          <div className="space-y-3">
            {ALERTS.map((a) => (
              <div
                key={a.id}
                className={`flex gap-3 items-start rounded-xl px-3 py-2.5 border ${
                  a.sev === "high"
                    ? "bg-red-50 border-red-200"
                    : a.sev === "medium"
                    ? "bg-amber-50 border-amber-200"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <span className="text-base shrink-0 mt-0.5">{a.sev === "high" ? "🔴" : a.sev === "medium" ? "🟡" : "🟢"}</span>
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-800">{a.msg}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{a.time}</p>
                </div>
                {!acked[a.id] ? (
                  <button
                    onClick={() => setAcked((p) => ({ ...p, [a.id]: true }))}
                    className="text-[11px] px-2 py-1 border border-slate-300 rounded-md text-slate-500 hover:bg-white shrink-0 transition-colors"
                  >
                    Ack
                  </button>
                ) : (
                  <span className="text-xs text-emerald-600 font-semibold shrink-0">✓ Ack&apos;d</span>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Budget controls */}
        <Card>
          <SectionHeader title="Budget & quota controls" />
          <div className="space-y-4 pt-1">
            {QUOTAS.map((q) => {
              const pct = (q.used / q.limit) * 100;
              const color = pct > 80 ? "#ef4444" : pct > 60 ? "#f59e0b" : "#16a34a";
              return (
                <div key={q.label}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs text-slate-700 font-medium">{q.label}</span>
                    <span className="text-xs text-slate-400">${q.used.toFixed(2)} / ${q.limit >= 1000 ? (q.limit / 1000).toFixed(0) + "K" : q.limit}</span>
                  </div>
                  <div className="bg-slate-100 rounded-sm h-2">
                    <div className="h-2 rounded-sm transition-all" style={{ width: `${pct}%`, background: color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Audit log */}
      <Card>
        <SectionHeader title="Audit log" sub="Last 8 actions" actions={<Btn>Export full log</Btn>} />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Timestamp", "User", "Action", "Agent / Resource", "Tokens", "Model", "Outcome"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 8 }).map((_, i) => {
                const agent = AGENTS[i % AGENTS.length];
                const model = MODELS[i % MODELS.length];
                const isPii = i === 3;
                const ok = !isPii;
                return (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-mono text-[10px] text-slate-400">
                      2026-05-0{8 - Math.floor(i / 2)} {10 + i}:{(10 + i).toString().padStart(2, "0")}:3{i}Z
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[10px] text-slate-500">dev.admin@gep.com</td>
                    <td className="px-3 py-2.5">
                      <Pill color={isPii ? "red" : "gray"} size="xs">{isPii ? "pii_detected" : "agent_exec"}</Pill>
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 text-[11px] max-w-[160px] truncate">{agent.name}</td>
                    <td className="px-3 py-2.5 text-slate-700">{(Math.floor(Math.random() * 5000) + 500).toLocaleString()}</td>
                    <td className="px-3 py-2.5"><Pill color="blue" size="xs">{model.name.slice(0, 10)}</Pill></td>
                    <td className="px-3 py-2.5"><Pill color={ok ? "green" : "red"} size="xs">{ok ? "success" : "flagged"}</Pill></td>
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
