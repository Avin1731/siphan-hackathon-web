"use client"

import { useEffect, useRef } from "react"
import { Bot, User } from "lucide-react"
import type { Message } from "@/types/backend"

interface Props {
  messages: Message[]
  loading: boolean
  sending: boolean
  error?: string | null
  onSuggestionClick?: (text: string) => void
}

export function ChatMessages({ messages, loading, sending, error, onSuggestionClick }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, sending])

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:0ms]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:150ms]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:300ms]" />
        </div>
      </div>
    )
  }

  if (messages.length === 0 && !sending) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center space-y-4 max-w-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10">
            <Bot className="h-8 w-8 text-indigo-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-200">
            Halo! Saya SiphanAI 👋
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Saya adalah konselor digital wellness yang siap membantu Anda.
            Anda bisa bertanya tentang kesehatan mental, kebiasaan digital,
            atau strategi untuk browsing yang lebih aman.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {[
              "Bagaimana cara mengatasi kecanduan internet?",
              "Tips browsing yang lebih sehat",
              "Apa itu digital wellness?",
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => onSuggestionClick?.(suggestion)}
                className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-indigo-600 hover:text-indigo-300 cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex gap-3 ${
            msg.role === "user" ? "justify-end" : "justify-start"
          }`}
        >
          {msg.role === "assistant" && (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20">
              <Bot className="h-4 w-4 text-indigo-400" />
            </div>
          )}
          <div
            className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              msg.role === "user"
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 text-slate-200"
            }`}
          >
            <p className="whitespace-pre-wrap">{msg.content}</p>
            <p
              className={`mt-1.5 text-[10px] ${
                msg.role === "user" ? "text-indigo-200" : "text-slate-500"
              }`}
            >
              {new Date(msg.created_at).toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          {msg.role === "user" && (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-700">
              <User className="h-4 w-4 text-slate-300" />
            </div>
          )}
        </div>
      ))}

      {/* Error message */}
      {error && (
        <div className="flex gap-3 justify-start">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20">
            <Bot className="h-4 w-4 text-red-400" />
          </div>
          <div className="max-w-[75%] rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Typing indicator */}
      {sending && (
        <div className="flex gap-3 justify-start">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20">
            <Bot className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="rounded-2xl bg-slate-800 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500 [animation-delay:0ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500 [animation-delay:150ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500 [animation-delay:300ms]" />
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  )
}
