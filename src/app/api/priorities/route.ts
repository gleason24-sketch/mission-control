import { NextResponse } from "next/server";

export async function GET() {
  try {
    const priorities = [
      { id: "1", title: "Fix Scout Reviews domain", category: "Operations", priority: "high", status: "in_progress" },
      { id: "2", title: "Set up Notion content pipeline", category: "Content", priority: "medium", status: "pending" },
      { id: "3", title: "Deploy Mission Control dashboard", category: "Product", priority: "high", status: "in_progress" },
      { id: "4", title: "Configure X auto-posting", category: "Content", priority: "medium", status: "pending" },
    ];

    return NextResponse.json({ priorities });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
