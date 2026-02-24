"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Clock,
  DollarSign,
  FileText,
  Server,
  CheckCircle2,
  XCircle,
  AlertCircle,
  TrendingUp,
  Zap,
  RefreshCw,
} from "lucide-react";
import { cn, formatCurrency, formatRelativeTime } from "@/lib/utils";

// Types
interface ServerStatus {
  name: string;
  status: "up" | "down" | "warning";
  port: number;
  lastCheck: string;
}

interface Agent {
  id: string;
  name: string;
  role: string;
  status: "active" | "idle" | "error";
  model: string;
}

interface CronJob {
  id: string;
  name: string;
  schedule: string;
  status: "running" | "idle" | "error";
  lastRun: string;
  consecutiveErrors: number;
}

interface RevenueData {
  current: number;
  monthlyBurn: number;
  net: number;
}

interface ContentPipeline {
  draft: number;
  review: number;
  approved: number;
  published: number;
}

interface DashboardData {
  servers: ServerStatus[];
  agents: Agent[];
  crons: CronJob[];
  revenue: RevenueData;
  content: ContentPipeline;
  uptime: number;
  tasks: number;
  pendingApprovals: number;
  activeSessions: number;
}

// Mock data generator
function generateMockData(): DashboardData {
  return {
    servers: [
      { name: "OpenClaw Gateway", status: "up", port: 31415, lastCheck: new Date().toISOString() },
      { name: "Discord Bot", status: "up", port: 3000, lastCheck: new Date().toISOString() },
      { name: "Telegram Bot", status: "warning", port: 3001, lastCheck: new Date(Date.now() - 300000).toISOString() },
      { name: "Browser Relay", status: "up", port: 9222, lastCheck: new Date().toISOString() },
    ],
    agents: [
      { id: "henry", name: "Henry", role: "Primary Operator", status: "active", model: "MiniMax-M2.5" },
      { id: "sloane", name: "Sloane", role: "Research Agent", status: "active", model: "MiniMax-M2.5" },
      { id: "arlo", name: "Arlo", role: "Coding Agent", status: "idle", model: "MiniMax-M2.5" },
    ],
    crons: [
      { id: "1", name: "Daily Brief", schedule: "0 9 * * *", status: "running", lastRun: new Date(Date.now() - 3600000).toISOString(), consecutiveErrors: 0 },
      { id: "2", name: "Content Sync", schedule: "0 */4 * * *", status: "running", lastRun: new Date(Date.now() - 7200000).toISOString(), consecutiveErrors: 0 },
      { id: "3", name: "Health Check", schedule: "*/15 * * * *", status: "running", lastRun: new Date(Date.now() - 60000).toISOString(), consecutiveErrors: 0 },
    ],
    revenue: {
      current: 2847,
      monthlyBurn: 892,
      net: 1955,
    },
    content: {
      draft: 8,
      review: 3,
      approved: 5,
      published: 12,
    },
    uptime: 99.9,
    tasks: 47,
    pendingApprovals: 5,
    activeSessions: 3,
  };
}

