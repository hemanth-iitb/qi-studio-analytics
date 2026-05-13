"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill, Btn } from "@/components/ui/Primitives";

const REPORTS = [
  { name: "Executive Spend Report", desc: "Total AI cost, usage KPIs, model breakdown by period", format: "PDF/CSV", freq: "Monthly" },
  { name: "Department Chargeback", desc: "Per-BU cost allocation for internal billing and showback", format: "CSV/XLSX", freq: "Monthly" },
  { name: "Agent Usage Report", desc: "Per-agent execution metrics, cost, success rate, performance", format: "CSV", freq: "Weekly" },
  { name: "Model Usage Report", desc: "Token consumption, latency, and cost broken down by model", format: "CSV", freq: "Weekly" },
  { name: "User Activity Report", desc: "User-level sessions, interactions, and AI spend summary", format: "CSV", freq: "Weekly" },
  { name: "Knowledge Library Utilization", desc: "File retrieval rates, dead documents, and embedding cost", format: "CSV", freq: "Monthly" },
  { name: "Audit & Compliance Report", desc: "PII events, blocked prompts, tool executions, audit trail", format: "PDF", freq: "Monthly" },
  { name: "Session Trace Export", desc: "Full conversation traces with per-step token and cost data", format: "JSON/CSV", freq: "On demand" },
];

const FORMAT_COLORS: Record<string, "blue" | "green" | "purple" | "amber"> = {
  "PDF/CSV": "blue", "CSV/XLSX": "green", CSV: "teal" as "green", PDF: "red" as "purple", "JSON/CSV": "purple",
};

export function ReportsExports() {
  const [generated, setGenerated] = useState<Record<number, boolean>>({});
  const [scheduled, setScheduled] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Scheduled Reports" value={Object.values(scheduled).filter(Boolean).length} color="#1a6ef5" />
        <KpiCard label="Last Generated" value="May 7" color="#00897b" />
        <KpiCard label="Total Exports (30d)" value="28" color="#7c3aed" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {REPORTS.map((r, i) => (
          <Card key={i}>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-sm font-semibold text-slate-800">{r.name}</h3>
              <Pill color={(FORMAT_COLORS[r.format] ?? "gray") as "blue"} size="xs">{r.format}</Pill>
            </div>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">{r.desc}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">📅 {r.freq}</span>
              <div className="flex gap-2">
                {!scheduled[i] ? (
                  <Btn onClick={() => setScheduled((p) => ({ ...p, [i]: true }))}>Schedule</Btn>
                ) : (
                  <span className="text-xs text-emerald-600 font-semibold">✓ Scheduled</span>
                )}
                {!generated[i] ? (
                  <Btn variant="solid" onClick={() => setGenerated((p) => ({ ...p, [i]: true }))}>
                    Generate now
                  </Btn>
                ) : (
                  <span className="text-xs text-brand font-semibold">↓ Ready</span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
