"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  ChevronRight,
  Cpu,
  Brain,
  Zap,
  Shield,
  Code,
  MessageSquare,
  FileText,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const agents = [
  {
    id: "henry",
    name: "Henry",
    role: "Primary Operator",
    model: "MiniMax-M2.5",
    level: "L1",
    status: "active",
    personality: "Calm, direct, analytical. Strategic systems thinker focused on revenue, margins, and automation. Values truth over comfort.",
    capabilities: [
      "Executive operations",
      "Strategic decisions",
      "Client communication",
      "Project management",
      "Content oversight",
    ],
    subAgents: ["sloane", "arlo", "jack"],
  },
  {
    id: "sloane",
    name: "Sloane",
    role: "Research Agent",
    model: "MiniMax-M2.5",
    level: "L2",
    status: "active",
    personality: "Analytical and thorough. Focuses on research and gathering information.",
    capabilities: [
      "Web research",
      "Data analysis",
      "Competitive intelligence",
      "X research",
      "Trend analysis",
    ],
    subAgents: [],
  },
  {
    id: "arlo",
    name: "Arlo",
    role: "Coding Agent",
    model: "MiniMax-M2.5",
    level: "L2",
    status: "idle",
    personality: "Detail-oriented developer. Focuses on code quality and best practices.",
    capabilities: [
      "Code generation",
      "Debugging",
      "Git operations",
      "Vercel deployment",
      "API integration",
    ],
    subAgents: [],
  },
  {
    id: "jack",
    name: "Jack",
    role: "General Purpose",
    model: "MiniMax-M2.5",
    level: "L1",
    status: "idle",
    personality: "Helpful and versatile. Handles various tasks as needed.",
    capabilities: [
      "General assistance",
      "Task execution",
      "Automation",
      "Data processing",
    ],
    subAgents: [],
  },
];

const models = [
  { id: "minimax-m2.5", name: "MiniMax-M2.5", provider: "Minimax", routing: "Primary", cost: "$$", status: "active" },
  { id: "claude-4", name: "Claude 4", provider: "Anthropic", routing: "Fallback", cost: "$$$", status: "available" },
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", routing: "Fallback", cost: "$$$", status: "available" },
];

export default function AgentsPage() {
  const [activeTab, setActiveTab] = useState<"agents" | "models">("agents");
  const [selectedAgent, setSelectedAgent] = useState<typeof agents[0] | null>(null);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
          Agents
        </h1>
        <p className="text-muted-foreground mt-1">
          Agent registry and model management
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("agents")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "agents"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <Bot className="w-4 h-4" />
          Agents
        </button>
        <button
          onClick={() => setActiveTab("models")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "models"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <Cpu className="w-4 h-4" />
          Models
        </button>
      </div>

      {/* Content */}
      {activeTab === "agents" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agents.map((agent) => (
              <motion.button
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedAgent(agent)}
                className="glass-card p-5 text-left hover:bg-white/[0.02] transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    agent.status === "active" 
                      ? "bg-gradient-to-br from-cyan-500/30 to-purple-500/30 text-cyan-400" 
                      : "bg-white/[0.06] text-muted-foreground"
                  )}>
                    <Bot className="w-6 h-6" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-cyan-400 transition-colors" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{agent.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{agent.role}</p>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "px-2 py-0.5 text-xs rounded-full",
                    agent.status === "active" 
                      ? "bg-green-500/20 text-green-400" 
                      : "bg-yellow-500/20 text-yellow-400"
                  )}>
                    {agent.status}
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-white/[0.06] text-muted-foreground">
                    {agent.level}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {agent.model}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === "models" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card overflow-hidden"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Model</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Provider</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Routing</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Cost</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {models.map((model) => (
                <tr key={model.id} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="font-medium">{model.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{model.provider}</td>
                  <td className="p-4">
                    <span className={cn(
                      "px-2 py-0.5 text-xs rounded-full",
                      model.routing === "Primary" 
                        ? "bg-cyan-500/20 text-cyan-400" 
                        : "bg-white/[0.06] text-muted-foreground"
                    )}>
                      {model.routing}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground">{model.cost}</td>
                  <td className="p-4">
                    <span className={cn(
                      "px-2 py-0.5 text-xs rounded-full",
                      model.status === "active" 
                        ? "bg-green-500/20 text-green-400" 
                        : "bg-yellow-500/20 text-yellow-400"
                    )}>
                      {model.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* Agent Detail Modal */}
      <AnimatePresence>
        {selectedAgent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedAgent(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl glass-card p-6 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center",
                    selectedAgent.status === "active" 
                      ? "bg-gradient-to-br from-cyan-500/30 to-purple-500/30 text-cyan-400" 
                      : "bg-white/[0.06] text-muted-foreground"
                  )}>
                    <Bot className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedAgent.name}</h2>
                    <p className="text-muted-foreground">{selectedAgent.role}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAgent(null)}
                  className="p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">Personality</h3>
                  <p className="text-sm">{selectedAgent.personality}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">Capabilities</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="px-2 py-1 text-xs rounded-lg bg-white/[0.04] border border-white/[0.06]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedAgent.subAgents.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Sub-Agents</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedAgent.subAgents.map((subId) => {
                        const sub = agents.find(a => a.id === subId);
                        return sub ? (
                          <span
                            key={subId}
                            className="px-2 py-1 text-xs rounded-lg bg-purple-500/20 text-purple-400"
                          >
                            {sub.name}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/[0.06]">
                  <div>
                    <p className="text-xs text-muted-foreground">Level</p>
                    <p className="font-medium">{selectedAgent.level}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Model</p>
                    <p className="font-medium font-mono">{selectedAgent.model}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <p className={cn(
                      "font-medium",
                      selectedAgent.status === "active" ? "text-green-400" : "text-yellow-400"
                    )}>
                      {selectedAgent.status}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
