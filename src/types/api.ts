export interface DashboardStats {
  totalBlocked: number
  blockedToday?: number
  blockedThisWeek?: number
  protectionStatus?: "active" | "inactive" | "paused"
}

export interface ReportLogsResponse {
  logs: Array<{
    id: string
    url: string
    timestamp: string
  }>
  total: number
  limit: number
  offset: number
}

export interface User {
  id: string
  email: string
  name: string
}

export interface AuthResponse {
  accessToken: string
  user?: User
}

export interface ApiError {
  error: string
  message?: string
  status: number
}
