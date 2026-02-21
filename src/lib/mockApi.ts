// Mock API responses for local development
// This file can be used to mock API responses when the backend is not available

import type { DashboardStats, ReportLogsResponse } from "@/types/api"

export const mockDashboardStats: DashboardStats = {
  totalBlocked: 342,
  blockedToday: 18,
  blockedThisWeek: 127,
  protectionStatus: "active",
}

export const mockReportLogs: ReportLogsResponse = {
  logs: [
    {
      id: "log-001",
      url: "https://example.com/unsafe-content",
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(), // 5 minutes ago
    },
    {
      id: "log-002",
      url: "https://streaming.example/adult-preview",
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(), // 15 minutes ago
    },
    {
      id: "log-003",
      url: "https://social.example/post/98231",
      timestamp: new Date(Date.now() - 1 * 3600000).toISOString(), // 1 hour ago
    },
    {
      id: "log-004",
      url: "https://video.platform/content/723",
      timestamp: new Date(Date.now() - 2 * 3600000).toISOString(), // 2 hours ago
    },
    {
      id: "log-005",
      url: "https://image-host.net/gallery/unsafe",
      timestamp: new Date(Date.now() - 4 * 3600000).toISOString(), // 4 hours ago
    },
    {
      id: "log-006",
      url: "https://example.com/blocked-page-1",
      timestamp: new Date(Date.now() - 6 * 3600000).toISOString(), // 6 hours ago
    },
    {
      id: "log-007",
      url: "https://streaming.example/restricted-content",
      timestamp: new Date(Date.now() - 1 * 86400000).toISOString(), // 1 day ago
    },
  ],
  total: 342,
  limit: 50,
  offset: 0,
}

// Helper function to simulate API delay
export async function simulateDelay(ms: number = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Mock API client for testing
export const mockApiClient = {
  async getDashboardStats() {
    await simulateDelay()
    return mockDashboardStats
  },

  async getReportLogs(limit: number = 50, offset: number = 0) {
    await simulateDelay()
    return {
      ...mockReportLogs,
      logs: mockReportLogs.logs.slice(offset, offset + limit),
      limit,
      offset,
    }
  },

  async loginWithGoogle() {
    await simulateDelay()
    return {
      accessToken: "mock-jwt-token-" + Date.now(),
      user: {
        id: "user-" + Math.random().toString(36).substr(2, 9),
        email: "user@example.com",
        name: "Demo User",
      },
    }
  },
}
