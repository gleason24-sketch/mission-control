"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Search,
  FileText,
  Folder,
  Link2,
  Code,
  ExternalLink,
  Plus,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const knowledgeItems = [
  { id: "1", title: "Gary Brand Worksheet", type: "doc", path: "gary-brand-worksheet.md", preview: "Spelling style, topics, tone guidelines for Gary persona..." },
  { id: "2", title: "Agent SOUL.md", type: "doc", path: "SOUL.md", preview: "Core identity: Henry - primary executive AI operator..." },
  { id: "3", title: "User Preferences", type: "doc", path: "USER.md", preview: "Scott's profile, values, and communication preferences..." },
  { id: "4", title: "X Research Skill", type: "skill", path: "skills/x-research", preview: "X/Twitter research agent using X API..." },
];

const ecosystemProducts = [
  { id: "1", name: "Scout Reviews", status: "development", health: "warning", metrics: { views: 1250, revenue: 0 } },
  { id: "2", name: "Mission Control", status: "active", health: "good", metrics: { views: 0, uptime: "99.9%" } },
  { id: "3", name: "Riot Digital Site", status: "active", health: "good", metrics: { views: 890, leads: 12 } },
  { id: "4", name: "Gary Stream", status: "active", health: "good", metrics: { followers: 465, views: 4200 } },
];

export default function KnowledgePage() {
  const [activeTab, setActiveTab] = useState<"knowledge" | "ecosystem">("knowledge");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredKnowledge = knowledgeItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
          Knowledge
        </h1>
        <p className="text-muted-foreground mt-1">
          Knowledge base and ecosystem overview
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("knowledge")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "knowledge"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <BookOpen className="w-4 h-4" />
          Knowledge
        </button>
        <button
          onClick={() => setActiveTab("ecosystem")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "ecosystem"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <Link2 className="w-4 h-4" />
          Ecosystem
        </button>
      </div>

      {activeTab === "knowledge" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search knowledge base..."
              className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-cyan-400/50"
            />
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredKnowledge.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-5 hover:bg-white/[0.02] transition-colors cursor-pointer group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    item.type === "doc" ? "bg-yellow-500/20 text-yellow-400" : "bg-purple-500/20 text-purple-400"
                  )}>
                    {item.type === "doc" ? <FileText className="w-5 h-5" /> : <Code className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate group-hover:text-cyan-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono truncate">{item.path}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-cyan-400 transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.preview}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === "ecosystem" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ecosystemProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-5 hover:bg-white/[0.02] transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    product.status === "active" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                  )}>
                    <Link2 className="w-5 h-5" />
                  </div>
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full",
                    product.health === "good" && "bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]",
                    product.health === "warning" && "bg-yellow-400 shadow-[0_0_8px_rgba(234,179,8,0.5)]",
                    product.health === "error" && "bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                  )} />
                </div>
                <h3 className="font-semibold text-lg mb-1 group-hover:text-cyan-400 transition-colors">
                  {product.name}
                </h3>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  product.status === "active" && "bg-green-500/20 text-green-400",
                  product.status === "development" && "bg-yellow-500/20 text-yellow-400",
                  product.status === "concept" && "bg-gray-500/20 text-gray-400"
                )}>
                  {product.status}
                </span>
                <div className="mt-4 pt-4 border-t border-white/[0.06] grid grid-cols-2 gap-2">
                  {product.metrics.views !== undefined && (
                    <div>
                      <p className="text-xs text-muted-foreground">Views</p>
                      <p className="font-medium">{product.metrics.views.toLocaleString()}</p>
                    </div>
                  )}
                  {product.metrics.revenue !== undefined && (
                    <div>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                      <p className="font-medium">${product.metrics.revenue}</p>
                    </div>
                  )}
                  {product.metrics.uptime && (
                    <div>
                      <p className="text-xs text-muted-foreground">Uptime</p>
                      <p className="font-medium">{product.metrics.uptime}</p>
                    </div>
                  )}
                  {product.metrics.followers && (
                    <div>
                      <p className="text-xs text-muted-foreground">Followers</p>
                      <p className="font-medium">{product.metrics.followers}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
