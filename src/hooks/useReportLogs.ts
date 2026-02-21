"use client"

import { useCallback, useEffect, useState } from "react"
import type { ReportLog } from "@/types"
import { dashboardService } from "@/services/dashboardService"

type UseReportLogsState = {
  logs: ReportLog[]
  total: number
  loading: boolean
  error: string | null
}

export function useReportLogs(limit: number = 50, refetchInterval?: number) {
  const [state, setState] = useState<UseReportLogsState>({
    logs: [],
    total: 0,
    loading: true,
    error: null,
  })
  const [offset, setOffset] = useState(0)

  const fetchData = useCallback((currentOffset: number = 0) => {
    setState((prev) => ({ ...prev, loading: true, error: null }))

    dashboardService.fetchLogs(limit, currentOffset).then((data) => {
      if (data) {
        setState({
          logs: data.logs,
          total: data.total,
          loading: false,
          error: null,
        })
      } else {
        setState({
          logs: [],
          total: 0,
          loading: false,
          error: "Failed to load report logs",
        })
      }
    })
  }, [limit])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData(offset)

    if (refetchInterval) {
      const interval = setInterval(() => fetchData(offset), refetchInterval)
      return () => clearInterval(interval)
    }
  }, [fetchData, offset, refetchInterval])

  const handleNextPage = () => {
    const nextOffset = offset + limit
    if (nextOffset < state.total) {
      setOffset(nextOffset)
    }
  }

  const handlePrevPage = () => {
    const prevOffset = Math.max(0, offset - limit)
    setOffset(prevOffset)
  }

  return { ...state, offset, setOffset, handleNextPage, handlePrevPage }
}
