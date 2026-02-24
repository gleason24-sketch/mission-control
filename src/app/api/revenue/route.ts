import { NextResponse } from "next/server";

export async function GET() {
  try {
    const revenue = {
      current: 2847,
      monthlyBurn: 892,
      net: 1955,
      history: [
        { month: "Aug", revenue: 1200, burn: 800, net: 400 },
        { month: "Sep", revenue: 1800, burn: 850, net: 950 },
        { month: "Oct", revenue: 2100, burn: 900, net: 1200 },
        { month: "Nov", revenue: 2400, burn: 880, net: 1520 },
        { month: "Dec", revenue: 2600, burn: 920, net: 1680 },
        { month: "Jan", revenue: 2847, burn: 892, net: 1955 },
      ],
    };

    return NextResponse.json({ revenue });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
