"use client"

import { useState, useEffect, useCallback } from "react"
import { backendApi } from "@/services/backendApi"
import type { Message } from "@/types/backend"

export function useChatMessages(conversationId: number | null) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMessages = useCallback(async () => {
    if (!conversationId) {
      setMessages([])
      return
    }

    setLoading(true)
    setError(null)
    try {
      const conversation = await backendApi.getConversation(conversationId)
      setMessages(conversation.messages ?? [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat pesan")
    } finally {
      setLoading(false)
    }
  }, [conversationId])

  useEffect(() => {
    fetchMessages()
  }, [fetchMessages])

  const sendMessage = useCallback(
    async (text: string, targetConversationId?: number) => {
      const targetId = targetConversationId ?? conversationId
      if (!targetId || !text.trim()) return

      // Optimistically add user message
      const tempUserMessage: Message = {
        id: Date.now(),
        conversation_id: targetId,
        role: "user",
        content: text.trim(),
        created_at: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, tempUserMessage])
      setSending(true)
      setError(null)

      try {
        const { userMessage, assistantMessage } = await backendApi.sendMessage(
          targetId,
          text.trim()
        )
        // Replace optimistic message with actual + add assistant response
        setMessages((prev) => {
          const withoutTemp = prev.filter((m) => m.id !== tempUserMessage.id)
          return [...withoutTemp, userMessage, assistantMessage]
        })
      } catch (err) {
        // Remove optimistic message on error
        setMessages((prev) => prev.filter((m) => m.id !== tempUserMessage.id))
        setError(err instanceof Error ? err.message : "Gagal mengirim pesan")
      } finally {
        setSending(false)
      }
    },
    [conversationId]
  )

  return { messages, loading, sending, error, sendMessage, refetch: fetchMessages }
}
