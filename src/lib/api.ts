// API Configuration
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "/api/v1"

// API Endpoints
export const API_ENDPOINTS = {
  // Dashboard
  DASHBOARD_STATS: "/dashboard/stats",
  DASHBOARD_LOGS: "/dashboard/logs",

  // Auth
  AUTH_GOOGLE: "/auth/google",
  AUTH_LOGOUT: "/auth/logout",

  // User
  USER_PROFILE: "/user/profile",
} as const

// Request timeout (milliseconds)
export const REQUEST_TIMEOUT = 10000

// Retry configuration
export const RETRY_CONFIG = {
  maxRetries: 3,
  retryDelay: 1000, // 1 second
  retryableStatusCodes: [408, 429, 500, 502, 503, 504],
} as const
