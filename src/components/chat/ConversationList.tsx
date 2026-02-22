"use client"

import { Plus, Trash2, MessageCircle } from "lucide-react"
import type { Conversation } from "@/types/backend"

interface Props {
  conversations: Conversation[]
  activeId: number | null
  onSelect: (id: number) => void
  onCreate: () => void
  onDelete: (id: number) => void
}

function timeAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime()
  const minutes = Math.floor(ms / 60_000)
  if (minutes < 1) return "Baru saja"
  if (minutes < 60) return `${minutes} menit lalu`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} jam lalu`
  const days = Math.floor(hours / 24)
  return `${days} hari lalu`
}

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  onCreate,
  onDelete,
}: Props) {
  return (
    <div className="flex h-full flex-col border-r border-slate-800 bg-slate-950">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-800">
        <h2 className="text-sm font-semibold text-slate-300">Percakapan</h2>
        <button
          onClick={onCreate}
          className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Baru
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
            <MessageCircle className="h-8 w-8 text-slate-600" />
            <p className="text-sm text-slate-500">
              Belum ada percakapan.
            </p>
            <button
              onClick={onCreate}
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Mulai Percakapan Baru
            </button>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={`group flex w-full items-start justify-between rounded-xl px-3 py-3 text-left transition-colors ${
                  activeId === conv.id
                    ? "bg-indigo-500/10 text-indigo-400"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {conv.title || "Percakapan baru"}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {timeAgo(conv.updated_at)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(conv.id)
                  }}
                  className="ml-2 shrink-0 rounded p-1 text-slate-600 opacity-0 hover:text-red-400 group-hover:opacity-100 transition-all"
                  aria-label="Hapus percakapan"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
