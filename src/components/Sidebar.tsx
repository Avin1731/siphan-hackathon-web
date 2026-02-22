"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { BarChart2, LayoutDashboard, LogOut, MessageCircle, User } from "lucide-react"

type SiphanUser = {
  name: string
  email: string
  picture: string
  nickname?: string
}

const NAV_ITEMS = [
  { label: "Dashboard",    href: "/dashboard",             icon: LayoutDashboard },
  { label: "Analytics",    href: "/dashboard/analytics",   icon: BarChart2       },
  { label: "SiphanAI",     href: "/dashboard/siphanai",    icon: MessageCircle   },
  { label: "Profil",       href: "/profile",               icon: User            },
]

export function Sidebar() {
  const pathname = usePathname()
  const [displayName, setDisplayName] = useState<string | null>(null)
  const [picture, setPicture] = useState<string | null>(null)

  useEffect(() => {
    try {
      const stored = localStorage.getItem("siphan_user")
      if (stored) {
        const user = JSON.parse(stored) as SiphanUser
        setTimeout(() => {
          setDisplayName(user.nickname ?? user.name.split(" ")[0])
          setPicture(user.picture ?? null)
        }, 0)
      }
    } catch { /* noop */ }
  }, [])

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
    } catch { /* noop */ }
    localStorage.removeItem("siphan_token")
    localStorage.removeItem("siphan_user")
    localStorage.removeItem("siphan_backend_token")
    localStorage.removeItem("siphan_tracking_user_id")
    window.location.href = "/"
  }

  return (
    <aside className="fixed left-0 top-0 w-64 h-screen bg-slate-950 border-r border-slate-800 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 shrink-0">
        <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 select-none">
          SIPHAN
        </span>
      </div>

      {/* User greeting */}
      {displayName && (
        <div className="flex items-center px-6 pb-6 -mt-2">
          {picture ? (
            <Image
              src={picture}
              alt={displayName}
              width={32}
              height={32}
              referrerPolicy="no-referrer"
              unoptimized
              className="w-8 h-8 rounded-full object-cover mr-3 border border-slate-700 shrink-0"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center mr-3 border border-slate-700 shrink-0 text-white text-xs font-bold">
              {displayName.charAt(0).toUpperCase()}
            </div>
          )}
          <p className="text-sm font-medium text-slate-300 truncate">
            Halo, {displayName} 👋
          </p>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(href)
          return (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive
                  ? "bg-blue-500/10 text-blue-400 font-semibold"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-800 shrink-0">
        <button
          onClick={handleLogout}
          className="flex items-center w-full text-left px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3 shrink-0" />
          Logout
        </button>
      </div>
    </aside>
  )
}
