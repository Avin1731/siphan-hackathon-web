"use client"

import { useState, useCallback } from "react"
import { MessageCircle, LogIn, AlertCircle, Sparkles, Loader2 } from "lucide-react"
import { ConversationList } from "@/components/chat/ConversationList"
import { ChatMessages } from "@/components/chat/ChatMessages"
import { ChatInput } from "@/components/chat/ChatInput"
import { useBackendAuth } from "@/hooks/useBackendAuth"
import { useChatConversations } from "@/hooks/useChatConversations"
import { useChatMessages } from "@/hooks/useChatMessages"

export default function SiphanAIPage() {
  const {
    authenticated,
    loading: authLoading,
    error: authError,
    login,
  } = useBackendAuth()

  const {
    conversations,
    loading: convoLoading,
    createConversation,
    deleteConversation,
    refetch: refetchConversations,
  } = useChatConversations()

  const [activeConversationId, setActiveConversationId] = useState<number | null>(null)

  const {
    messages,
    loading: messagesLoading,
    sending,
    error: chatError,
    sendMessage,
  } = useChatMessages(activeConversationId)

  const handleNewConversation = useCallback(async () => {
    try {
      const convo = await createConversation()
      setActiveConversationId(convo.id)
    } catch {
      // error handled in hook
    }
  }, [createConversation])

  const handleDeleteConversation = useCallback(
    async (id: number) => {
      try {
        await deleteConversation(id)
        if (activeConversationId === id) {
          setActiveConversationId(null)
        }
      } catch {
        // error handled in hook
      }
    },
    [deleteConversation, activeConversationId]
  )

  const handleSend = useCallback(
    async (text: string) => {
      if (!activeConversationId) {
        // Auto-create conversation if none selected
        try {
          const convo = await createConversation(text.slice(0, 40))
          setActiveConversationId(convo.id)
          // Pass conversationId directly to avoid stale closure
          await sendMessage(text, convo.id)
          // Refresh conversation list to show updated title
          refetchConversations()
        } catch {
          // error handled in hook
        }
        return
      }
      await sendMessage(text)
      // Refresh conversations to update titles after messages
      refetchConversations()
    },
    [activeConversationId, createConversation, sendMessage, refetchConversations]
  )

  const handleSuggestionClick = useCallback(
    (text: string) => {
      handleSend(text)
    },
    [handleSend]
  )

  // ── Auth gate ─────────────────────────────────────────────────────

  if (authLoading) {
    return (
      <div className="flex h-[calc(100vh-0px)] flex-col items-center justify-center gap-4 px-6">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
        <p className="text-sm text-slate-400">Menghubungkan ke SiphanAI…</p>
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="flex h-[calc(100vh-0px)] flex-col items-center justify-center gap-6 px-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-600/20">
          <Sparkles className="h-10 w-10 text-indigo-400" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">SiphanAI</h1>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Konselor digital wellness berbasis AI yang membantu Anda memahami
            pola aktivitas daring dan memberikan rekomendasi positif.
          </p>
        </div>
        {authError && (
          <div className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-2 text-sm text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {authError}
          </div>
        )}
        <button
          onClick={login}
          disabled={authLoading}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:opacity-50"
        >
          <LogIn className="h-4 w-4" />
          {authLoading ? "Menghubungkan..." : "Hubungkan Akun Google"}
        </button>
        <p className="text-xs text-slate-600">
          Autentikasi diperlukan untuk menggunakan fitur chat AI.
        </p>
      </div>
    )
  }

  // ── Main chat UI ──────────────────────────────────────────────────

  return (
    <div className="flex h-[calc(100vh-0px)] overflow-hidden">
      {/* Sidebar — conversation list */}
      <div className="w-72 shrink-0 border-r border-slate-800 bg-slate-950">
        <ConversationList
          conversations={conversations}
          activeId={activeConversationId}
          onSelect={setActiveConversationId}
          onCreate={handleNewConversation}
          onDelete={handleDeleteConversation}
        />
      </div>

      {/* Main chat area */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 bg-slate-950 px-6 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600/20">
            <MessageCircle className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">SiphanAI</h1>
            <p className="text-xs text-slate-500">
              Konselor digital wellness berbasis AI
            </p>
          </div>
        </div>

        {/* Messages */}
        <ChatMessages
          messages={messages}
          loading={messagesLoading}
          sending={sending}
          error={chatError}
          onSuggestionClick={handleSuggestionClick}
        />

        {/* Input */}
        <ChatInput onSend={handleSend} disabled={sending} />
      </div>
    </div>
  )
}
