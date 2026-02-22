import {
  type TrackingUser,
  type StatsOverview,
  type TopDomain,
  type DailyStat,
  type RecentDetection,
  type Session,
  type Conversation,
  type Message,
  BackendApiError,
} from "@/types/backend"

const BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ??
  "https://kopihitamjava.hackathon.sev-2.com"

const REQUEST_TIMEOUT = 10_000

class BackendApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  // ── Internal helpers ──────────────────────────────────────────────

  private getBackendToken(): string | null {
    if (typeof window === "undefined") return null
    return localStorage.getItem("siphan_backend_token")
  }

  private async request<T>(
    path: string,
    options: {
      method?: string
      body?: unknown
      authenticated?: boolean
    } = {}
  ): Promise<T> {
    const { method = "GET", body, authenticated = false } = options

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    }

    if (authenticated) {
      const token = this.getBackendToken()
      if (!token) {
        throw new BackendApiError(401, "Tidak ada token autentikasi", "NO_TOKEN")
      }
      headers["Authorization"] = `Bearer ${token}`
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      })

      if (!response.ok) {
        let errorMessage = `Request failed (${response.status})`
        try {
          const errorBody = await response.json()
          errorMessage = errorBody.error ?? errorBody.message ?? errorMessage
        } catch {
          // ignore parse error
        }

        const code =
          response.status === 401 || response.status === 403
            ? "AUTH_ERROR"
            : response.status >= 500
              ? "SERVER_ERROR"
              : "CLIENT_ERROR"

        throw new BackendApiError(response.status, errorMessage, code)
      }

      const data = (await response.json()) as T
      return data
    } catch (error) {
      if (error instanceof BackendApiError) throw error

      if (error instanceof DOMException && error.name === "AbortError") {
        throw new BackendApiError(0, "Request timeout", "TIMEOUT")
      }

      throw new BackendApiError(
        0,
        error instanceof Error ? error.message : "Network error",
        "NETWORK_ERROR"
      )
    } finally {
      clearTimeout(timeoutId)
    }
  }

  // ── Tracking (public) ─────────────────────────────────────────────

  async registerUser(
    deviceId: string,
    browserInfo?: string,
    extensionVersion?: string
  ): Promise<TrackingUser> {
    const result = await this.request<{ user: TrackingUser }>(
      "/api/tracking/register",
      {
        method: "POST",
        body: { deviceId, browserInfo, extensionVersion },
      }
    )
    return result.user
  }

  async startSession(userId: string): Promise<{ id: string; started_at: string }> {
    return this.request("/api/tracking/session/start", {
      method: "POST",
      body: { userId },
    })
  }

  async endSession(sessionId: string): Promise<{ id: string; endedAt: string }> {
    return this.request("/api/tracking/session/end", {
      method: "POST",
      body: { sessionId },
    })
  }

  // ── Stats (public) ────────────────────────────────────────────────

  private parseOverview(raw: Record<string, unknown>): StatsOverview {
    return {
      totalPages: Number(raw.totalPages ?? 0),
      imagesAnalyzed: Number(raw.totalAnalyzed ?? raw.imagesAnalyzed ?? 0),
      unsafeBlocked: Number(raw.totalUnsafe ?? raw.unsafeBlocked ?? 0),
      pornCount: Number((raw.categoryBreakdown as Record<string, number>)?.porn ?? raw.pornCount ?? 0),
      hentaiCount: Number((raw.categoryBreakdown as Record<string, number>)?.hentai ?? raw.hentaiCount ?? 0),
      sexyCount: Number((raw.categoryBreakdown as Record<string, number>)?.sexy ?? raw.sexyCount ?? 0),
      avgConfidence: Number(raw.avgConfidence ?? 0),
      topDomains: (raw.topDomains as TopDomain[]) ?? [],
    }
  }

  async getOverview(userId: string): Promise<StatsOverview> {
    const raw = await this.request<Record<string, unknown>>(`/api/stats/overview/${userId}`)
    const overview = this.parseOverview(raw)
    // If user has no personal data, fetch aggregate stats
    if (overview.totalPages === 0 && overview.imagesAnalyzed === 0) {
      try {
        const aggRaw = await this.request<Record<string, unknown>>(`/api/stats/overview-all`)
        return this.parseOverview(aggRaw)
      } catch {
        // fallback to user's empty data
      }
    }
    return overview
  }

  private parseDailyStats(raw: Record<string, unknown>[]): DailyStat[] {
    return raw.map((d) => ({
      date: String(d.date ?? ""),
      pages_scanned: Number(d.pagesScanned ?? d.pages_scanned ?? 0),
      images_analyzed: Number(d.imagesAnalyzed ?? d.images_analyzed ?? 0),
      unsafe_blocked: Number(d.unsafeBlocked ?? d.unsafe_blocked ?? 0),
      porn_count: Number(d.pornCount ?? d.porn_count ?? 0),
      hentai_count: Number(d.hentaiCount ?? d.hentai_count ?? 0),
      sexy_count: Number(d.sexyCount ?? d.sexy_count ?? 0),
      top_domain: (d.topDomain ?? d.top_domain ?? null) as string | null,
    }))
  }

  async getDailyStats(userId: string, days: number = 30): Promise<DailyStat[]> {
    const raw = await this.request<Record<string, unknown>[]>(
      `/api/stats/daily/${userId}?days=${days}`
    )
    const stats = this.parseDailyStats(raw)
    // If user has no daily data, fetch aggregate
    if (stats.length === 0) {
      try {
        const aggRaw = await this.request<Record<string, unknown>[]>(
          `/api/stats/daily-all?days=${days}`
        )
        return this.parseDailyStats(aggRaw)
      } catch {
        // fallback to empty
      }
    }
    return stats
  }

  private parseDetections(raw: Record<string, unknown>[]): RecentDetection[] {
    return raw.map((d) => {
      const scores = (d.scores ?? {}) as Record<string, number | null>
      return {
        category: String(d.category ?? ""),
        confidence: Number(d.confidence ?? 0),
        score_porn: Number(scores.porn ?? d.score_porn ?? 0),
        score_hentai: Number(scores.hentai ?? d.score_hentai ?? 0),
        score_sexy: Number(scores.sexy ?? d.score_sexy ?? 0),
        score_drawing: Number(scores.drawing ?? d.score_drawing ?? 0),
        score_neutral: Number(scores.neutral ?? d.score_neutral ?? 0),
        element_type: (d.elementType ?? d.element_type ?? null) as string | null,
        image_width: (d.imageWidth ?? d.image_width ?? null) as number | null,
        image_height: (d.imageHeight ?? d.image_height ?? null) as number | null,
        detected_at: String(d.detectedAt ?? d.detected_at ?? ""),
        domain: (d.domain ?? null) as string | null,
      }
    })
  }

  async getRecentDetections(
    userId: string,
    limit: number = 20
  ): Promise<RecentDetection[]> {
    const raw = await this.request<Record<string, unknown>[]>(
      `/api/stats/recent/${userId}?limit=${limit}`
    )
    const detections = this.parseDetections(raw)
    if (detections.length === 0) {
      try {
        const aggRaw = await this.request<Record<string, unknown>[]>(
          `/api/stats/recent-all?limit=${limit}`
        )
        return this.parseDetections(aggRaw)
      } catch {
        // fallback
      }
    }
    return detections
  }

  private parseSessions(raw: Record<string, unknown>[]): Session[] {
    return raw.map((s) => ({
      id: String(s.id ?? ""),
      started_at: String(s.startedAt ?? s.started_at ?? ""),
      ended_at: (s.endedAt ?? s.ended_at ?? null) as string | null,
      is_active: Boolean(s.isActive ?? s.is_active ?? false),
      pages_count: Number(s.pagesCount ?? s.pages_count ?? 0),
      unsafe_count: Number(s.unsafeCount ?? s.unsafe_count ?? 0),
    }))
  }

  async getSessions(userId: string): Promise<Session[]> {
    const raw = await this.request<Record<string, unknown>[]>(`/api/stats/sessions/${userId}`)
    const sessions = this.parseSessions(raw)
    if (sessions.length === 0) {
      try {
        const aggRaw = await this.request<Record<string, unknown>[]>(`/api/stats/sessions-all`)
        return this.parseSessions(aggRaw)
      } catch {
        // fallback
      }
    }
    return sessions
  }

  // ── Chat (authenticated) ──────────────────────────────────────────

  private mapConversation(c: Record<string, unknown>): Conversation {
    return {
      id: Number(c.id),
      user_id: Number(c.userId ?? c.user_id ?? 0),
      title: String(c.title ?? ""),
      created_at: String(c.createdAt ?? c.created_at ?? ""),
      updated_at: String(c.updatedAt ?? c.updated_at ?? c.createdAt ?? c.created_at ?? ""),
      messages: Array.isArray(c.messages)
        ? (c.messages as Record<string, unknown>[]).map((m) => this.mapMessage(m))
        : undefined,
    }
  }

  private mapMessage(m: Record<string, unknown>): Message {
    return {
      id: Number(m.id),
      conversation_id: Number(m.conversationId ?? m.conversation_id ?? 0),
      role: (m.role as "user" | "assistant") ?? "user",
      content: String(m.content ?? ""),
      created_at: String(m.createdAt ?? m.created_at ?? ""),
    }
  }

  async getConversations(): Promise<Conversation[]> {
    const raw = await this.request<Record<string, unknown>>("/api/chat/conversations", {
      authenticated: true,
    })
    // Backend returns { success, conversations: [...] }
    const list = (Array.isArray(raw) ? raw : (raw.conversations ?? [])) as Record<string, unknown>[]
    return list.map((c) => this.mapConversation(c))
  }

  async createConversation(title?: string): Promise<Conversation> {
    const raw = await this.request<Record<string, unknown>>("/api/chat/conversations", {
      method: "POST",
      body: title ? { title } : {},
      authenticated: true,
    })
    // Backend returns { success, conversation: {...} }
    const conv = (raw.conversation ?? raw) as Record<string, unknown>
    return this.mapConversation(conv)
  }

  async getConversation(id: number): Promise<Conversation> {
    const raw = await this.request<Record<string, unknown>>(`/api/chat/conversations/${id}`, {
      authenticated: true,
    })
    // Backend returns { success, conversation: {...}, messages: [...] }
    const conv = (raw.conversation ?? raw) as Record<string, unknown>
    const mapped = this.mapConversation(conv)
    if (Array.isArray(raw.messages)) {
      mapped.messages = (raw.messages as Record<string, unknown>[]).map((m) => this.mapMessage(m))
    }
    return mapped
  }

  async sendMessage(
    conversationId: number,
    message: string
  ): Promise<{ userMessage: Message; assistantMessage: Message }> {
    const raw = await this.request<Record<string, unknown>>(`/api/chat/conversations/${conversationId}/messages`, {
      method: "POST",
      body: { message },
      authenticated: true,
    })
    return {
      userMessage: this.mapMessage((raw.userMessage ?? {}) as Record<string, unknown>),
      assistantMessage: this.mapMessage((raw.assistantMessage ?? {}) as Record<string, unknown>),
    }
  }

  async deleteConversation(id: number): Promise<void> {
    await this.request(`/api/chat/conversations/${id}`, {
      method: "DELETE",
      authenticated: true,
    })
  }

  // ── Backend auth ───────────────────────────────────────────────────

  /**
   * Exchange a Google ID token for a backend JWT — no popup needed.
   * Falls back to popup if the endpoint isn't available.
   */
  async loginWithCredential(googleIdToken: string): Promise<string> {
    try {
      const result = await this.request<{ token: string }>(
        "/auth/google/verify",
        { method: "POST", body: { credential: googleIdToken } }
      )
      if (result.token) {
        localStorage.setItem("siphan_backend_token", result.token)
        return result.token
      }
      throw new Error("No token in response")
    } catch {
      // Fallback to popup if endpoint not available
      return this.loginWithPopup()
    }
  }

  /**
   * Opens a popup to the backend's Google OAuth flow.
   * Since the backend and frontend share the same domain, the popup
   * returns to a same-origin callback page whose body we can read.
   */
  loginWithPopup(): Promise<string> {
    return new Promise((resolve, reject) => {
      const width = 500
      const height = 620
      const left = window.screenX + (window.outerWidth - width) / 2
      const top = window.screenY + (window.outerHeight - height) / 2

      const popup = window.open(
        `${this.baseUrl}/auth/google`,
        "siphan-backend-auth",
        `width=${width},height=${height},left=${left},top=${top},toolbar=no,menubar=no`
      )

      if (!popup) {
        reject(new Error("Popup diblokir oleh browser"))
        return
      }

      const timeout = setTimeout(() => {
        clearInterval(interval)
        try { popup.close() } catch { /* noop */ }
        reject(new Error("Login timeout"))
      }, 120_000) // 2 min timeout

      const interval = setInterval(() => {
        try {
          if (popup.closed) {
            clearInterval(interval)
            clearTimeout(timeout)
            // Check if token was stored during the popup lifecycle
            const existingToken = localStorage.getItem("siphan_backend_token")
            if (existingToken) {
              resolve(existingToken)
            } else {
              reject(new Error("Login dibatalkan"))
            }
            return
          }

          // Same-origin check: try reading popup location
          const href = popup.location.href
          if (href && href.includes("/auth/google/callback")) {
            // Popup is back from Google, on our same-origin callback
            const bodyText = popup.document.body.innerText
            if (bodyText) {
              try {
                const data = JSON.parse(bodyText)
                if (data.token) {
                  localStorage.setItem("siphan_backend_token", data.token)
                  popup.close()
                  clearInterval(interval)
                  clearTimeout(timeout)
                  resolve(data.token)
                }
              } catch {
                // Body not yet JSON-parseable, retry
              }
            }
          }
        } catch {
          // Cross-origin error while on Google's domain — ignore and retry
        }
      }, 500)
    })
  }

  hasBackendToken(): boolean {
    if (typeof window === "undefined") return false
    return !!localStorage.getItem("siphan_backend_token")
  }

  clearBackendToken(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("siphan_backend_token")
    }
  }
}

export const backendApi = new BackendApiClient(BASE_URL)
