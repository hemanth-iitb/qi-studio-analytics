import type { Agent, ModelStat, User, KnowledgeFile, Alert, Recommendation, Session, TraceStep, Budget } from "@/types";

export const AGENTS: Agent[] = [
  { id: "a1", name: "intelligent-buying-orchestrator", env: "PROD", execs: 1842, tokens: 12400000, cost: 41.20, avgCost: 0.0224, latency: 3.8, success: 96.2, model: "gpt-4.1", dept: "Procurement" },
  { id: "a2", name: "knowledge-file-ingestion", env: "DEV", execs: 89, tokens: 1280000, cost: 3.38, avgCost: 0.0380, latency: 4.1, success: 98.9, model: "gpt-4.1", dept: "Platform" },
  { id: "a3", name: "unified-helpdesk-agent", env: "PROD", execs: 634, tokens: 2100000, cost: 7.14, avgCost: 0.0113, latency: 2.4, success: 99.1, model: "gpt-4o-mini", dept: "IT" },
  { id: "a4", name: "quick-quote-agent", env: "PROD", execs: 421, tokens: 870000, cost: 2.96, avgCost: 0.0070, latency: 1.9, success: 97.8, model: "gpt-4o-mini", dept: "Sales" },
  { id: "a5", name: "test-arpan-abo", env: "DEV", execs: 127, tokens: 340000, cost: 0.00, avgCost: 0.0000, latency: 3.1, success: 91.3, model: "gpt-4.1", dept: "Engineering" },
  { id: "a6", name: "qi-general-assistant", env: "PROD", execs: 255, tokens: 510000, cost: 1.73, avgCost: 0.0068, latency: 1.6, success: 99.6, model: "gpt-4o-mini", dept: "Platform" },
  { id: "a7", name: "supplier-risk-analyzer", env: "PROD", execs: 203, tokens: 3200000, cost: 10.88, avgCost: 0.0536, latency: 5.2, success: 94.1, model: "gpt-4.1", dept: "Risk" },
  { id: "a8", name: "contract-review-agent", env: "PROD", execs: 88, tokens: 4100000, cost: 13.94, avgCost: 0.1584, latency: 6.8, success: 95.5, model: "gpt-4.1", dept: "Legal" },
];

export const MODELS: ModelStat[] = [
  { name: "gpt-4.1", provider: "OpenAI", requests: 2334, tokens: 20100000, cost: 68.34, latency: 4.1, inputCost: 0.002, outputCost: 0.008 },
  { name: "gpt-4o-mini", provider: "OpenAI", requests: 1310, tokens: 3480000, cost: 4.18, latency: 1.8, inputCost: 0.00015, outputCost: 0.0006 },
  { name: "text-embedding-3-large", provider: "OpenAI", requests: 248, tokens: 1820000, cost: 0.73, latency: 1.2, inputCost: 0.00013, outputCost: 0 },
  { name: "claude-sonnet-4", provider: "Anthropic", requests: 142, tokens: 890000, cost: 2.67, latency: 3.2, inputCost: 0.003, outputCost: 0.015 },
];

export const USERS: User[] = [
  { id: "u1", email: "developerdomain.admin@gep.com", dept: "Platform", sessions: 2252, interactions: 4525, agents: 111, cost: 3.38, tokens: 8200000, lastActive: "May 8, 10:05 AM", topAgent: "intelligent-buying-orchestrator" },
  { id: "u2", email: "devroan@gep.com", dept: "Engineering", sessions: 63, interactions: 127, agents: 8, cost: 0.00, tokens: 340000, lastActive: "May 8, 09:51 AM", topAgent: "test-arpan-abo" },
  { id: "u3", email: "ayushi.farkade.dev.admin", dept: "Engineering", sessions: 14, interactions: 28, agents: 4, cost: 0.00, tokens: 95000, lastActive: "May 7, 03:22 PM", topAgent: "qi-general-assistant" },
  { id: "u4", email: "joao.cavalcante@gep.com", dept: "Procurement", sessions: 5, interactions: 10, agents: 3, cost: 0.00, tokens: 28000, lastActive: "May 6, 01:14 PM", topAgent: "quick-quote-agent" },
  { id: "u5", email: "ahana_s@gep.com", dept: "HR", sessions: 1, interactions: 2, agents: 1, cost: 0.00, tokens: 6000, lastActive: "May 5, 11:30 AM", topAgent: "test-chaithanya" },
];

