"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { Camera, Pencil, Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { SiphanUser } from "@/components/OnboardingModal"
import { Sidebar } from "@/components/Sidebar"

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

  const [isMounted, setIsMounted] = useState(false)
  const [user, setUser] = useState<SiphanUser | null>(null)

  const [isEditing, setIsEditing] = useState(false)

  // Edit form state — populated from localStorage inside useEffect
  const [draftNickname, setDraftNickname] = useState("")
  const [draftGender, setDraftGender] = useState("prefer_not")

  // Init from localStorage — client-side only, prevents hydration mismatch
  useEffect(() => {
    setIsMounted(true)
    try {
      const stored = localStorage.getItem("siphan_user")
      if (stored) {
        const parsed = JSON.parse(stored) as SiphanUser
        setUser(parsed)
        setDraftNickname(parsed.nickname ?? parsed.name.split(" ")[0])
        setDraftGender(parsed.gender ?? "prefer_not")
      }
    } catch { /* noop */ }
  }, [])

  // Redirect to login if not authenticated (only after mount to avoid hydration issues)
  useEffect(() => {
    if (isMounted && !user) router.push("/login")
  }, [isMounted, user, router])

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

  if (!isMounted) return <div className="h-screen w-full bg-slate-950" />
  if (!user) return null

  const displayName = user.nickname || user.name.split(" ")[0]
  const displayGender = GENDER_LABELS[user.gender ?? ""] ?? "—"

  /* ---------- readonly display card ---------- */
  const DisplayCard = (
    <Card className="border-slate-800 bg-slate-900 w-full h-full">
      <CardContent className="flex flex-col gap-3 pt-5">
        {/* Avatar row: photo left, "Ubah Foto" button right */}
        <div className="flex flex-row items-center gap-4 mb-8">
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
    <>
      <Sidebar />
      <main className="ml-64 min-h-screen bg-slate-950 p-8 flex items-start justify-center pt-20">
      <div className="w-full max-w-5xl flex items-center justify-center">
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
      </main>
    </>
  )
}
