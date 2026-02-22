"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { jwtDecode } from "jwt-decode"
import { GoogleLogin } from "@react-oauth/google"
import Link from "next/link"
import { motion } from "framer-motion"
import { useAuth } from "@/hooks/useAuth"

type GoogleJwtPayload = {
  name: string
  email: string
  picture: string
  given_name?: string
  family_name?: string
  sub: string
}

export default function LoginPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard")
    }
  }, [isAuthenticated, router])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-slate-950">
      {/* Glow orb background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Glassmorphism login card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col items-center"
      >
        {/* Logo */}
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 mb-6">
          SIPHAN
        </h2>

        {/* Welcome text */}
        <h1 className="text-xl font-bold text-white mb-2 text-center">Selamat Datang</h1>
        <p className="text-slate-400 text-sm text-center mb-8">
          Masuk menggunakan akun Google Anda untuk mengakses dashboard dan mengelola pengaturan ekstensi.
        </p>

        {/* Google Login — logic untouched */}
        <div className="flex justify-center">
          <GoogleLogin
            useOneTap={false}
            onSuccess={(credentialResponse) => {
              console.log("Google credential response:", credentialResponse)
              if (credentialResponse.credential) {
                // Store raw JWT token
                localStorage.setItem("siphan_token", credentialResponse.credential)

                // Set authToken cookie for middleware auth check
                document.cookie = `authToken=${credentialResponse.credential}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`

                // Decode JWT and store user profile
                try {
                  const decoded = jwtDecode<GoogleJwtPayload>(
                    credentialResponse.credential
                  )

                  // Check if this email has already completed onboarding
                  let alreadyOnboarded = false
                  try {
                    const raw = localStorage.getItem("siphan_onboarded_emails")
                    const emails: string[] = raw ? (JSON.parse(raw) as string[]) : []
                    alreadyOnboarded = emails.includes(decoded.email)
                  } catch { /* noop */ }

                  const userProfile = {
                    name: decoded.name,
                    email: decoded.email,
                    picture: decoded.picture,
                    ...(alreadyOnboarded ? { isOnboardingDone: true } : {}),
                  }
                  localStorage.setItem("siphan_user", JSON.stringify(userProfile))
                  console.log("User profile stored:", userProfile)
                } catch (decodeError) {
                  console.error("Failed to decode JWT:", decodeError)
                }

                setError(null)
                window.dispatchEvent(new Event("auth-change"))
                router.push("/dashboard")
              } else {
                setError("Login gagal. Credential tidak ditemukan.")
              }
            }}
            onError={() => {
              console.error("Google login cancelled or failed")
              setError("Login dibatalkan. Silakan coba lagi.")
            }}
          />
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-400 text-center">{error}</p>
        )}
      </motion.div>

      {/* Back to home */}
      <Link
        href="/"
        className="mt-8 text-sm text-slate-400 hover:text-blue-400 transition-colors z-10"
      >
        ← Kembali ke Beranda
      </Link>
    </main>
  )
}
