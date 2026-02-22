"use client"

import { useState, useEffect, useCallback } from "react"
import { backendApi } from "@/services/backendApi"
import type { Conversation } from "@/types/backend"
import { BackendApiError } from "@/types/backend"

export function useChatConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchConversations = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await backendApi.getConversations()
      setConversations(data)
    } catch (err) {
      if (err instanceof BackendApiError && err.code === "NO_TOKEN") {
        setError("AUTH_REQUIRED")
      } else {
        setError(err instanceof Error ? err.message : "Gagal memuat percakapan")
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const token = localStorage.getItem("siphan_backend_token")
    if (token) {
      fetchConversations()
    } else {
      setLoading(false)
      setError("AUTH_REQUIRED")
    }
  }, [fetchConversations])

  const createConversation = useCallback(async (title?: string) => {
    try {
      const conversation = await backendApi.createConversation(title)
      setConversations((prev) => [conversation, ...prev])
      return conversation
    } catch (err) {
      throw err
    }
  }, [])

  const deleteConversation = useCallback(async (id: number) => {
    try {
      await backendApi.deleteConversation(id)
      setConversations((prev) => prev.filter((c) => c.id !== id))
    } catch (err) {
      throw err
    }
  }, [])

  return {
    conversations,
    loading,
    error,
    refetch: fetchConversations,
    createConversation,
    deleteConversation,
  }
}
