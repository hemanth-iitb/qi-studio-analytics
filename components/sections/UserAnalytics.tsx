"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill } from "@/components/ui/Primitives";
import { HBar } from "@/components/ui/Charts";
import { USERS } from "@/lib/mock-data";

export function UserAnalytics() {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const totalInteractions = USERS.reduce((s, u) => s + u.interactions, 0);
  const totalSessions = USERS.reduce((s, u) => s + u.sessions, 0);
  const totalCost = USERS.reduce((s, u) => s + u.cost, 0);
  const topUser = [...USERS].sort((a, b) => b.cost - a.cost)[0];

  const depts = Array.from(new Set(USERS.map((u) => u.dept)));
  const deptInteractions = depts.map((dept) => ({
    dept,
    interactions: USERS.filter((u) => u.dept === dept).reduce((s, u) => s + u.interactions, 0),
  }));

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total Users" value={USERS.length} color="#1a6ef5" />
        <KpiCard label="Total Sessions" value={totalSessions.toLocaleString()} color="#00897b" />
        <KpiCard label="Total Interactions" value={totalInteractions.toLocaleString()} color="#7c3aed" />
        <KpiCard label="Total User Cost" value={`$${totalCost.toFixed(2)}`} color="#1a6ef5" />
        <KpiCard label="Top User Cost" value={`$${topUser.cost.toFixed(2)}`} sub={topUser.email.slice(0, 18)} color="#f59e0b" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <SectionHeader title="Responses per user" />
          {USERS.map((u) => (
            <HBar
              key={u.id}
              label={u.email}
              value={u.interactions}
              max={totalInteractions}
              color="#1a6ef5"
              avatar={u.email[0].toUpperCase()}
            />
          ))}
        </Card>
        <Card>
          <SectionHeader title="By department" />
          {deptInteractions.map(({ dept, interactions }) => (
            <HBar
              key={dept}
              label={dept}
              value={interactions}
              max={totalInteractions}
              color="#00897b"
            />
          ))}
        </Card>
      </div>

      <Card>
        <SectionHeader title="User activity table" sub="Click any row to expand" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["", "User", "Dept", "Sessions", "Interactions", "Agents Used", "AI Cost", "Top Agent", "Last Active"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {USERS.map((u, i) => (
                <>
                  <tr
                    key={u.id}
                    onClick={() => setExpandedRow(expandedRow === i ? null : i)}
                    className={`border-b border-slate-100 cursor-pointer transition-colors ${expandedRow === i ? "bg-slate-50" : "hover:bg-slate-50"}`}
                  >
                    <td className="px-3 py-2.5">
                      <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-xs font-bold text-blue-800">
                        {u.email[0].toUpperCase()}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-slate-700">{u.email}</td>
                    <td className="px-3 py-2.5"><Pill color="gray" size="xs">{u.dept}</Pill></td>
                    <td className="px-3 py-2.5 text-slate-700">{u.sessions}</td>
                    <td className="px-3 py-2.5 font-semibold text-slate-800">{u.interactions.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-slate-700">{u.agents}</td>
                    <td className="px-3 py-2.5 font-bold" style={{ color: u.cost > 0 ? "#1a6ef5" : "#94a3b8" }}>
                      {u.cost > 0 ? `$${u.cost.toFixed(2)}` : "—"}
                    </td>
                    <td className="px-3 py-2.5 text-slate-500 text-[11px] truncate max-w-[160px]">{u.topAgent}</td>
                    <td className="px-3 py-2.5 text-slate-400 text-[11px]">{u.lastActive}</td>
                  </tr>
                  {expandedRow === i && (
                    <tr key={`exp-${u.id}`} className="bg-slate-50 border-b border-slate-100">
                      <td colSpan={9} className="px-8 py-3">
                        <p className="text-xs text-slate-600 leading-relaxed">
                          <strong className="text-slate-800">{u.email}</strong> used{" "}
                          <strong className="text-slate-800">{u.agents} agents</strong> across{" "}
                          <strong className="text-slate-800">{u.sessions} sessions</strong>, generating{" "}
                          <strong className="text-slate-800">{u.interactions.toLocaleString()} interactions</strong>.
                          Primary department: <strong className="text-slate-800">{u.dept}</strong>. AI unit spend:{" "}
                          <strong className="text-brand">{u.cost > 0 ? `$${u.cost.toFixed(2)}` : "$0.00"}</strong>.
                          Most active agent: <strong className="text-slate-800">{u.topAgent}</strong>. Last seen: {u.lastActive}.
                        </p>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
