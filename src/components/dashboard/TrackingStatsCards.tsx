"use client"

import { FileSearch, ImageIcon, ShieldAlert, ShieldCheck } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { StatsOverview } from "@/types/backend"

interface Props {
  overview: StatsOverview | null
  loading: boolean
}

export function TrackingStatsCards({ overview, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-24 bg-slate-800" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16 bg-slate-800" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const totalUnsafe =
    (overview?.pornCount ?? 0) +
    (overview?.hentaiCount ?? 0) +
    (overview?.sexyCount ?? 0)

  const protectionPct =
    overview && overview.imagesAnalyzed > 0
      ? Math.round((totalUnsafe / overview.imagesAnalyzed) * 100)
      : 0

  const safeRate = overview && overview.imagesAnalyzed > 0 ? 100 - protectionPct : 100

  const cards = [
    {
      id: "pages-scanned",
      label: "Halaman Dipindai",
      value: overview?.totalPages ?? 0,
      icon: FileSearch,
      colorClass: "text-blue-500",
    },
    {
      id: "images-analyzed",
      label: "Gambar Dianalisis",
      value: overview?.imagesAnalyzed ?? 0,
      icon: ImageIcon,
      colorClass: "text-cyan-500",
    },
    {
      id: "unsafe-blocked",
      label: "Konten Diblokir",
      value: totalUnsafe,
      icon: ShieldAlert,
      colorClass: "text-red-500",
    },
    {
      id: "safe-rate",
      label: "Tingkat Keamanan",
      value: safeRate,
      unit: "%",
      icon: ShieldCheck,
      colorClass: "text-emerald-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ id, label, value, unit, icon: Icon, colorClass }) => (
        <Card
          key={id}
          className="border-slate-800 bg-slate-900 hover:border-slate-700 transition-colors"
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              {label}
            </CardTitle>
            <Icon className={`h-5 w-5 ${colorClass}`} />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-50">
              {value.toLocaleString("id-ID")}
              {unit && (
                <span className="text-lg font-medium text-slate-400 ml-0.5">
                  {unit}
                </span>
              )}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
