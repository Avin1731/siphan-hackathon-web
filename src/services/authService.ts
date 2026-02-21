import type { AuthResponse } from "@/types/api"
import { API_ENDPOINTS } from "@/lib/api"
import { apiClient } from "@/services/apiClient"

export const authService = {
  async loginWithGoogle(token: string): Promise<AuthResponse | null> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH_GOOGLE,
      { token }
    )

    if (response.error) {
      console.error("Google login failed:", response.error)
      return null
    }

    if (response.data?.accessToken) {
      localStorage.setItem("siphan_token", response.data.accessToken)
    }

    return response.data || null
  },

  logout(): void {
    localStorage.removeItem("siphan_token")
    localStorage.removeItem("siphan_user")
  },

  getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("siphan_token")
    }
    return null
  },

  isAuthenticated(): boolean {
    return this.getToken() !== null
  },
}
