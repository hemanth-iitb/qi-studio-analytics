"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill, Btn } from "@/components/ui/Primitives";
import { SESSIONS, TRACE_STEPS } from "@/lib/mock-data";
import type { Session, TraceStep } from "@/types";

const STEP_COLORS: Record<TraceStep["type"], string> = {
  user: "#64748b",
  retrieval: "#00897b",
  model: "#1a6ef5",
  agent: "#16a34a",
  tool: "#f59e0b",
};
const STEP_PILL: Record<TraceStep["type"], "gray" | "teal" | "blue" | "green" | "amber"> = {
  user: "gray",
  retrieval: "teal",
  model: "blue",
  agent: "green",
  tool: "amber",
};

function TraceView({ session, onBack }: { session: Session; onBack: () => void }) {
  return (
    <div className="space-y-4">
      <button onClick={onBack} className="text-xs text-brand font-semibold flex items-center gap-1 hover:underline">
        ← Back to sessions
      </button>
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Session ID" value={session.id.toUpperCase()} color="#0f172a" />
        <KpiCard label="Agent" value={session.agent.slice(0, 18) + "…"} color="#1a6ef5" />
        <KpiCard label="Turns" value={session.turns} color="#00897b" />
        <KpiCard label="Total Tokens" value={session.tokens.toLocaleString()} color="#7c3aed" />
        <KpiCard label="Total Cost" value={session.cost} color="#1a6ef5" />
        <KpiCard label="Avg Latency" value={session.latency} color="#f59e0b" />
      </div>

      <Card>
        <SectionHeader title="Conversation trace" sub="AI distributed tracing · step by step" />
        <div className="relative pl-8 space-y-4">
          {/* Vertical line */}
          <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-slate-200" />

          {TRACE_STEPS.map((step) => (
            <div key={step.step} className="relative">
              {/* Dot */}
              <div
                className="absolute -left-[18px] top-2 w-4 h-4 rounded-full flex items-center justify-center z-10"
                style={{ background: STEP_COLORS[step.type] }}
              />

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Pill color={STEP_PILL[step.type]} size="xs">{step.label}</Pill>
                    <span className="text-[10px] text-slate-400">step {step.step}</span>
                  </div>
                  <div className="flex gap-4 text-[11px] text-slate-400">
                    <span>⏱ {step.latency}</span>
                    <span>🧮 {step.tokens.toLocaleString()} tokens</span>
                    <span>💰 {step.cost}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function SessionTraces() {
  const [selected, setSelected] = useState<number | null>(null);

  if (selected !== null) {
    return <TraceView session={SESSIONS[selected]} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total Sessions (7d)" value="4,692" color="#1a6ef5" />
        <KpiCard label="Avg Turns / Session" value="7.2" color="#00897b" />
        <KpiCard label="Avg Cost / Session" value="$0.013" color="#7c3aed" />
        <KpiCard label="Avg Tokens / Session" value="16.2K" color="#f59e0b" />
      </div>

      <Card>
        <SectionHeader
          title="Session log"
          sub="Click any session to see full distributed trace"
          actions={<Btn>Export CSV</Btn>}
        />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Session ID", "User", "Agent", "Start time", "Turns", "Tokens", "Cost", "Avg Latency", "Status"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SESSIONS.map((s, i) => (
                <tr
                  key={s.id}
                  onClick={() => setSelected(i)}
                  className="border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <td className="px-3 py-2.5 font-mono text-[11px] text-brand font-semibold">{s.id.toUpperCase()}</td>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-slate-500 max-w-[160px] truncate">{s.user}</td>
                  <td className="px-3 py-2.5 text-slate-700 text-[11px] max-w-[160px] truncate">{s.agent}</td>
                  <td className="px-3 py-2.5 text-slate-400 text-[11px]">{s.start}</td>
                  <td className="px-3 py-2.5 text-slate-700">{s.turns}</td>
                  <td className="px-3 py-2.5 text-slate-700">{s.tokens.toLocaleString()}</td>
                  <td className="px-3 py-2.5 font-semibold text-slate-800">{s.cost}</td>
                  <td className="px-3 py-2.5 text-slate-600">{s.latency}</td>
                  <td className="px-3 py-2.5"><Pill color="green" size="xs">{s.status}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
