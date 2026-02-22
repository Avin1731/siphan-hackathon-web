"use client"

import { useEffect, useState } from "react"
import { RefreshCw } from "lucide-react"
import { OnboardingModal } from "@/components/OnboardingModal"
import type { SiphanUser } from "@/components/OnboardingModal"
import { TrackingStatsCards } from "@/components/dashboard/TrackingStatsCards"
import { CategoryBreakdown } from "@/components/dashboard/CategoryBreakdown"
import { DailyTrendChart } from "@/components/dashboard/DailyTrendChart"
import { useTrackingUser } from "@/hooks/useTrackingUser"
import { useTrackingStats } from "@/hooks/useTrackingStats"

export default function DashboardPage() {
  const [userData, setUserData] = useState<SiphanUser | null>(null)
  const [showOnboarding, setShowOnboarding] = useState(false)

  const { userId, loading: userLoading, error: userError } = useTrackingUser()
  const { overview, dailyStats, loading: statsLoading, error: statsError, refetch } =
    useTrackingStats(userId)

  const loading = userLoading || statsLoading
  const error = userError || statsError

  useEffect(() => {
    const stored = localStorage.getItem("siphan_user")
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as SiphanUser
        setUserData(parsed)
        if (!parsed.isOnboardingDone) {
          setShowOnboarding(true)
        }
      } catch {
        setUserData(null)
      }
    }
  }, [])

  return (
    <>
      {showOnboarding && userData && (
        <OnboardingModal
          user={userData}
          onClose={() => {
            setShowOnboarding(false)
            const updated = localStorage.getItem("siphan_user")
            if (updated) {
              try {
                setUserData(JSON.parse(updated) as SiphanUser)
              } catch {
                /* noop */
              }
            }
          }}
        />
      )}
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-8 py-10">
        {/* Greeting */}
        {userData && (
          <div className="flex items-center gap-3">
            {userData.picture && (
              <img
                src={userData.picture}
                alt={userData.name}
                className="w-10 h-10 rounded-full ring-2 ring-indigo-500"
                referrerPolicy="no-referrer"
              />
            )}
            <div>
              <p className="text-lg font-bold text-slate-50">
                Selamat datang kembali,{" "}
                {userData.nickname || userData.name.split(" ")[0]}!
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-slate-50">Dashboard</h1>
          <p className="text-slate-400">
            Ringkasan perlindungan dan pemantauan real-time
          </p>
        </div>

        {/* Error state */}
        {error && !loading && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 flex items-center justify-between">
            <p className="text-red-400 text-sm">{error}</p>
            <button
              onClick={refetch}
              className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Coba Lagi
            </button>
          </div>
        )}

        {/* Stats Cards */}
        <TrackingStatsCards overview={overview} loading={loading} />

        {/* Category + Trend side by side */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CategoryBreakdown overview={overview} />
          <DailyTrendChart dailyStats={dailyStats} />
        </div>
      </div>
    </>
  )
}