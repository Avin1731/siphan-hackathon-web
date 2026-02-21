"use client"

import { useEffect, useState } from "react"
import type { User } from "@/types/api"
import { authService } from "@/services/authService"

type UseAuthState = {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
}

export function useAuth() {
  const [state, setState] = useState<UseAuthState>({
    user: null,
    isAuthenticated: false,
    loading: true,
  })

  useEffect(() => {
    const isAuth = authService.isAuthenticated()
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({
      user: null, // In a real app, fetch user data from API
      isAuthenticated: isAuth,
      loading: false,
    })
  }, [])

  const loginWithGoogle = async (token: string) => {
    const response = await authService.loginWithGoogle(token)

    if (response?.user) {
      setState({
        user: response.user,
        isAuthenticated: true,
        loading: false,
      })
      return true
    }

    return false
  }

  const logout = () => {
    authService.logout()
    setState({
      user: null,
      isAuthenticated: false,
      loading: false,
    })
  }

  return { ...state, loginWithGoogle, logout }
}
