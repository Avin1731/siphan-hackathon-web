"use client"

import { useCallback, useEffect, useState } from "react"
import type { DashboardStats } from "@/types/api"
import { dashboardService } from "@/services/dashboardService"

type UseDashboardDataState = {
  data: DashboardStats | null
  loading: boolean
  error: string | null
}

export function useDashboardData(refetchInterval?: number) {
  const [state, setState] = useState<UseDashboardDataState>({
    data: null,
    loading: true,
    error: null,
  })

  const fetchData = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }))

    const data = await dashboardService.fetchStats()

    if (data) {
      setState({ data, loading: false, error: null })
    } else {
      setState({
        data: null,
        loading: false,
        error: "Failed to load dashboard stats",
      })
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()

    if (refetchInterval) {
      const interval = setInterval(() => {
        fetchData()
      }, refetchInterval)
      return () => clearInterval(interval)
    }
  }, [fetchData, refetchInterval])

  return { ...state, refetch: fetchData }
}
