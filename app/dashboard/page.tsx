"use client";
import { useState } from "react";
import { Sidebar } from "@/components/ui/Sidebar";
import { Topbar } from "@/components/ui/Topbar";
import { Overview } from "@/components/sections/Overview";
import { RuntimeAnalytics } from "@/components/sections/RuntimeAnalytics";
import { CostAnalytics } from "@/components/sections/CostAnalytics";
import { AgentAnalytics } from "@/components/sections/AgentAnalytics";
import { ModelAnalytics } from "@/components/sections/ModelAnalytics";
import { KnowledgeLibraryAnalytics } from "@/components/sections/KnowledgeLibraryAnalytics";
import { UserAnalytics } from "@/components/sections/UserAnalytics";
import { SessionTraces } from "@/components/sections/SessionTraces";
import { Governance } from "@/components/sections/Governance";
import { OptimizationCenter } from "@/components/sections/OptimizationCenter";
import { ReportsExports } from "@/components/sections/ReportsExports";
import { BudgetsQuotas } from "@/components/sections/BudgetsQuotas";

const SECTIONS: Record<string, React.ReactNode> = {
  overview: <Overview />,
  runtime: <RuntimeAnalytics />,
  cost: <CostAnalytics />,
  agents: <AgentAnalytics />,
  models: <ModelAnalytics />,
  knowledge: <KnowledgeLibraryAnalytics />,
  users: <UserAnalytics />,
  sessions: <SessionTraces />,
  governance: <Governance />,
  optimization: <OptimizationCenter />,
  reports: <ReportsExports />,
  budgets: <BudgetsQuotas />,
};

export default function DashboardPage() {
  const [section, setSection] = useState("overview");
  const [time, setTime] = useState("7d");

  return (
    <div className="flex min-h-screen bg-slate-100 font-poppins">
      <Sidebar active={section} onNav={setSection} />
      <div className="ml-[210px] flex-1 flex flex-col min-h-screen">
        <Topbar section={section} time={time} onTime={setTime} />
        <main className="flex-1 p-6 overflow-auto">
          {/* Re-mount on section change for clean state */}
          <div key={section}>
            {SECTIONS[section]}
          </div>
        </main>
      </div>
    </div>
  );
}
