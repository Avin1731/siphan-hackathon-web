"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { backendApi } from "@/services/backendApi"

/** Check if a JWT is expired (with 60s buffer) */
function isTokenExpired(token: string): boolean {
  try {
    const payload = token.split(".")[1]
    if (!payload) return true
    const decoded = JSON.parse(atob(payload))
    if (!decoded.exp) return false
    return decoded.exp * 1000 < Date.now() - 60_000
  } catch {
    return true
  }
}

export function useBackendAuth() {
  const [authenticated, setAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const autoLoginAttempted = useRef(false)

  /** Silent login: exchange existing Google ID token for a backend JWT */
  const loginSilent = useCallback(async () => {
    const googleToken = typeof window !== "undefined"
      ? localStorage.getItem("siphan_token")
      : null

    if (!googleToken) return false

    setLoading(true)
    setError(null)
    try {
      await backendApi.loginWithCredential(googleToken)
      setAuthenticated(true)
      return true
    } catch {
      // Silent login failed (likely expired Google token) — user needs to click login
      setError(null) // Don't show error for silent failure
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  /** Fallback: popup-based login */
  const login = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await backendApi.loginWithPopup()
      setAuthenticated(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // Check existing backend token
    const existingToken = typeof window !== "undefined"
      ? localStorage.getItem("siphan_backend_token")
      : null

    if (existingToken && !isTokenExpired(existingToken)) {
      setAuthenticated(true)
      setLoading(false)
      return
    }

    // Clear expired token
    if (existingToken) {
      backendApi.clearBackendToken()
    }

    // Auto-authenticate silently with Google token exchange
    const hasGoogleToken = typeof window !== "undefined" && !!localStorage.getItem("siphan_token")
    if (hasGoogleToken && !autoLoginAttempted.current) {
      autoLoginAttempted.current = true
      loginSilent()
    } else {
      setLoading(false)
    }
  }, [loginSilent])

  const logout = useCallback(() => {
    backendApi.clearBackendToken()
    setAuthenticated(false)
  }, [])

  return { authenticated, loading, error, login, logout }
}
