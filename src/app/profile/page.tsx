"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Camera, LogOut, Pencil, Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { SiphanUser } from "@/components/OnboardingModal"

const GENDER_LABELS: Record<string, string> = {
  male: "Laki-laki",
  female: "Perempuan",
  prefer_not: "Memilih tidak menjawab",
}

const GENDER_OPTIONS = [
  { value: "male", label: "Laki-laki" },
  { value: "female", label: "Perempuan" },
  { value: "prefer_not", label: "Memilih tidak menjawab" },
]

export default function ProfilePage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const [user, setUser] = useState<SiphanUser | null>(() => {
    if (typeof window === "undefined") return null
    try {
      const stored = localStorage.getItem("siphan_user")
      return stored ? (JSON.parse(stored) as SiphanUser) : null
    } catch { return null }
  })

  const [isEditing, setIsEditing] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  // Edit form state
  const [draftNickname, setDraftNickname] = useState(() => {
    if (typeof window === "undefined") return ""
    try {
      const stored = localStorage.getItem("siphan_user")
      if (!stored) return ""
      const parsed = JSON.parse(stored) as SiphanUser
      return parsed.nickname ?? parsed.name.split(" ")[0]
    } catch { return "" }
  })
  const [draftGender, setDraftGender] = useState(() => {
    if (typeof window === "undefined") return "prefer_not"
    try {
      const stored = localStorage.getItem("siphan_user")
      if (!stored) return "prefer_not"
      const parsed = JSON.parse(stored) as SiphanUser
      return parsed.gender ?? "prefer_not"
    } catch { return "prefer_not" }
  })

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) router.push("/login")
  }, [user, router])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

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

  const startEdit = () => {
    if (!user) return
    setDraftNickname(user.nickname ?? user.name.split(" ")[0])
    setDraftGender(user.gender ?? "prefer_not")
    setIsEditing(true)
  }

  const cancelEdit = () => setIsEditing(false)

  const saveEdit = () => {
    if (!user) return
    const updated: SiphanUser = {
      ...user,
      nickname: draftNickname.trim() || user.name.split(" ")[0],
      gender: draftGender,
    }
    localStorage.setItem("siphan_user", JSON.stringify(updated))
    window.dispatchEvent(new Event("auth-change"))
    setUser(updated)
    setIsEditing(false)
  }

  const handlePictureClick = () => fileInputRef.current?.click()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !user) return

    const reader = new FileReader()
    reader.onload = () => {
      const base64 = reader.result as string
      const updated: SiphanUser = { ...user, picture: base64 }
      localStorage.setItem("siphan_user", JSON.stringify(updated))
      window.dispatchEvent(new Event("auth-change"))
      setUser(updated)
    }
    reader.readAsDataURL(file)
    // Reset so the same file can be re-selected
    e.target.value = ""
  }

  if (!user) return null

  const displayName = user.nickname || user.name.split(" ")[0]
  const displayGender = GENDER_LABELS[user.gender ?? ""] ?? "—"

  /* ---------- readonly display card ---------- */
  const DisplayCard = (
    <Card className="border-slate-800 bg-slate-900 w-full h-full">
      <CardContent className="flex flex-col gap-3 pt-5">
        {/* Avatar row: photo left, "Ubah Foto" button right */}
        <div className="flex flex-row items-center gap-4">
          <div className="relative group shrink-0">
            {user.picture ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.picture} alt={user.name}
                className="h-16 w-16 rounded-full ring-2 ring-indigo-500 object-cover"
                referrerPolicy="no-referrer" />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-white ring-2 ring-indigo-500">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <button onClick={handlePictureClick}
              className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Ubah foto profil">
              <Camera className="size-4 text-slate-50" />
            </button>
          </div>
          <button onClick={handlePictureClick}
            className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
            <Camera className="size-3" /> Ubah Foto
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </div>

        {/* Static fields */}
        <div className="space-y-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Email</label>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-slate-400">{user.email}</div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Nama Lengkap</label>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-slate-400">{user.name}</div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Nama Panggilan</label>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-slate-200">{displayName}</div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Gender</label>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-slate-200">{displayGender}</div>
          </div>
        </div>

        {/* Edit button — only shown in view-only mode */}
        {!isEditing && (
          <Button onClick={startEdit} variant="outline"
            className="gap-2 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-50">
            <Pencil className="size-4" /> Edit Profil
          </Button>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="h-screen w-full bg-slate-950 flex flex-col overflow-hidden">
      {/* Compact inline header */}
      <header className="flex items-center justify-between py-3 px-6 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md shrink-0 sm:px-10">
        <Link href="/dashboard" className="text-xl font-bold text-slate-50 hover:opacity-80 transition-opacity">
          SIPHAN
        </Link>
        <div className="relative flex items-center gap-2" ref={menuRef}>
          <button
            onClick={() => setShowMenu((v) => !v)}
            className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-slate-800 transition-colors"
            aria-label="Menu akun"
          >
            {user.picture ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.picture} alt={user.name}
                className="h-8 w-8 rounded-full ring-2 ring-indigo-500 object-cover"
                referrerPolicy="no-referrer" />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <span className="hidden text-sm font-medium text-slate-200 sm:inline">{displayName}</span>
          </button>
          {showMenu && (
            <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-slate-700 bg-slate-900 shadow-xl z-50 overflow-hidden">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 px-4 py-3 text-sm text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
              >
                <LogOut className="size-4" />
                Log Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Body — strictly fills remaining height, no scroll */}
      <div className="flex-1 w-full max-w-5xl mx-auto flex items-center justify-center p-4">
        {!isEditing ? (
          /* ---- VIEW MODE: single centered card ---- */
          <div className="w-full max-w-md">
            {DisplayCard}
          </div>
        ) : (
          /* ---- EDIT MODE: side-by-side ---- */
          <div className="flex flex-row items-stretch justify-center gap-6 w-full">
            {/* LEFT: readonly profile card */}
            <div className="w-full max-w-md">
              {DisplayCard}
            </div>

            {/* RIGHT: edit form, slides in from right */}
            <AnimatePresence>
              <motion.div
                key="edit-form"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-md"
              >
                <Card className="border-slate-800 bg-slate-900 h-full">
                  <CardContent className="flex flex-col gap-3 pt-5">
                    <h2 className="text-base font-semibold text-slate-50">Edit Profil</h2>
                    <div className="space-y-3">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Nama Panggilan</label>
                        <input type="text" value={draftNickname}
                          onChange={(e) => setDraftNickname(e.target.value)}
                          maxLength={30}
                          className="rounded-lg border border-indigo-500 bg-slate-800 px-3 py-2 text-sm text-slate-50 outline-none focus:ring-1 focus:ring-indigo-500 transition-colors" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium uppercase tracking-wider text-slate-500">Gender</label>
                        {/* Horizontal radio buttons */}
                        <div className="flex flex-row flex-wrap gap-4">
                          {GENDER_OPTIONS.map((opt) => (
                            <label key={opt.value}
                              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 transition-colors ${
                                draftGender === opt.value
                                  ? "border-indigo-500 bg-indigo-500/10 text-slate-50"
                                  : "border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600"
                              }`}>
                              <input type="radio" name="profile-gender" value={opt.value}
                                checked={draftGender === opt.value}
                                onChange={() => setDraftGender(opt.value)}
                                className="accent-indigo-500" />
                              <span className="text-sm">{opt.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 pt-1">
                      <Button onClick={saveEdit} className="flex-1 gap-2 bg-indigo-600 text-white hover:bg-indigo-500 transition-colors">
                        <Save className="size-4" /> Simpan
                      </Button>
                      <Button variant="outline" onClick={cancelEdit}
                        className="gap-2 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-50">
                        <X className="size-4" /> Batal
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
