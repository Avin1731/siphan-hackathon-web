import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    totalBlocked: 342,
    blockedToday: 12,
    blockedThisWeek: 68,
    protectionStatus: "active",
  })
}
