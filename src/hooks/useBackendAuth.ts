"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { backendApi } from "@/services/backendApi"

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
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal")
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
    // Already have a backend token
    if (backendApi.hasBackendToken()) {
      setAuthenticated(true)
      setLoading(false)
      return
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
