"use client"

import { RefreshCw } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { useTrackingUser } from "@/hooks/useTrackingUser"
import { useAnalyticsData } from "@/hooks/useAnalyticsData"
import { DailyAnalyticsChart } from "@/components/analytics/DailyAnalyticsChart"
import { CategoryBreakdownPie } from "@/components/analytics/CategoryBreakdownPie"
import { RecentDetections } from "@/components/analytics/RecentDetections"
import { SessionHistory } from "@/components/analytics/SessionHistory"
import { DomainRanking } from "@/components/analytics/DomainRanking"

function SectionSkeleton() {
  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <Skeleton className="h-6 w-48 bg-slate-800" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-[200px] w-full bg-slate-800 rounded-xl" />
      </CardContent>
    </Card>
  )
}

export default function AnalyticsPage() {
  const { userId, loading: userLoading } = useTrackingUser()
  const {
    overview,
    dailyStats,
    recentDetections,
    sessions,
    loading: dataLoading,
    error,
    refetch,
  } = useAnalyticsData(userId)

  const loading = userLoading || dataLoading

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-8 py-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-slate-50">Analitik</h1>
        <p className="text-slate-400">
          Analisis mendalam aktivitas perlindungan browsing Anda
        </p>
      </div>

      {/* Error */}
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

      {/* Daily Trend */}
      {loading ? <SectionSkeleton /> : <DailyAnalyticsChart dailyStats={dailyStats} />}

      {/* Category + Domains */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {loading ? (
          <>
            <SectionSkeleton />
            <SectionSkeleton />
          </>
        ) : (
          <>
            <CategoryBreakdownPie overview={overview} />
            <DomainRanking topDomains={overview?.topDomains ?? []} />
          </>
        )}
      </div>

      {/* Recent Detections */}
      {loading ? (
        <SectionSkeleton />
      ) : (
        <RecentDetections detections={recentDetections} />
      )}

      {/* Session History */}
      {loading ? <SectionSkeleton /> : <SessionHistory sessions={sessions} />}
    </div>
  )
}
