export interface ReportLog {
  id: string
  url: string
  timestamp: string
}

export interface DashboardData {
  totalBlocked: number
  logs: ReportLog[]
}
