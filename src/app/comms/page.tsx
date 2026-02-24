"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  MessageSquare,
  Bell,
  Search,
  Mail,
  Hash,
  Phone,
  Plus,
  ChevronRight,
  Clock,
} from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";

const recentMessages = [
  { id: "1", platform: "discord", channel: "henry", content: "Need you to check Scout Reviews", user: "Scott", time: new Date(Date.now() - 60000).toISOString() },
  { id: "2", platform: "telegram", content: "X Research is working!", user: "Henry", time: new Date(Date.now() - 300000).toISOString() },
  { id: "3", platform: "discord", channel: "scout-reviews", content: "Domain renewal status?", user: "Scott", time: new Date(Date.now() - 600000).toISOString() },
];

const notifications = [
  { id: "1", type: "alert", message: "Scout Reviews domain suspended", time: new Date(Date.now() - 60000).toISOString() },
  { id: "2", type: "success", message: "X Research skill installed", time: new Date(Date.now() - 3600000).toISOString() },
  { id: "3", type: "info", message: "GitHub token validated", time: new Date(Date.now() - 7200000).toISOString() },
];

const clients = [
  { id: "1", name: "TechStart Inc", status: "active", contacts: ["john@techstart.com"], lastInteraction: new Date(Date.now() - 86400000).toISOString(), nextAction: "Follow up on implementation", revenue: 1500 },
  { id: "2", name: "RetailFlow", status: "proposal", contacts: ["sarah@retailflow.com"], lastInteraction: new Date(Date.now() - 172800000).toISOString(), nextAction: "Send proposal", revenue: 0 },
  { id: "3", name: "DataSync LLC", status: "meeting", contacts: ["mike@datasync.io"], lastInteraction: new Date(Date.now() - 259200000).toISOString(), nextAction: "Schedule demo", revenue: 0 },
  { id: "4", name: "CloudNine", status: "prospect", contacts: ["info@cloudnine.tech"], lastInteraction: new Date(Date.now() - 345600000).toISOString(), nextAction: "Initial outreach", revenue: 0 },
  { id: "5", name: "PrimeMedia", status: "prospect", contacts: ["alex@primemedia.com"], lastInteraction: new Date(Date.now() - 432000000).toISOString(), nextAction: "Cold outreach", revenue: 0 },
];

const statusColumns = [
  { id: "prospect", label: "Prospect", color: "gray" },
  { id: "contacted", label: "Contacted", color: "yellow" },
  { id: "meeting", label: "Meeting", color: "blue" },
  { id: "proposal", label: "Proposal", color: "purple" },
  { id: "active", label: "Active", color: "green" },
];

export default function CommsPage() {
  const [activeTab, setActiveTab] = useState<"comms" | "crm">("comms");

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
          Communications
        </h1>
        <p className="text-muted-foreground mt-1">
          Messages, notifications, and client CRM
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("comms")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "comms"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <MessageSquare className="w-4 h-4" />
          Comms
        </button>
        <button
          onClick={() => setActiveTab("crm")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "crm"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <Users className="w-4 h-4" />
          CRM
        </button>
      </div>

      {activeTab === "comms" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Recent Messages */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              Recent Messages
            </h2>
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {msg.platform === "discord" ? (
                      <Hash className="w-3 h-3 text-muted-foreground" />
                    ) : (
                      <Phone className="w-3 h-3 text-muted-foreground" />
                    )}
                    <span className="text-xs text-muted-foreground">{msg.user}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">
                      {formatRelativeTime(msg.time)}
                    </span>
                  </div>
                  <p className="text-sm">{msg.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4 text-yellow-400" />
              Notifications
            </h2>
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                >
                  <div className={cn(
                    "w-2 h-2 rounded-full mt-2",
                    notif.type === "alert" && "bg-red-400",
                    notif.type === "success" && "bg-green-400",
                    notif.type === "info" && "bg-blue-400"
                  )} />
                  <div className="flex-1">
                    <p className="text-sm">{notif.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatRelativeTime(notif.time)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === "crm" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Kanban */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {statusColumns.map((column) => {
              const columnClients = clients.filter(c => c.status === column.id);
              return (
                <div key={column.id} className="glass-card p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium flex items-center gap-2">
                      <span className={cn(
                        "w-2 h-2 rounded-full",
                        column.color === "gray" && "bg-gray-400",
                        column.color === "yellow" && "bg-yellow-400",
                        column.color === "blue" && "bg-blue-400",
                        column.color === "purple" && "bg-purple-400",
                        column.color === "green" && "bg-green-400"
                      )} />
                      {column.label}
                    </h3>
                    <span className="text-xs text-muted-foreground">{columnClients.length}</span>
                  </div>
                  <div className="space-y-3">
                    {columnClients.map((client) => (
                      <div
                        key={client.id}
                        className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors cursor-pointer"
                      >
                        <h4 className="font-medium text-sm mb-1">{client.name}</h4>
                        <p className="text-xs text-muted-foreground mb-2">
                          {client.contacts[0]}
                        </p>
                        <p className="text-xs text-cyan-400">→ {client.nextAction}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
