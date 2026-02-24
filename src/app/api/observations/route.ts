import { NextResponse } from "next/server";

export async function GET() {
  try {
    const observations = [
      { id: "1", text: "Scout Reviews domain is suspended - needs renewal", severity: "high", timestamp: new Date().toISOString() },
      { id: "2", text: "X Research skill installed successfully", severity: "info", timestamp: new Date(Date.now() - 3600000).toISOString() },
      { id: "3", text: "GitHub token validated for gleason24-sketch", severity: "info", timestamp: new Date(Date.now() - 7200000).toISOString() },
    ];

    return NextResponse.json({ observations });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
