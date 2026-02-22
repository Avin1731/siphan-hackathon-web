"use client"

import { useState, useEffect, useCallback } from "react"
import { backendApi } from "@/services/backendApi"
import type { StatsOverview, DailyStat } from "@/types/backend"

export function useTrackingStats(userId: string | null) {
  const [overview, setOverview] = useState<StatsOverview | null>(null)
  const [dailyStats, setDailyStats] = useState<DailyStat[]>([])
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
      const [overviewData, dailyData] = await Promise.all([
        backendApi.getOverview(userId),
        backendApi.getDailyStats(userId, 30),
      ])
      setOverview(overviewData)
      setDailyStats(dailyData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat data statistik")
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { overview, dailyStats, loading, error, refetch: fetchData }
}
