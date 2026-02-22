"use client"

import { useState, useEffect, useCallback } from "react"
import { backendApi } from "@/services/backendApi"
import type {
  StatsOverview,
  DailyStat,
  RecentDetection,
  Session,
} from "@/types/backend"

export function useAnalyticsData(userId: string | null) {
  const [overview, setOverview] = useState<StatsOverview | null>(null)
  const [dailyStats, setDailyStats] = useState<DailyStat[]>([])
  const [recentDetections, setRecentDetections] = useState<RecentDetection[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    if (!userId) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const [overviewData, dailyData, detectionsData, sessionsData] =
        await Promise.all([
          backendApi.getOverview(userId),
          backendApi.getDailyStats(userId, 30),
          backendApi.getRecentDetections(userId, 20),
          backendApi.getSessions(userId),
        ])
      setOverview(overviewData)
      setDailyStats(dailyData)
      setRecentDetections(detectionsData)
      setSessions(sessionsData)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat data analitik"
      )
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return {
    overview,
    dailyStats,
    recentDetections,
    sessions,
    loading,
    error,
    refetch: fetchData,
  }
}
