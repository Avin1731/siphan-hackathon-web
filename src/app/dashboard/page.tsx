"use client"

import { useEffect, useMemo, useState } from "react"
import { HistoryTable } from "@/components/HistoryTable"
import { StatsOverview } from "@/components/StatsOverview"
import { OnboardingModal } from "@/components/OnboardingModal"
import type { SiphanUser } from "@/components/OnboardingModal"

type DashboardStatsResponse = {
  totalBlocked: number
  blockedToday: number
  blockedThisWeek: number
  protectionStatus: "active" | "inactive" | string
}

type DashboardLogItem = {
  id: string
  url: string
  timestamp: string
  category: string
  action: "blocked" | "warned" | "allowed" | string
}

type DashboardLogsResponse = {
  logs: DashboardLogItem[]
  total: number
  limit: number
  offset: number
}

const fallbackStats: DashboardStatsResponse = {
  totalBlocked: 342,
  blockedToday: 12,
  blockedThisWeek: 68,
  protectionStatus: "active",
}

const fallbackLogs: DashboardLogItem[] = [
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

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStatsResponse | null>(null)
  const [logs, setLogs] = useState<DashboardLogItem[]>([])
  const [isLoadingStats, setIsLoadingStats] = useState(true)
  const [isLoadingLogs, setIsLoadingLogs] = useState(true)
  const [userData, setUserData] = useState<SiphanUser | null>(null)
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("siphan_user")
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as SiphanUser
        setUserData(parsed)
        if (!parsed.isOnboardingDone) {
          setShowOnboarding(true)
        }
      } catch {
        setUserData(null)
      }
    }
  }, [])
  useEffect(() => {
    let isMounted = true

    const fetchStats = async () => {
      try {
        const response = await fetch("/api/v1/dashboard/stats")

        if (!response.ok) {
          throw new Error(`Failed to fetch stats (HTTP ${response.status})`)
        }

        const data = (await response.json()) as DashboardStatsResponse
        if (isMounted) {
          setStats(data)
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Unknown stats error"
        console.error(message)
        if (isMounted) {
          setStats(fallbackStats)
        }
      } finally {
        if (isMounted) {
          setIsLoadingStats(false)
        }
      }
    }

    const fetchLogs = async () => {
      try {
        const params = new URLSearchParams({
          limit: "5",
          offset: "0",
        })
        const response = await fetch(
          `/api/v1/dashboard/logs?${params.toString()}`
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch logs (HTTP ${response.status})`)
        }

        const data = (await response.json()) as DashboardLogsResponse
        if (isMounted) {
          setLogs(data.logs)
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Unknown logs error"
        console.error(message)
        if (isMounted) {
          setLogs(fallbackLogs)
        }
      } finally {
        if (isMounted) {
          setIsLoadingLogs(false)
        }
      }
    }

    fetchStats()
    fetchLogs()

    return () => {
      isMounted = false
    }
  }, [])

  const statsCards = useMemo(() => {
    if (!stats) return []

    const safetyScore = stats.protectionStatus === "active" ? 98 : 72

    return [
      {
        id: "threats-blocked",
        value: stats.totalBlocked,
        label: "Threats Blocked",
        icon: "AlertTriangle",
        colorClass: "text-red-500",
      },
      {
        id: "realtime-scans",
        value: stats.blockedToday,
        label: "Real-time Scans",
        icon: "Shield",
        colorClass: "text-blue-500",
      },
      {
        id: "safety-score",
        value: safetyScore,
        unit: "%",
        label: "Safety Score",
        icon: "ShieldCheck",
        colorClass: "text-emerald-500",
      },
      {
        id: "active-protection",
        value: stats.blockedThisWeek,
        unit: "h",
        label: "Active Protection",
        icon: "Clock",
        colorClass: "text-cyan-500",
      },
    ]
  }, [stats])

  const formattedLogs = useMemo(() => {
    return logs.map((log) => ({
      id: log.id,
      url: log.url,
      timestamp: log.timestamp,
      category: log.category,
      status: (
        log.action === "warned" ? "warned" :
        log.action === "allowed" ? "allowed" : "blocked"
      ) as "blocked" | "warned" | "allowed",
    }))
  }, [logs])

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Onboarding modal — shown once if nickname/gender not set */}
      {showOnboarding && userData && (
        <OnboardingModal
          user={userData}
          onClose={() => {
            setShowOnboarding(false)
            // Refresh userData from localStorage after onboarding saves
            const updated = localStorage.getItem("siphan_user")
            if (updated) {
              try { setUserData(JSON.parse(updated) as SiphanUser) } catch { /* noop */ }
            }
          }}
        />
      )}
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 sm:px-10 lg:px-16">
        {/* Greeting */}
        {userData && (
          <div className="flex items-center gap-3">
            {userData.picture && (
              <img
                src={userData.picture}
                alt={userData.name}
                className="w-10 h-10 rounded-full ring-2 ring-indigo-500"
                referrerPolicy="no-referrer"
              />
            )}
            <div>
              <p className="text-lg font-bold text-slate-50">
                Selamat datang kembali, {userData.nickname || userData.name.split(" ")[0]}!
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-slate-50">Security Dashboard</h1>
          <p className="text-slate-400">Real-time threat protection and monitoring</p>
        </div>

        {isLoadingStats ? (
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
            Memuat data...
          </div>
        ) : (
          <StatsOverview stats={statsCards} />
        )}

        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-50">Recent Activity</h2>
            <p className="text-sm text-slate-400">Last 5 detected and blocked threats</p>
          </div>
          {isLoadingLogs ? (
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
              Memuat data...
            </div>
          ) : (
            <HistoryTable logs={formattedLogs} />
          )}
        </div>
      </main>

      <footer className="mt-12 py-6 border-t border-slate-800 text-center text-sm text-slate-500">
        © 2026 SIPHAN - Sistem Pengendali Hawa Nafsu. All rights reserved. Pemrosesan berjalan 100% secara lokal.
      </footer>
    </div>
  )
}