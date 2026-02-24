import { NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";
import os from "os";

function getWorkspacePath(relativePath: string = ""): string {
  const workspace = process.env.WORKSPACE_PATH || "~/.openclaw/workspace";
  const expanded = workspace.replace("~", os.homedir());
  return relativePath ? path.join(expanded, relativePath) : expanded;
}

export async function GET() {
  try {
    const workspace = getWorkspacePath();
    
    // Check if workspace exists
    let workspaceExists = false;
    try {
      workspaceExists = fs.existsSync(workspace);
    } catch {
      workspaceExists = false;
    }

    const uptime = process.uptime();
    const memUsage = process.memoryUsage();

    return NextResponse.json({
      status: "online",
      uptime: ((uptime / 3600) * 100).toFixed(1), // hours as percentage-like number
      uptime_hours: uptime.toFixed(1),
      memory: {
        used: Math.round(memUsage.heapUsed / 1024 / 1024),
        total: Math.round(memUsage.heapTotal / 1024 / 1024),
      },
      workspace: {
        exists: workspaceExists,
        path: workspace,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({
      status: "error",
      error: error instanceof Error ? error.message : "Unknown error",
      timestamp: new Date().toISOString(),
    }, { status: 500 });
  }
}