export default function HomePage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/health");
      if (res.ok) {
        const healthData = await res.json();
        setData(prev => ({
          ...(prev || generateMockData()),
          uptime: healthData.uptime || 99.9,
        }));
      } else {
        setData(generateMockData());
      }
    } catch {
      setData(generateMockData());
    }
    setLoading(false);
    setLastRefresh(new Date());
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return null;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
            Command Center
          </h1>
          <p className="text-muted-foreground mt-1">
            Real-time overview of all Riot Digital operations
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06]">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-muted-foreground">AUTO 15S</span>
          </div>
          <button
            onClick={fetchData}
            className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors"
          >
            <RefreshCw className={cn("w-4 h-4 text-muted-foreground", loading && "animate-spin")} />
          </button>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
        <QuickStatCard
          label="Uptime"
          value={`${data.uptime}%`}
          icon={Activity}
          trend="+0.1%"
          color="cyan"
        />
        <QuickStatCard
          label="Active Agents"
          value={data.agents.filter(a => a.status === "active").length.toString()}
          icon={Bot}
          trend="2 running"
          color="purple"
        />
        <QuickStatCard
          label="Tasks"
          value={data.tasks.toString()}
          icon={CheckCircle2}
          trend="+12 today"
          color="green"
        />
        <QuickStatCard
          label="Pending"
          value={data.pendingApprovals.toString()}
          icon={AlertCircle}
          trend="Needs review"
          color="yellow"
        />
        <QuickStatCard
          label="Sessions"
          value={data.activeSessions.toString()}
          icon={Zap}
          trend="Active"
          color="blue"
        />
        <QuickStatCard
          label="Net Revenue"
          value={formatCurrency(data.revenue.net)}
          icon={DollarSign}
          trend="+8.2%"
          color="green"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* System Health */}
        <DashboardCard
          title="System Health"
          icon={Server}
          className="lg:col-span-1"
          loading={loading}
        >
          <div className="space-y-3">
            {data.servers.map((server) => (
              <div
                key={server.name}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full",
                    server.status === "up" && "bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]",
                    server.status === "down" && "bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.5)]",
                    server.status === "warning" && "bg-yellow-400 shadow-[0_0_8px_rgba(234,179,8,0.5)]"
                  )} />
                  <div>
                    <p className="text-sm font-medium">{server.name}</p>
                    <p className="text-xs text-muted-foreground">:{server.port}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatRelativeTime(server.lastCheck)}
                </span>
              </div>
            ))}
          </div>
        </DashboardCard>

        {/* Agent Status */}
        <DashboardCard
          title="Agent Status"
          icon={Bot}
          className="lg:col-span-1"
          loading={loading}
        >
          <div className="space-y-3">
            {data.agents.map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    agent.status === "active" && "bg-cyan-400/20 text-cyan-400",
                    agent.status === "idle" && "bg-purple-400/20 text-purple-400",
                    agent.status === "error" && "bg-red-400/20 text-red-400"
                  )}>
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{agent.name}</p>
                    <p className="text-xs text-muted-foreground">{agent.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-mono text-muted-foreground">{agent.model}</p>
                  <p className={cn(
                    "text-xs",
                    agent.status === "active" && "text-green-400",
                    agent.status === "idle" && "text-yellow-400",
                    agent.status === "error" && "text-red-400"
                  )}>
                    {agent.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        {/* Revenue Tracker */}
        <DashboardCard
          title="Revenue Tracker"
          icon={DollarSign}
          className="lg:col-span-1"
          loading={loading}
        >
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-cyan-500/10 border border-green-500/20">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Net Revenue</p>
              <p className="text-3xl font-bold text-green-400 mt-1">
                {formatCurrency(data.revenue.net)}
              </p>
              <p className="text-xs text-green-400/70 mt-1">+8.2% this month</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <p className="text-xs text-muted-foreground">Current</p>
                <p className="text-lg font-semibold">{formatCurrency(data.revenue.current)}</p>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <p className="text-xs text-muted-foreground">Burn</p>
                <p className="text-lg font-semibold text-yellow-400">{formatCurrency(data.revenue.monthlyBurn)}</p>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Content Pipeline */}
        <DashboardCard
          title="Content Pipeline"
          icon={FileText}
          className="lg:col-span-2"
          loading={loading}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <PipelineColumn
              label="Draft"
              count={data.content.draft}
              color="gray"
            />
            <PipelineColumn
              label="Review"
              count={data.content.review}
              color="yellow"
            />
            <PipelineColumn
              label="Approved"
              count={data.content.approved}
              color="blue"
            />
            <PipelineColumn
              label="Published"
              count={data.content.published}
              color="green"
            />
          </div>
        </DashboardCard>

        {/* Cron Health */}
        <DashboardCard
          title="Cron Health"
          icon={Clock}
          className="lg:col-span-1"
          loading={loading}
        >
          <div className="space-y-3">
            {data.crons.map((cron) => (
              <div
                key={cron.id}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full",
                    cron.status === "running" && "bg-green-400",
                    cron.status === "error" && "bg-red-400"
                  )} />
                  <div>
                    <p className="text-sm font-medium">{cron.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{cron.schedule}</p>
                  </div>
                </div>
                {cron.consecutiveErrors > 0 && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-red-500/20 text-red-400">
                    {cron.consecutiveErrors} errors
                  </span>
                )}
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}

// Components
function QuickStatCard({
  label,
  value,
  icon: Icon,
  trend,
  color,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  trend: string;
  color: "cyan" | "purple" | "green" | "yellow" | "blue";
}) {
  const colorClasses = {
    cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 text-cyan-400",
    purple: "from-purple-500/20 to-purple-500/5 border-purple-500/20 text-purple-400",
    green: "from-green-500/20 to-green-500/5 border-green-500/20 text-green-400",
    yellow: "from-yellow-500/20 to-yellow-500/5 border-yellow-500/20 text-yellow-400",
    blue: "from-blue-500/20 to-blue-500/5 border-blue-500/20 text-blue-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "p-4 rounded-xl bg-gradient-to-br border",
        colorClasses[color]
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <Icon className="w-4 h-4 opacity-70" />
        <TrendingUp className="w-3 h-3 opacity-50" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
      <p className="text-xs opacity-70 mt-0.5">{trend}</p>
    </motion.div>
  );
}

function DashboardCard({
  title,
  icon: Icon,
  children,
  className,
  loading,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
  loading?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "glass-card p-4 sm:p-6",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-4 h-4 text-cyan-400" />
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 rounded-lg bg-white/[0.02] animate-pulse" />
          ))}
        </div>
      ) : (
        children
      )}
    </motion.div>
  );
}

function PipelineColumn({
  label,
  count,
  color,
}: {
  label: string;
  count: number;
  color: "gray" | "yellow" | "blue" | "green";
}) {
  const colorClasses = {
    gray: "bg-gray-500/20 text-gray-400 border-gray-500/20",
    yellow: "bg-yellow-500/20 text-yellow-400 border-yellow-500/20",
    blue: "bg-blue-500/20 text-blue-400 border-blue-500/20",
    green: "bg-green-500/20 text-green-400 border-green-500/20",
  };

  return (
    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] text-center">
      <p className={cn("text-3xl font-bold mb-1", colorClasses[color].split(" ")[1])}>
        {count}
      </p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
