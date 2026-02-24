import { NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";
import os from "os";

function getWorkspacePath(relativePath: string = ""): string {
  const workspace = process.env.WORKSPACE_PATH || "~/.openclaw/workspace";
  const expanded = workspace.replace("~", os.homedir());
  return relativePath ? path.join(expanded, relativePath) : expanded;
}

function readJsonFile(filePath: string): any {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(content);
    }
  } catch (e) {
    // File doesn't exist or is invalid JSON
  }
  return null;
}

export async function GET() {
  try {
    // Mock system state data - in production, read from actual files
    const servers = [
      {
        name: "OpenClaw Gateway",
        status: "up",
        port: 31415,
        lastCheck: new Date().toISOString(),
      },
      {
        name: "Discord Bot",
        status: "up",
        port: 3000,
        lastCheck: new Date().toISOString(),
      },
      {
        name: "Telegram Bot",
        status: "warning",
        port: 3001,
        lastCheck: new Date(Date.now() - 300000).toISOString(),
      },
      {
        name: "Browser Relay",
        status: "up",
        port: 9222,
        lastCheck: new Date().toISOString(),
      },
    ];

    // Try to read from workspace
    const statePath = getWorkspacePath("state");
    const serversFile = path.join(statePath, "servers.json");
    const serversData = readJsonFile(serversFile);
    
    if (serversData && Array.isArray(serversData)) {
      return NextResponse.json({ servers: serversData });
    }

    return NextResponse.json({ servers });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