export const KNOWLEDGE_FILES: KnowledgeFile[] = [
  { id: "kf1", name: "Supplier_Master_Q2_2026.pdf", library: "Procurement", chunks: 412, embTokens: 186000, cost: 0.019, retrievals: 847, hitRate: 91, lastAccessed: "May 8", size: "4.2 MB", status: "active" },
  { id: "kf2", name: "Contract_Templates_v3.docx", library: "Legal", chunks: 228, embTokens: 103000, cost: 0.010, retrievals: 324, hitRate: 87, lastAccessed: "May 7", size: "2.1 MB", status: "active" },
  { id: "kf3", name: "IT_Helpdesk_KB_2026.pdf", library: "IT", chunks: 891, embTokens: 402000, cost: 0.040, retrievals: 2184, hitRate: 94, lastAccessed: "May 8", size: "8.9 MB", status: "active" },
  { id: "kf4", name: "Risk_Framework_v2.pdf", library: "Risk", chunks: 156, embTokens: 70000, cost: 0.007, retrievals: 89, hitRate: 78, lastAccessed: "May 4", size: "1.6 MB", status: "active" },
  { id: "kf5", name: "Procurement_Policy_2025.pdf", library: "Procurement", chunks: 67, embTokens: 30000, cost: 0.003, retrievals: 0, hitRate: 0, lastAccessed: "Never", size: "0.8 MB", status: "dead" },
  { id: "kf6", name: "Vendor_Evaluation_Criteria.xlsx", library: "Procurement", chunks: 44, embTokens: 20000, cost: 0.002, retrievals: 412, hitRate: 96, lastAccessed: "May 8", size: "0.5 MB", status: "active" },
];

export const ALERTS: Alert[] = [
  { id: "al1", type: "spike", sev: "high", msg: "contract-review-agent token usage +340% vs 7d average", time: "2h ago" },
  { id: "al2", type: "budget", sev: "medium", msg: "Legal dept at 78% of monthly quota ($500)", time: "4h ago" },
  { id: "al3", type: "anomaly", sev: "low", msg: "Repeated identical prompts detected on quick-quote-agent", time: "6h ago" },
  { id: "al4", type: "governance", sev: "high", msg: "PII pattern detected in 3 prompts — developerdomain.admin@gep.com", time: "8h ago" },
  { id: "al5", type: "latency", sev: "medium", msg: "supplier-risk-analyzer avg latency >5s for past 2h", time: "2h ago" },
];

export const RECOMMENDATIONS: Recommendation[] = [
  { id: "r1", type: "cost", impact: "high", saving: "$28.4/mo", title: "Switch intelligent-buying-orchestrator to GPT-4o", desc: "Traffic analysis shows 74% of executions don't require GPT-4.1 reasoning depth. Estimated 62% cost reduction with <3% quality delta based on eval runs." },
  { id: "r2", type: "prompt", impact: "medium", saving: "$6.1/mo", title: "Redundant context in contract-review-agent prompts", desc: "System prompt contains ~1,400 tokens of duplicated policy text per call. Consolidation would reduce avg prompt length by 38% across all executions." },
  { id: "r3", type: "knowledge", impact: "low", saving: "$0.003/mo", title: "Archive Procurement_Policy_2025.pdf", desc: "Zero retrievals in 90 days. This document occupies 67 chunks in the vector store. Consider archiving or scheduling a re-ingest after content update." },
  { id: "r4", type: "cache", impact: "medium", saving: "$4.2/mo", title: "Enable semantic caching for unified-helpdesk-agent", desc: "18% of helpdesk prompts are near-identical (cosine similarity >0.95). Response caching would eliminate redundant model calls and reduce latency." },
  { id: "r5", type: "chunk", impact: "high", saving: "$12.0/mo", title: "Chunk size optimization for IT_Helpdesk_KB", desc: "Average chunk size is 412 tokens — above optimal 256 for retrieval tasks. Smaller chunks reduce embedding cost and improve retrieval hit rate by ~12%." },
];

