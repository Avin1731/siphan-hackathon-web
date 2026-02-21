"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { LogOut, Menu, User, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GUEST_NAV_LINKS, SCROLL_SPY_SECTION_IDS } from "@/constants/navigation"

type SiphanUser = {
  name: string
  email: string
  picture: string
  nickname?: string
  gender?: string
}

const PAGE_LABELS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/profile": "Profil Saya",
  "/install": "Instalasi",
  "/contributors": "Kontributor",
  "/about": "Tentang",
  "/privacy": "Privasi",
  "/terms": "Syarat & Ketentuan",
  "/faq": "FAQ",
}

export function Header() {
  const pathname = usePathname()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userData, setUserData] = useState<SiphanUser | null>(null)
  const [showMenu, setShowMenu] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkAuthStatus = () => {
      const token = localStorage.getItem("siphan_token")
      const stored = localStorage.getItem("siphan_user")
      if (token && stored) {
        try {
          setUserData(JSON.parse(stored) as SiphanUser)
          setIsLoggedIn(true)
        } catch {
          setUserData(null)
          setIsLoggedIn(false)
        }
      } else {
        setUserData(null)
        setIsLoggedIn(false)
      }
    }

    checkAuthStatus()
    window.addEventListener("auth-change", checkAuthStatus)
    return () => window.removeEventListener("auth-change", checkAuthStatus)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Scroll spy: highlight nav link for visible section on landing page
  useEffect(() => {
    if (pathname !== "/") return
    const sectionIds = SCROLL_SPY_SECTION_IDS
    const observers: IntersectionObserver[] = []
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.4 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((obs) => obs.disconnect())
  }, [pathname])

  const handleLogout = async () => {
    setShowMenu(false)
    try {
      await fetch("/api/auth/logout", { method: "POST" })
    } catch { /* noop */ }
    localStorage.removeItem("siphan_user")
    localStorage.removeItem("siphan_token")
    window.dispatchEvent(new Event("auth-change"))
    window.location.href = "/"
  }

  const isLoginPage = pathname === "/login"
  const currentPageLabel = PAGE_LABELS[pathname] ?? null

  // Hide global navbar on the profile page (it has its own inline header)
  if (pathname === "/profile") return null

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 transition-all duration-300">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        {/* Logo/Brand */}
        <Link
          href={isLoggedIn ? "/dashboard" : "/"}
          className="text-xl font-bold text-slate-50 transition-opacity hover:opacity-80"
        >
          SIPHAN
        </Link>

        {/* Navigation — GUEST: promotional links | USER: current page label */}
        <nav className="hidden items-center gap-8 md:flex">
          {!isLoggedIn && !isLoginPage && (
            <>
              {GUEST_NAV_LINKS.map((link) => {
                const isActive =
                  link.type === "anchor"
                    ? pathname === "/" && activeSection === link.sectionId
                    : pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors duration-200 ${
                      isActive ? "text-blue-500 font-semibold" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </>
          )}

          {isLoggedIn && currentPageLabel && (
            <span className="text-sm font-semibold tracking-wide text-slate-300">
              {currentPageLabel}
            </span>
          )}
        </nav>

        {/* Auth Buttons — GUEST: Sign In | USER: avatar + name + logout */}
        <div className="hidden md:flex items-center gap-3">
          {!isLoggedIn && !isLoginPage && (
            <Button asChild variant="outline" className="border-slate-700 text-slate-50 hover:bg-slate-800/50 hover:text-slate-50">
              <Link href="/login">Sign In</Link>
            </Button>
          )}

          {isLoggedIn && (
            <div className="relative flex items-center gap-3" ref={menuRef}>
              {/* Avatar button — toggles dropdown */}
              <button
                onClick={() => setShowMenu((v) => !v)}
                className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-slate-800/60"
                aria-label="Menu akun"
              >
                {userData?.picture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={userData.picture}
                    alt={userData.name}
                    className="w-8 h-8 rounded-full ring-2 ring-indigo-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {userData?.name?.charAt(0).toUpperCase() ?? "U"}
                  </div>
                )}
                <span className="hidden text-sm font-medium text-slate-200 sm:inline">
                  {userData?.nickname ?? userData?.name?.split(" ")[0] ?? "User"}
                </span>
              </button>

              {/* Dropdown menu */}
              {showMenu && (
                <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-slate-700 bg-slate-900 py-1.5 shadow-xl shadow-slate-950/50">
                  <Link
                    href="/profile"
                    onClick={() => setShowMenu(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-slate-50 transition-colors"
                  >
                    <User className="size-4" />
                    Profil Saya
                  </Link>
                  <div className="my-1 border-t border-slate-800" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          className="md:hidden flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          aria-label="Buka menu"
        >
          {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 w-full z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 flex flex-col items-center py-2 md:hidden shadow-2xl"
          >
            {!isLoggedIn && !isLoginPage && (
              <div className="divide-y divide-slate-800/80 w-full px-6">
                {GUEST_NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-4 w-full text-center block text-base font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="py-4 flex justify-center">
                  <Button asChild variant="outline" className="border-slate-700 text-slate-50 hover:bg-slate-800/50 hover:text-slate-50">
                    <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                      <User className="w-4 h-4 mr-2" />
                      Sign In
                    </Link>
                  </Button>
                </div>
              </div>
            )}
            {isLoggedIn && (
              <div className="flex flex-col items-center gap-4">
                {currentPageLabel && (
                  <span className="text-sm font-semibold tracking-wide text-slate-300">{currentPageLabel}</span>
                )}
                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Profil Saya
                </Link>
                <button
                  onClick={() => { setIsMobileMenuOpen(false); void handleLogout() }}
                  className="text-lg font-medium text-red-400 hover:text-red-300 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
