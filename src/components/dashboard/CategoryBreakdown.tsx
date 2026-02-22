"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { StatsOverview } from "@/types/backend"

interface Props {
  overview: StatsOverview | null
}

const CATEGORIES = [
  { key: "pornCount" as const, label: "Porn", color: "bg-red-500/20 text-red-400 border-red-500/30" },
  { key: "hentaiCount" as const, label: "Hentai", color: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  { key: "sexyCount" as const, label: "Sexy", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
]

export function CategoryBreakdown({ overview }: Props) {
  const total =
    (overview?.pornCount ?? 0) +
    (overview?.hentaiCount ?? 0) +
    (overview?.sexyCount ?? 0)

  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-slate-50">
          Kategori Deteksi
        </CardTitle>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <p className="text-sm text-slate-500">Belum ada deteksi konten tidak aman.</p>
        ) : (
          <div className="space-y-4">
            {CATEGORIES.map(({ key, label, color }) => {
              const count = overview?.[key] ?? 0
              const pct = total > 0 ? Math.round((count / total) * 100) : 0
              const barWidth = total > 0 ? (count / total) * 100 : 0

              return (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={color}>
                        {label}
                      </Badge>
                      <span className="text-sm text-slate-400">
                        {count.toLocaleString("id-ID")} deteksi
                      </span>
                    </div>
                    <span className="text-sm font-medium text-slate-300">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        key === "pornCount"
                          ? "bg-red-500"
                          : key === "hentaiCount"
                            ? "bg-purple-500"
                            : "bg-amber-500"
                      }`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
