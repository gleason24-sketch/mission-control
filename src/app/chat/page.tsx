"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Terminal,
  Send,
  Mic,
  MicOff,
  Hash,
  AtSign,
  Compass,
} from "lucide-react";
import { cn, formatTime } from "@/lib/utils";

const sessions = [
  { id: "1", name: "Main Session", channel: "discord", lastMessage: "Working on Mission Control...", time: new Date().toISOString() },
  { id: "2", name: "Henry - Primary", channel: "telegram", lastMessage: "Task completed", time: new Date(Date.now() - 3600000).toISOString() },
  { id: "3", name: "Research Session", channel: "discord", lastMessage: "Found 47 relevant tweets", time: new Date(Date.now() - 7200000).toISOString() },
];

const messages = [
  { id: "1", role: "user", content: "Hey, can you check on Scout Reviews?", time: new Date(Date.now() - 300000).toISOString() },
  { id: "2", role: "assistant", content: "Checked it - the domain is suspended. It's redirecting to a Bluehost parking page. Need to renew through Bluehost.", time: new Date(Date.now() - 240000).toISOString() },
  { id: "3", role: "user", content: "Got it, thanks. Also need you to set up the X Research skill we talked about.", time: new Date(Date.now() - 180000).toISOString() },
  { id: "4", role: "assistant", content: "Done! Installed the x-research skill from GitHub. You can now use `bun run x-search.ts search \"query\"` to search X. Need your X API Bearer Token to activate it though.", time: new Date(Date.now() - 120000).toISOString() },
];

const commands = [
  { id: "1", command: "search x for [query]", description: "Search X/Twitter for a query" },
  { id: "2", command: "deploy to vercel", description: "Deploy current project to Vercel" },
  { id: "3", command: "create channel [name]", description: "Create a new Discord channel" },
  { id: "4", command: "run cron [name]", description: "Manually trigger a cron job" },
];

export default function ChatPage() {
  const [activeTab, setActiveTab] = useState<"chat" | "command">("chat");
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1920px] mx-auto h-[calc(100vh-5rem)]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient">
          Chat
        </h1>
        <p className="text-muted-foreground mt-1">
          Communication center with agents
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("chat")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "chat"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <MessageSquare className="w-4 h-4" />
          Chat
        </button>
        <button
          onClick={() => setActiveTab("command")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === "command"
              ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
              : "bg-white/[0.03] text-muted-foreground hover:bg-white/[0.06]"
          )}
        >
          <Terminal className="w-4 h-4" />
          Command
        </button>
      </div>

      {activeTab === "chat" && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100%-8rem)]">
          {/* Sessions Sidebar */}
          <div className="glass-card p-4 lg:col-span-1 overflow-y-auto">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Sessions</h3>
            <div className="space-y-2">
              {sessions.map((session) => (
                <button
                  key={session.id}
                  className="w-full p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors text-left"
                >
                  <div className="flex items-center gap-2 mb-1">
                    {session.channel === "discord" ? (
                      <Hash className="w-3 h-3 text-muted-foreground" />
                    ) : (
                      <AtSign className="w-3 h-3 text-muted-foreground" />
                    )}
                    <span className="text-sm font-medium truncate">{session.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{session.lastMessage}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="glass-card lg:col-span-2 flex flex-col">
            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div className={cn(
                    "max-w-[80%] p-3 rounded-2xl",
                    msg.role === "user" 
                      ? "bg-cyan-500/20 text-cyan-100 rounded-br-md" 
                      : "bg-white/[0.06] text-foreground rounded-bl-md"
                  )}>
                    <p className="text-sm">{msg.content}</p>
                    <p className={cn(
                      "text-xs mt-1",
                      msg.role === "user" ? "text-cyan-300/70" : "text-muted-foreground"
                    )}>
                      {formatTime(msg.time)}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/50"
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button
                  onClick={() => setIsListening(!isListening)}
                  className={cn(
                    "p-3 rounded-xl transition-colors",
                    isListening 
                      ? "bg-red-500/20 text-red-400 animate-pulse" 
                      : "bg-white/[0.06] hover:bg-white/[0.1]"
                  )}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <button
                  onClick={handleSend}
                  className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "command" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold mb-4">Quick Commands</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {commands.map((cmd) => (
              <button
                key={cmd.id}
                className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors text-left group"
              >
                <code className="text-sm font-mono text-cyan-400 group-hover:text-cyan-300">
                  {cmd.command}
                </code>
                <p className="text-xs text-muted-foreground mt-1">{cmd.description}</p>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );

  function handleSend() {
    if (!input.trim()) return;
    setInput("");
  }
}
