import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const token = body?.token

  return NextResponse.json({
    accessToken: token ? `mock-access-${token}` : "mock-access-token",
    user: {
      id: "user-001",
      name: "SIPHAN User",
      email: "user@siphan.id",
    },
  })
}
