"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  CheckCircle2,
  Clock,
  Eye,
  Send,
  Edit,
  Trash2,
  Plus,
  Sparkles,
} from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";

const contentItems = [
  { id: "1", title: "AI Automation Best Practices Guide", status: "draft", platform: "blog", preview: "Learn how to automate your business...", created: new Date(Date.now() - 86400000).toISOString() },
  { id: "2", title: "Client Success Story - TechStart", status: "review", platform: "blog", preview: "How we helped TechStart increase...", created: new Date(Date.now() - 172800000).toISOString() },
  { id: "3", title: "Weekly Product Updates #12", status: "approved", platform: "newsletter", preview: "New features, improvements, and...", created: new Date(Date.now() - 259200000).toISOString() },
  { id: "4", title: "New Feature Announcement", status: "published", platform: "x", preview: "Exciting news! We're launching...", created: new Date(Date.now() - 345600000).toISOString() },
  { id: "5", title: "Case Study - RetailFlow", status: "draft", platform: "blog", preview: "RetailFlow saw 300% increase...", created: new Date(Date.now() - 432000000).toISOString() },
];

const platforms = ["all", "blog", "x", "newsletter", "pinterest"];

export default function ContentPage() {
  const [filter, setFilter] = useState("all");
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const filteredItems = filter === "all" 
    ? contentItems 
    : contentItems.filter(item => item.platform === filter);

  const statusColumns = [
    { id: "draft", label: "Draft", color: "gray", items: filteredItems.filter(i => i.status === "draft") },
    { id: "review", label: "Review", color: "yellow", items: filteredItems.filter(i => i.status === "review") },
    { id: "approved", label: "Approved", color: "blue", items: filteredItems.filter(i => i.status === "approved") },
    { id: "published", label: "Published", color: "green", items: filteredItems.filter(i => i.status === "published") },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
            Content Pipeline
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage and track all content across platforms
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors">
          <Plus className="w-4 h-4" />
          New Content
        </button>
      </motion.div>

      {/* Platform Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {platforms.map((platform) => (
          <button
            key={platform}
            onClick={() => setFilter(platform)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm transition-colors capitalize",
              filter === platform 
                ? "bg-cyan-400/20 text-cyan-400" 
                : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
            )}
          >
            {platform}
          </button>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statusColumns.map((column) => (
          <div key={column.id} className="glass-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium flex items-center gap-2">
                <span className={cn(
                  "w-2 h-2 rounded-full",
                  column.color === "gray" && "bg-gray-400",
                  column.color === "yellow" && "bg-yellow-400",
                  column.color === "blue" && "bg-blue-400",
                  column.color === "green" && "bg-green-400"
                )} />
                {column.label}
              </h3>
              <span className="text-xs text-muted-foreground">{column.items.length}</span>
            </div>
            <div className="space-y-3">
              {column.items.map((item) => (
                <motion.div
                  key={item.id}
                  layoutId={item.id}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors cursor-grab"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/[0.06] text-muted-foreground capitalize">
                      {item.platform}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatRelativeTime(item.created)}
                    </span>
                  </div>
                  <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">{item.preview}</p>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.04]">
                    <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
                      <Edit className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                    {item.status === "approved" && (
                      <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
                        <Send className="w-3.5 h-3.5 text-cyan-400" />
                      </button>
                    )}
                    <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors ml-auto">
                      <Trash2 className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
