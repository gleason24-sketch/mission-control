import { NextResponse } from "next/server";

export async function GET() {
  try {
    const content = {
      draft: 8,
      review: 3,
      approved: 5,
      published: 12,
      items: [
        { id: "1", title: "AI Automation Best Practices", status: "draft", platform: "blog", created: new Date(Date.now() - 86400000).toISOString() },
        { id: "2", title: "Client Success Story - TechStart", status: "review", platform: "blog", created: new Date(Date.now() - 172800000).toISOString() },
        { id: "3", title: "Weekly Product Updates", status: "approved", platform: "newsletter", created: new Date(Date.now() - 259200000).toISOString() },
        { id: "4", title: "New Feature Announcement", status: "published", platform: "x", created: new Date(Date.now() - 345600000).toISOString() },
        { id: "5", title: "Case Study - RetailFlow", status: "draft", platform: "blog", created: new Date(Date.now() - 432000000).toISOString() },
      ],
    };

    return NextResponse.json({ content });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
