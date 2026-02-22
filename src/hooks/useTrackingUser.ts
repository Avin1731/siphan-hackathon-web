"use client"

import { useState, useEffect, useCallback } from "react"
import { backendApi } from "@/services/backendApi"

const TRACKING_USER_KEY = "siphan_tracking_user_id"

/** UUID v4 pattern used by the backend for tracking_users.id */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function getGoogleSub(): string | null {
  if (typeof window === "undefined") return null

  // Try extracting sub from siphan_token (Google JWT)
  const token = localStorage.getItem("siphan_token")
  if (!token) return null

  try {
    const payload = token.split(".")[1]
    if (!payload) return null
    const decoded = JSON.parse(atob(payload))
    return decoded.sub ?? null
  } catch {
    return null
  }
}

export function useTrackingUser() {
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const register = useCallback(async () => {
    // Check localStorage first — only accept valid UUIDs
    const stored = localStorage.getItem(TRACKING_USER_KEY)
    if (stored && UUID_RE.test(stored)) {
      setUserId(stored)
      setLoading(false)
      return
    }

    // Clear stale non-UUID value if present
    if (stored) {
      localStorage.removeItem(TRACKING_USER_KEY)
    }

    // Need to register — get Google sub as device ID
    const sub = getGoogleSub()
    if (!sub) {
      setError("Tidak dapat mengidentifikasi pengguna")
      setLoading(false)
      return
    }

    try {
      const user = await backendApi.registerUser(`web-${sub}`, navigator.userAgent)
      const id = String(user.id)
      localStorage.setItem(TRACKING_USER_KEY, id)
      setUserId(id)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mendaftarkan pengguna")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    register()
  }, [register])

  return { userId, loading, error }
}
