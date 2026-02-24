"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code,
  GitBranch,
  GitCommit,
  Folder,
  ExternalLink,
  RefreshCw,
  FileCode,
  Star,
  AlertCircle,
} from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";

const repos = [
  { 
    id: "1", 
    name: "mission-control", 
    branch: "main", 
    lastCommit: "Initial dashboard setup",
    lastCommitTime: new Date(Date.now() - 3600000).toISOString(),
    dirty: 0,
    language: "TypeScript",
    url: "https://github.com/gleason24-sketch/mission-control"
  },
  { 
    id: "2", 
    name: "x-research-skill", 
    branch: "main", 
    lastCommit: "Update README with examples",
    lastCommitTime: new Date(Date.now() - 7200000).toISOString(),
    dirty: 0,
    language: "TypeScript",
    url: "https://github.com/gleason24-sketch/x-research-skill"
  },
  { 
    id: "3", 
    name: "riot-digital-site", 
    branch: "main", 
    lastCommit: "Add new landing page",
    lastCommitTime: new Date(Date.now() - 86400000).toISOString(),
    dirty: 2,
    language: "TypeScript",
    url: ""
  },
  { 
    id: "4", 
    name: "automation-scripts", 
    branch: "dev", 
    lastCommit: "Fix cron scheduling",
    lastCommitTime: new Date(Date.now() - 172800000).toISOString(),
    dirty: 0,
    language: "Python",
    url: ""
  },
];

const languageColors: Record<string, string> = {
  TypeScript: "bg-blue-500",
  Python: "bg-yellow-500",
  JavaScript: "bg-yellow-400",
  Go: "bg-cyan-500",
  Rust: "bg-orange-500",
};

export default function CodePage() {
  const [selectedRepo, setSelectedRepo] = useState<typeof repos[0] | null>(null);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
            Code Pipeline
          </h1>
          <p className="text-muted-foreground mt-1">
            Repository management and deployment
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors">
          <RefreshCw className="w-4 h-4" />
          Sync Repos
        </button>
      </motion.div>

      {/* Repo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {repos.map((repo, index) => (
          <motion.button
            key={repo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setSelectedRepo(repo)}
            className="glass-card p-5 text-left hover:bg-white/[0.02] transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                "bg-purple-500/20 text-purple-400"
              )}>
                <Folder className="w-5 h-5" />
              </div>
              {repo.dirty > 0 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-500/20 text-yellow-400">
                  {repo.dirty} dirty
                </span>
              )}
            </div>

            <h3 className="font-semibold text-lg mb-1 group-hover:text-cyan-400 transition-colors">
              {repo.name}
            </h3>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <GitBranch className="w-3 h-3" />
                {repo.branch}
              </div>
              <span className="text-xs text-muted-foreground">•</span>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <GitCommit className="w-3 h-3" />
                {repo.lastCommit.substring(0, 20)}...
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "w-2.5 h-2.5 rounded-full",
                  languageColors[repo.language] || "bg-gray-500"
                )} />
                <span className="text-xs text-muted-foreground">{repo.language}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {formatRelativeTime(repo.lastCommitTime)}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Repo Detail */}
      {selectedRepo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedRepo(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg glass-card p-6"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">{selectedRepo.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <GitBranch className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{selectedRepo.branch}</span>
                </div>
              </div>
              {selectedRepo.url && (
                <a
                  href={selectedRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center gap-2 mb-2">
                  <GitCommit className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-medium">Last Commit</span>
                </div>
                <p className="text-sm">{selectedRepo.lastCommit}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatRelativeTime(selectedRepo.lastCommitTime)}
                </p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors">
                  <Code className="w-4 h-4" />
                  Deploy to Vercel
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] transition-colors">
                  <FileCode className="w-4 h-4" />
                  View Files
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
