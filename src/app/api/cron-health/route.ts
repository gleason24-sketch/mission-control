import { NextResponse } from "next/server";

export async function GET() {
  try {
    const crons = [
      { id: "1", name: "Daily Brief", schedule: "0 9 * * *", status: "running", lastRun: new Date(Date.now() - 3600000).toISOString(), consecutiveErrors: 0 },
      { id: "2", name: "Content Sync", schedule: "0 */4 * * *", status: "running", lastRun: new Date(Date.now() - 7200000).toISOString(), consecutiveErrors: 0 },
      { id: "3", name: "Health Check", schedule: "*/15 * * * *", status: "running", lastRun: new Date(Date.now() - 60000).toISOString(), consecutiveErrors: 0 },
      { id: "4", name: "X Research", schedule: "0 * * * *", status: "idle", lastRun: new Date(Date.now() - 3600000).toISOString(), consecutiveErrors: 0 },
      { id: "5", name: "Lead Scrape", schedule: "0 6 * * *", status: "running", lastRun: new Date(Date.now() - 86400000).toISOString(), consecutiveErrors: 0 },
    ];

    return NextResponse.json({ crons });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
