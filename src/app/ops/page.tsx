"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  ListTodo,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  ChevronRight,
  Filter,
  Search,
  TrendingUp,
  Target,
  Zap,
  Users,
  FileText,
  Code,
  DollarSign,
} from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";

const categories = [
  { id: "revenue", label: "Revenue", icon: DollarSign, color: "text-green-400" },
  { id: "product", label: "Product", icon: Code, color: "text-purple-400" },
  { id: "community", label: "Community", icon: Users, color: "text-blue-400" },
  { id: "content", label: "Content", icon: FileText, color: "text-yellow-400" },
  { id: "operations", label: "Operations", icon: Terminal, color: "text-cyan-400" },
];

const suggestedTasks = [
  {
    id: "1",
    title: "Fix Scout Reviews domain",
    reasoning: "Domain is suspended, blocking revenue from affiliate links",
    nextAction: "Renew domain via Bluehost",
    priority: "high",
    effort: "low",
    category: "operations",
    status: "pending",
  },
  {
    id: "2",
    title: "Set up Notion content pipeline",
    reasoning: "Need systematic way to create and track content",
    nextAction: "Configure Notion API and create templates",
    priority: "medium",
    effort: "medium",
    category: "content",
    status: "pending",
  },
  {
    id: "3",
    title: "Configure X auto-posting",
    reasoning: "Automate social media to drive traffic to Scout Reviews",
    nextAction: "Set up scheduling via Notion",
    priority: "medium",
    effort: "medium",
    category: "content",
    status: "pending",
  },
  {
    id: "4",
    title: "Research competitor automation agencies",
    reasoning: "Understand market positioning and pricing",
    nextAction: "Use X Research to find and analyze competitors",
    priority: "low",
    effort: "high",
    category: "revenue",
    status: "pending",
  },
  {
    id: "5",
    title: "Deploy Mission Control dashboard",
    reasoning: "Need visual overview of all operations",
    nextAction: "Push to Vercel and configure domain",
    priority: "high",
    effort: "medium",
    category: "product",
    status: "in_progress",
  },
];

const observations = [
  { id: "1", text: "Scout Reviews domain is suspended - needs renewal", severity: "high", timestamp: new Date().toISOString() },
  { id: "2", text: "X Research skill installed successfully", severity: "info", timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: "3", text: "GitHub token validated for gleason24-sketch", severity: "info", timestamp: new Date(Date.now() - 7200000).toISOString() },
];

export default function OpsPage() {
  const [activeTab, setActiveTab] = useState<"operations" | "tasks" | "calendar">("operations");
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [tasks, setTasks] = useState(suggestedTasks);

  const handleApprove = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: "approved" } : t));
  };

  const handleReject = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: "rejected" } : t));
  };

  const filteredTasks = filterCategory 
    ? tasks.filter(t => t.category === filterCategory)
    : tasks;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
          Operations
        </h1>
        <p className="text-muted-foreground mt-1">
          Strategic task management and system oversight
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <TabButton
          active={activeTab === "operations"}
          onClick={() => setActiveTab("operations")}
          icon={Terminal}
          label="Operations"
        />
        <TabButton
          active={activeTab === "tasks"}
          onClick={() => setActiveTab("tasks")}
          icon={ListTodo}
          label="Tasks"
        />
        <TabButton
          active={activeTab === "calendar"}
          onClick={() => setActiveTab("calendar")}
          icon={Calendar}
          label="Calendar"
        />
      </div>

      {/* Content */}
      {activeTab === "operations" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Priorities */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-cyan-400" />
              System Priorities
            </h2>
            <div className="space-y-3">
              {[
                { title: "Fix Scout Reviews domain", status: "in_progress", priority: "high" },
                { title: "Set up Notion content pipeline", status: "pending", priority: "medium" },
                { title: "Deploy Mission Control dashboard", status: "in_progress", priority: "high" },
              ].map((task, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      task.status === "in_progress" ? "bg-cyan-400 animate-pulse" : "bg-yellow-400"
                    )} />
                    <span>{task.title}</span>
                  </div>
                  <span className={cn(
                    "px-2 py-0.5 text-xs rounded-full",
                    task.priority === "high" && "bg-red-500/20 text-red-400",
                    task.priority === "medium" && "bg-yellow-500/20 text-yellow-400"
                  )}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Observations */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              Observations
            </h2>
            <div className="space-y-3">
              {observations.map((obs) => (
                <div
                  key={obs.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                >
                  <div className={cn(
                    "w-2 h-2 rounded-full mt-2",
                    obs.severity === "high" && "bg-red-400",
                    obs.severity === "info" && "bg-blue-400"
                  )} />
                  <div className="flex-1">
                    <p className="text-sm">{obs.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatRelativeTime(obs.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === "tasks" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterCategory(null)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm transition-colors",
                !filterCategory 
                  ? "bg-cyan-400/20 text-cyan-400" 
                  : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
              )}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-1.5",
                  filterCategory === cat.id 
                    ? "bg-cyan-400/20 text-cyan-400" 
                    : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
                )}
              >
                <cat.icon className={cn("w-3.5 h-3.5", cat.color)} />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Task Cards */}
          <div className="grid gap-4">
            {filteredTasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={cn(
                        "text-xs px-2 py-0.5 rounded-full",
                        task.priority === "high" && "bg-red-500/20 text-red-400",
                        task.priority === "medium" && "bg-yellow-500/20 text-yellow-400",
                        task.priority === "low" && "bg-green-500/20 text-green-400"
                      )}>
                        {task.priority}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/[0.06] text-muted-foreground">
                        {task.effort} effort
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/[0.06] text-muted-foreground">
                        {task.category}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-1">{task.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{task.reasoning}</p>
                    <p className="text-xs text-cyan-400">→ {task.nextAction}</p>
                  </div>
                  {task.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(task.id)}
                        className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleReject(task.id)}
                        className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === "calendar" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            Weekly Calendar
          </h2>
          <div className="grid grid-cols-7 gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
              <div key={day} className="text-center">
                <p className="text-xs text-muted-foreground mb-2">{day}</p>
                <div className={cn(
                  "h-24 rounded-lg bg-white/[0.02] border border-white/[0.04] p-2",
                  i === 0 && "bg-cyan-500/10 border-cyan-500/20"
                )}>
                  {i === 0 && (
                    <div className="text-xs bg-cyan-500/20 text-cyan-400 rounded px-1 py-0.5 mb-1">
                      Daily Brief
                    </div>
                  )}
                  {i === 2 && (
                    <div className="text-xs bg-purple-500/20 text-purple-400 rounded px-1 py-0.5 mb-1">
                      Content Sync
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
        active
          ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
          : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06] border border-transparent"
      )}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
}
