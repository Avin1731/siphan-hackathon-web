import { NextResponse } from "next/server"

const logs = [
  {
    id: "log-001",
    url: "malware-distribution.example/payload",
    timestamp: "2026-02-21T14:32:00.000Z",
    category: "Malware",
    action: "blocked",
  },
  {
    id: "log-002",
    url: "phishing-site.fake/login-clone",
    timestamp: "2026-02-21T13:15:00.000Z",
    category: "Phishing",
    action: "blocked",
  },
  {
    id: "log-003",
    url: "suspicious-redirect.io/tracking",
    timestamp: "2026-02-21T11:47:00.000Z",
    category: "Suspicious",
    action: "warned",
  },
  {
    id: "log-004",
    url: "trusted-cdn.example/resource",
    timestamp: "2026-02-21T10:23:00.000Z",
    category: "Safe",
    action: "allowed",
  },
  {
    id: "log-005",
    url: "ransomware-c2.net/command",
    timestamp: "2026-02-21T09:08:00.000Z",
    category: "C2 Server",
    action: "blocked",
  },
]

export async function GET(request: Request) {
  const url = new URL(request.url)
  const limitParam = Number(url.searchParams.get("limit"))
  const offsetParam = Number(url.searchParams.get("offset"))

  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 5
  const offset =
    Number.isFinite(offsetParam) && offsetParam >= 0 ? offsetParam : 0

  const slice = logs.slice(offset, offset + limit)

  return NextResponse.json({
    logs: slice,
    total: logs.length,
    limit,
    offset,
  })
}
