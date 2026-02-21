import { API_BASE_URL, REQUEST_TIMEOUT, RETRY_CONFIG } from "@/lib/api"

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  headers?: Record<string, string>
  body?: unknown
  timeout?: number
}

type ApiResponse<T> = {
  data?: T
  error?: string
  status: number
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private getAuthToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("authToken")
    }
    return null
  }

  private setAuthToken(token: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("authToken", token)
    }
  }

  private clearAuthToken(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("authToken")
    }
  }

  async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const { method = "GET", headers = {}, body, timeout = REQUEST_TIMEOUT } =
      options

    const url = `${this.baseUrl}${endpoint}`
    const authToken = this.getAuthToken()

    const defaultHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      ...headers,
    }

    if (authToken) {
      defaultHeaders.Authorization = `Bearer ${authToken}`
    }

    let lastError: Error | null = null
    let lastStatus = 0

    // Retry logic
    for (let attempt = 0; attempt <= RETRY_CONFIG.maxRetries; attempt++) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), timeout)

        const response = await fetch(url, {
          method,
          headers: defaultHeaders,
          body: body ? JSON.stringify(body) : undefined,
          signal: controller.signal,
        })

        clearTimeout(timeoutId)
        lastStatus = response.status

        // Handle 401 - Clear token and redirect to login
        if (response.status === 401) {
          this.clearAuthToken()
          if (typeof window !== "undefined") {
            window.location.href = "/login"
          }
          return {
            error: "Unauthorized",
            status: 401,
          }
        }

        const contentType = response.headers.get("content-type")
        let data: T | undefined

        if (contentType?.includes("application/json")) {
          data = (await response.json()) as T
        } else {
          data = (await response.text()) as unknown as T
        }

        if (!response.ok) {
          let errorMessage = `HTTP ${response.status}`
          
          if (
            typeof data === "object" &&
            data !== null &&
            "error" in data &&
            typeof (data as Record<string, unknown>).error === "string"
          ) {
            errorMessage = (data as Record<string, unknown>).error as string
          }

          return {
            error: errorMessage,
            status: response.status,
          }
        }

        return {
          data,
          status: response.status,
        }
      } catch (error) {
        lastError =
          error instanceof Error ? error : new Error(String(error))

        // Check if should retry
        const shouldRetry =
          attempt < RETRY_CONFIG.maxRetries &&
          (lastError.name === "AbortError" ||
            (lastStatus > 0 &&
              RETRY_CONFIG.retryableStatusCodes.includes(
                lastStatus as 408 | 429 | 500 | 502 | 503 | 504
              )))

        if (!shouldRetry) {
          return {
            error: lastError.message || "Network error",
            status: lastStatus || 0,
          }
        }

        // Wait before retry
        await new Promise((resolve) =>
          setTimeout(
            resolve,
            RETRY_CONFIG.retryDelay * Math.pow(2, attempt)
          )
        )
      }
    }

    return {
      error: lastError?.message || "Failed after retries",
      status: lastStatus,
    }
  }

  async get<T>(endpoint: string, options?: Omit<RequestOptions, "method">) {
    return this.request<T>(endpoint, { ...options, method: "GET" })
  }

  async post<T>(
    endpoint: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">
  ) {
    return this.request<T>(endpoint, { ...options, method: "POST", body })
  }

  async put<T>(
    endpoint: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">
  ) {
    return this.request<T>(endpoint, { ...options, method: "PUT", body })
  }

  async delete<T>(
    endpoint: string,
    options?: Omit<RequestOptions, "method">
  ) {
    return this.request<T>(endpoint, { ...options, method: "DELETE" })
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
