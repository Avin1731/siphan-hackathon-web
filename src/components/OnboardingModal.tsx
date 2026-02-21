"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export type SiphanUser = {
  name: string
  email: string
  picture: string
  nickname?: string
  gender?: string
  isOnboardingDone?: boolean
}

type Props = {
  user: SiphanUser
  onClose: () => void
}

const GENDER_OPTIONS = [
  { value: "male", label: "Laki-laki" },
  { value: "female", label: "Perempuan" },
  { value: "prefer_not", label: "Memilih tidak menjawab" },
]

export function OnboardingModal({ user, onClose }: Props) {
  const [nickname, setNickname] = useState(user.nickname ?? user.name.split(" ")[0])
  const [gender, setGender] = useState(user.gender ?? "")

  const persist = (nick: string, gen: string) => {
    const updated: SiphanUser = {
      ...user,
      nickname: nick.trim() || user.name.split(" ")[0],
      gender: gen || "prefer_not",
      isOnboardingDone: true,
    }
    localStorage.setItem("siphan_user", JSON.stringify(updated))

    // Persist the flag across logout sessions by storing the user's email
    try {
      const raw = localStorage.getItem("siphan_onboarded_emails")
      const emails: string[] = raw ? (JSON.parse(raw) as string[]) : []
      if (!emails.includes(user.email)) {
        emails.push(user.email)
        localStorage.setItem("siphan_onboarded_emails", JSON.stringify(emails))
      }
    } catch { /* noop */ }

    window.dispatchEvent(new Event("auth-change"))
    onClose()
  }

  const handleSave = () => persist(nickname, gender)
  const handleSkip = () => persist(user.name.split(" ")[0], "prefer_not")

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleSkip}
        />

        {/* Card */}
        <motion.div
          className="relative z-10 w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl shadow-indigo-500/10"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 24 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
        >
          {/* Close */}
          <button
            onClick={handleSkip}
            aria-label="Tutup"
            className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-50 transition-colors"
          >
            <X className="size-4" />
          </button>

          {/* Header */}
          <div className="mb-6 text-center">
            {user.picture && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.picture}
                alt={user.name}
                className="mx-auto mb-4 h-16 w-16 rounded-full ring-2 ring-indigo-500"
                referrerPolicy="no-referrer"
              />
            )}
            <h2 className="text-xl font-bold text-slate-50">Selamat Datang! 👋</h2>
            <p className="mt-1 text-sm text-slate-400">
              Hei, {user.name.split(" ")[0]}! Lengkapi profilmu agar pengalaman terasa lebih personal.
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            {/* Nickname */}
            <div className="flex flex-col gap-2">
              <label htmlFor="ob-nickname" className="text-sm font-medium text-slate-300">
                Nama Panggilan
              </label>
              <input
                id="ob-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Masukkan nama panggilan..."
                maxLength={30}
                className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-slate-50 placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
            </div>

            {/* Gender */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-300">Gender</span>
              <div className="flex flex-col gap-2">
                {GENDER_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
                      gender === opt.value
                        ? "border-indigo-500 bg-indigo-500/10 text-slate-50"
                        : "border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="ob-gender"
                      value={opt.value}
                      checked={gender === opt.value}
                      onChange={() => setGender(opt.value)}
                      className="accent-indigo-500"
                    />
                    <span className="text-sm">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-2">
              <Button
                onClick={handleSave}
                className="w-full bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
              >
                Simpan Profil
              </Button>
              <Button
                variant="ghost"
                onClick={handleSkip}
                className="w-full text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              >
                Skip / Lewati
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
