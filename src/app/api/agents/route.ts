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

function readMarkdownFile(filePath: string): string {
  try {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, "utf-8");
    }
  } catch (e) {
    // File doesn't exist
  }
  return "";
}

export async function GET() {
  try {
    // Default agents
    const agents = [
      {
        id: "henry",
        name: "Henry",
        role: "Primary Operator",
        model: "MiniMax-M2.5",
        level: "L1",
        status: "active",
        personality: readMarkdownFile(getWorkspacePath("SOUL.md")),
        capabilities: "Executive operations, strategic decisions, client communication",
      },
      {
        id: "sloane",
        name: "Sloane",
        role: "Research Agent",
        model: "MiniMax-M2.5",
        level: "L2",
        status: "active",
        personality: "Analytical and thorough. Focuses on research and gathering information.",
        capabilities: "Web research, data analysis, competitive intelligence",
      },
      {
        id: "arlo",
        name: "Arlo",
        role: "Coding Agent",
        model: "MiniMax-M2.5",
        level: "L2",
        status: "idle",
        personality: "Detail-oriented developer. Focuses on code quality and best practices.",
        capabilities: "Code generation, debugging, Git operations, deployment",
      },
      {
        id: "jack",
        name: "Jack",
        role: "General Purpose",
        model: "MiniMax-M2.5",
        level: "L1",
        status: "idle",
        personality: "Helpful and versatile. Handles various tasks as needed.",
        capabilities: "General assistance, task execution, automation",
      },
    ];

    // Try to read from workspace
    const agentsPath = getWorkspacePath("agents");
    const registryFile = path.join(agentsPath, "registry.json");
    const registryData = readJsonFile(registryFile);
    
    if (registryData && Array.isArray(registryData)) {
      return NextResponse.json({ agents: registryData });
    }

    return NextResponse.json({ agents });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
