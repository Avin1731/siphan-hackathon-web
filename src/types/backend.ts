// TypeScript interfaces for all Siphan backend API response shapes
// Backend: https://kopihitamjava.hackathon.sev-2.com

export interface TrackingUser {
  id: string
  device_id: string
  browser_info: string | null
  extension_version: string | null
  created_at: string
  updated_at: string
}

export interface StatsOverview {
  totalPages: number
  imagesAnalyzed: number
  unsafeBlocked: number
  pornCount: number
  hentaiCount: number
  sexyCount: number
  avgConfidence: number
  topDomains: TopDomain[]
}

export interface TopDomain {
  domain: string
  count: number
}

export interface DailyStat {
  date: string
  pages_scanned: number
  images_analyzed: number
  unsafe_blocked: number
  porn_count: number
  hentai_count: number
  sexy_count: number
  top_domain: string | null
}

export interface RecentDetection {
  category: string
  confidence: number
  score_porn: number
  score_hentai: number
  score_sexy: number
  score_drawing: number
  score_neutral: number
  element_type: string | null
  image_width: number | null
  image_height: number | null
  detected_at: string
  domain: string | null
}

export interface Session {
  id: string
  started_at: string
  ended_at: string | null
  is_active: boolean
  pages_count: number
  unsafe_count: number
}

export interface Conversation {
  id: number
  user_id: number
  title: string
  created_at: string
  updated_at: string
  messages?: Message[]
}

export interface Message {
  id: number
  conversation_id: number
  role: "user" | "assistant"
  content: string
  created_at: string
}

export class BackendApiError extends Error {
  status: number
  code: string

  constructor(status: number, message: string, code: string = "UNKNOWN") {
    super(message)
    this.name = "BackendApiError"
    this.status = status
    this.code = code
  }
}
