import { NextResponse } from "next/server";

export async function GET() {
  try {
    const clients = [
      { 
        id: "1", 
        name: "TechStart Inc", 
        status: "active", 
        contacts: ["john@techstart.com"],
        lastInteraction: new Date(Date.now() - 86400000).toISOString(),
        nextAction: "Follow up on implementation",
        revenue: 1500,
      },
      { 
        id: "2", 
        name: "RetailFlow", 
        status: "proposal", 
        contacts: ["sarah@retailflow.com"],
        lastInteraction: new Date(Date.now() - 172800000).toISOString(),
        nextAction: "Send proposal",
        revenue: 0,
      },
      { 
        id: "3", 
        name: "DataSync LLC", 
        status: "meeting", 
        contacts: ["mike@datasync.io"],
        lastInteraction: new Date(Date.now() - 259200000).toISOString(),
        nextAction: "Schedule demo",
        revenue: 0,
      },
      { 
        id: "4", 
        name: "CloudNine", 
        status: "prospect", 
        contacts: ["info@cloudnine.tech"],
        lastInteraction: new Date(Date.now() - 345600000).toISOString(),
        nextAction: "Initial outreach",
        revenue: 0,
      },
    ];

    return NextResponse.json({ clients });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