export const SESSIONS: Session[] = [
  { id: "s1", user: "developerdomain.admin@gep.com", agent: "intelligent-buying-orchestrator", start: "May 8 10:01 AM", turns: 12, tokens: 48200, cost: "$0.163", latency: "3.9s avg", status: "completed" },
  { id: "s2", user: "developerdomain.admin@gep.com", agent: "unified-helpdesk-agent", start: "May 8 10:05 AM", turns: 4, tokens: 9800, cost: "$0.012", latency: "2.1s avg", status: "completed" },
  { id: "s3", user: "devroan@gep.com", agent: "test-arpan-abo", start: "May 8 09:51 AM", turns: 7, tokens: 22400, cost: "$0.000", latency: "3.2s avg", status: "completed" },
  { id: "s4", user: "joao.cavalcante@gep.com", agent: "quick-quote-agent", start: "May 6 01:14 PM", turns: 3, tokens: 6100, cost: "$0.007", latency: "1.7s avg", status: "completed" },
];

export const TRACE_STEPS: TraceStep[] = [
  { step: 1, type: "user", label: "User prompt", text: "I am unable to edit the order document — it shows as locked.", tokens: 12, latency: "—", cost: "$0.000" },
  { step: 2, type: "retrieval", label: "Knowledge retrieval", text: "Queried IT_Helpdesk_KB_2026 → 3 chunks retrieved (relevance scores: 0.91, 0.87, 0.84)", tokens: 312, latency: "0.4s", cost: "$0.000" },
  { step: 3, type: "model", label: "Model call — gpt-4.1", text: "System prompt + 3 retrieved chunks + user message → completion request", tokens: 1840, latency: "3.2s", cost: "$0.006" },
  { step: 4, type: "agent", label: "Agent response", text: "You can only edit an order document when it is in Draft or Revision status. Your document is currently in Approved state.", tokens: 128, latency: "—", cost: "$0.000" },
  { step: 5, type: "tool", label: "Tool call — order-status-api", text: "GET /api/orders/{id}/status → { status: 'APPROVED', editable: false, locked_by: 'system' }", tokens: 64, latency: "0.8s", cost: "$0.001" },
  { step: 6, type: "model", label: "Final model call — gpt-4.1", text: "Synthesize tool result + knowledge context → actionable final answer with next steps", tokens: 920, latency: "2.6s", cost: "$0.003" },
];

export const BUDGETS: Budget[] = [
  { name: "Org monthly quota", limit: 100000, used: 59.92, dept: "All", type: "hard" },
  { name: "Legal department", limit: 500, used: 390, dept: "Legal", type: "soft" },
  { name: "Per-user daily limit", limit: 10, used: 3.38, dept: "Platform", type: "hard" },
  { name: "Knowledge ingestion", limit: 50, used: 0.08, dept: "Platform", type: "soft" },
  { name: "DEV environment", limit: 200, used: 3.38, dept: "Engineering", type: "soft" },
];

export const DAYS = ["May 2", "May 3", "May 4", "May 5", "May 6", "May 7", "May 8"];
export const COST_DATA = [4.2, 6.8, 12.4, 8.1, 9.7, 11.2, 7.4];
export const REQ_DATA = [120, 198, 341, 224, 278, 312, 201];
export const COST_GPT41 = [3.8, 5.9, 10.6, 7.0, 8.4, 9.6, 6.4];
export const COST_EMBED = [0.4, 0.9, 1.8, 1.1, 1.3, 1.6, 1.0];
export const REQ_LLM = [100, 168, 290, 192, 238, 266, 172];
export const REQ_EMBED = [20, 30, 51, 32, 40, 46, 29];
