"use client";
import { useState } from "react";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, SectionHeader, Pill } from "@/components/ui/Primitives";
import { BarChart, HBar } from "@/components/ui/Charts";
import { KNOWLEDGE_FILES } from "@/lib/mock-data";
import type { KnowledgeFile } from "@/types";
import { fmtNum } from "@/lib/utils";

function FileExpandedRow({ file }: { file: KnowledgeFile }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-4">
        {[
          ["Avg chunk size", `${Math.round(file.embTokens / file.chunks)} tokens`],
          ["Embedding model", "text-embedding-3-large"],
          ["Size on disk", file.size],
          ["Failed chunks", "0"],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-[10px] text-slate-400 mb-0.5">{k}</p>
            <p className="text-xs font-semibold text-slate-700">{v}</p>
          </div>
        ))}
      </div>
      {file.status === "dead" && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs text-red-700">
          <span>⚠️</span>
          <span>This document has 0 retrievals. Consider archiving or updating it to free up vector storage.</span>
        </div>
      )}
    </div>
  );
}

export function KnowledgeLibraryAnalytics() {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const totalChunks = KNOWLEDGE_FILES.reduce((s, f) => s + f.chunks, 0);
  const totalTokens = KNOWLEDGE_FILES.reduce((s, f) => s + f.embTokens, 0);
  const totalCost = KNOWLEDGE_FILES.reduce((s, f) => s + f.cost, 0);
  const totalRetrievals = KNOWLEDGE_FILES.reduce((s, f) => s + f.retrievals, 0);
  const deadCount = KNOWLEDGE_FILES.filter((f) => f.status === "dead").length;

  const LIBRARY_HIT_RATES = [
    { lib: "Procurement", rate: 91, color: "#16a34a" },
    { lib: "Legal", rate: 87, color: "#f59e0b" },
    { lib: "IT", rate: 94, color: "#16a34a" },
    { lib: "Risk", rate: 78, color: "#f59e0b" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <KpiCard label="Total Files" value={KNOWLEDGE_FILES.length} color="#1a6ef5" />
        <KpiCard label="Total Chunks" value={totalChunks.toLocaleString()} color="#00897b" />
        <KpiCard label="Embedding Tokens" value={fmtNum(totalTokens)} color="#7c3aed" />
        <KpiCard label="Total Embedding Cost" value={`$${totalCost.toFixed(3)}`} color="#f59e0b" />
        <KpiCard label="Total Retrievals" value={totalRetrievals.toLocaleString()} color="#16a34a" />
        <KpiCard label="Dead Documents" value={deadCount} sub="0 retrievals" color="#ef4444" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionHeader title="Retrieval frequency" sub="Hits per document" />
          <BarChart
            labels={KNOWLEDGE_FILES.map((f) => f.name.slice(0, 14))}
            datasets={[{ name: "Retrievals", values: KNOWLEDGE_FILES.map((f) => f.retrievals), color: "#00897b" }]}
            height={160}
          />
        </Card>
        <Card>
          <SectionHeader title="Hit rate by library" />
          <div className="pt-2">
            {LIBRARY_HIT_RATES.map(({ lib, rate, color }) => (
              <div key={lib} className="flex items-center gap-3 mb-3">
                <span className="text-xs text-slate-600 w-24 shrink-0">{lib}</span>
                <div className="flex-1 bg-slate-100 rounded-sm h-2">
                  <div className="h-2 rounded-sm transition-all" style={{ width: `${rate}%`, background: color }} />
                </div>
                <span className="text-xs font-semibold w-8 text-right" style={{ color }}>{rate}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <SectionHeader title="File-level analytics" sub="Click any row to expand chunk details" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["", "File", "Library", "Chunks", "Emb. Tokens", "Emb. Cost", "Retrievals", "Hit Rate", "Last Accessed", "Status"].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {KNOWLEDGE_FILES.map((f, i) => (
                <>
                  <tr
                    key={f.id}
                    onClick={() => setExpandedRow(expandedRow === i ? null : i)}
                    className={`border-b border-slate-100 cursor-pointer transition-colors ${expandedRow === i ? "bg-slate-50" : "hover:bg-slate-50"}`}
                  >
                    <td className="px-3 py-2.5 text-slate-400 text-[10px]">{expandedRow === i ? "▼" : "▶"}</td>
                    <td className="px-3 py-2.5 font-medium text-slate-800 max-w-[200px] truncate">{f.name}</td>
                    <td className="px-3 py-2.5"><Pill color="gray" size="xs">{f.library}</Pill></td>
                    <td className="px-3 py-2.5 text-slate-700">{f.chunks}</td>
                    <td className="px-3 py-2.5 text-slate-700">{fmtNum(f.embTokens)}</td>
                    <td className="px-3 py-2.5 text-slate-500">${f.cost.toFixed(3)}</td>
                    <td className="px-3 py-2.5 text-slate-700">{f.retrievals.toLocaleString()}</td>
                    <td className="px-3 py-2.5 font-semibold" style={{ color: f.hitRate > 90 ? "#16a34a" : f.hitRate > 70 ? "#f59e0b" : "#ef4444" }}>
                      {f.hitRate}%
                    </td>
                    <td className="px-3 py-2.5 text-slate-400">{f.lastAccessed}</td>
                    <td className="px-3 py-2.5"><Pill color={f.status === "active" ? "green" : "red"} size="xs">{f.status}</Pill></td>
                  </tr>
                  {expandedRow === i && (
                    <tr key={`exp-${f.id}`} className="bg-slate-50 border-b border-slate-100">
                      <td colSpan={10} className="px-8 py-3">
                        <FileExpandedRow file={f} />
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
