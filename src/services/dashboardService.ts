import type { DashboardStats, ReportLogsResponse } from "@/types/api"
import type { ReportLog } from "@/types"
import { API_ENDPOINTS } from "@/lib/api"
import { apiClient } from "@/services/apiClient"

// Mock data untuk development ketika backend tidak tersedia
const mockDashboardStats: DashboardStats = {
  totalBlocked: 342,
  blockedToday: 18,
  blockedThisWeek: 127,
  protectionStatus: "active",
}

const mockReportLogs: ReportLog[] = [
  {
    id: "log-001",
    url: "https://example.com/unsafe-content",
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
  },
  {
    id: "log-002",
    url: "https://streaming.example/adult-preview",
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
  },
  {
    id: "log-003",
    url: "https://social.example/post/98231",
    timestamp: new Date(Date.now() - 1 * 3600000).toISOString(),
  },
  {
    id: "log-004",
    url: "https://video.platform/content/723",
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: "log-005",
    url: "https://image-host.net/gallery/unsafe",
    timestamp: new Date(Date.now() - 4 * 3600000).toISOString(),
  },
  {
    id: "log-006",
    url: "https://example.com/blocked-page-1",
    timestamp: new Date(Date.now() - 6 * 3600000).toISOString(),
  },
  {
    id: "log-007",
    url: "https://streaming.example/restricted-content",
    timestamp: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
]

// Simulate API delay
function simulateDelay(ms: number = 1000) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Check if should use mock data
function shouldUseMock(): boolean {
  if (typeof process === "undefined") return false
  return process.env.NEXT_PUBLIC_USE_MOCK === "true"
}

export const dashboardService = {
  async fetchStats(): Promise<DashboardStats | null> {
    // Jika USE_MOCK enabled, gunakan mock data
    if (shouldUseMock()) {
      await simulateDelay(1000)
      return mockDashboardStats
    }

    // Coba fetch dari API asli
    try {
      const response = await apiClient.get<DashboardStats>(
        API_ENDPOINTS.DASHBOARD_STATS
      )

      if (response.error) {
        console.warn(
          "Failed to fetch dashboard stats from API, falling back to mock:",
          response.error
        )
        // Fallback ke mock jika API gagal
        await simulateDelay(1000)
        return mockDashboardStats
      }

      return response.data || null
    } catch (error) {
      console.warn(
        "Error fetching dashboard stats, falling back to mock:",
        error
      )
      // Fallback ke mock jika terjadi error
      await simulateDelay(1000)
      return mockDashboardStats
    }
  },

  async fetchLogs(
    limit: number = 50,
    offset: number = 0
  ): Promise<ReportLogsResponse | null> {
    // Jika USE_MOCK enabled, gunakan mock data
    if (shouldUseMock()) {
      await simulateDelay(1000)
      return {
        logs: mockReportLogs.slice(offset, offset + limit),
        total: mockReportLogs.length,
        limit,
        offset,
      }
    }

    // Coba fetch dari API asli
    try {
      const params = new URLSearchParams({
        limit: String(limit),
        offset: String(offset),
      })

      const response = await apiClient.get<ReportLogsResponse>(
        `${API_ENDPOINTS.DASHBOARD_LOGS}?${params}`
      )

      if (response.error) {
        console.warn(
          "Failed to fetch report logs from API, falling back to mock:",
          response.error
        )
        // Fallback ke mock jika API gagal
        await simulateDelay(1000)
        return {
          logs: mockReportLogs.slice(offset, offset + limit),
          total: mockReportLogs.length,
          limit,
          offset,
        }
      }

      return response.data || null
    } catch (error) {
      console.warn("Error fetching report logs, falling back to mock:", error)
      // Fallback ke mock jika terjadi error
      await simulateDelay(1000)
      return {
        logs: mockReportLogs.slice(offset, offset + limit),
        total: mockReportLogs.length,
        limit,
        offset,
      }
    }
  },
}
