"use client"

import { useState, useCallback } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DailyStat } from "@/types/backend"

interface Props {
  dailyStats: DailyStat[]
}

const SERIES = [
  { key: "pages_scanned", label: "Halaman Dipindai", color: "#3b82f6" },
  { key: "images_analyzed", label: "Gambar Dianalisis", color: "#06b6d4" },
  { key: "unsafe_blocked", label: "Konten Diblokir", color: "#ef4444" },
  { key: "porn_count", label: "Porn", color: "#f87171" },
  { key: "hentai_count", label: "Hentai", color: "#a855f7" },
  { key: "sexy_count", label: "Sexy", color: "#f59e0b" },
] as const

export function DailyAnalyticsChart({ dailyStats }: Props) {
  const [hiddenSeries, setHiddenSeries] = useState<Set<string>>(
    new Set(["porn_count", "hentai_count", "sexy_count"])
  )

  const toggleSeries = useCallback(
    (dataKey: string) => {
      setHiddenSeries((prev) => {
        const next = new Set(prev)
        if (next.has(dataKey)) {
          next.delete(dataKey)
        } else {
          next.add(dataKey)
        }
        return next
      })
    },
    []
  )

  const data = dailyStats.map((d) => ({
    date: new Date(d.date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
    }),
    pages_scanned: d.pages_scanned,
    images_analyzed: d.images_analyzed,
    unsafe_blocked: d.unsafe_blocked,
    porn_count: d.porn_count,
    hentai_count: d.hentai_count,
    sexy_count: d.sexy_count,
  }))

  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-slate-50">
          Tren Harian (30 Hari)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            Belum ada data tren harian.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                dataKey="date"
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #1e293b",
                  borderRadius: "0.75rem",
                  color: "#f1f5f9",
                }}
                labelStyle={{ color: "#94a3b8" }}
              />
              <Legend
                onClick={(e) => {
                  if (typeof e.dataKey === "string") toggleSeries(e.dataKey)
                }}
                wrapperStyle={{ cursor: "pointer", fontSize: 12 }}
                formatter={(value, entry) => (
                  <span
                    style={{
                      color: hiddenSeries.has(entry.dataKey as string)
                        ? "#475569"
                        : "#94a3b8",
                      textDecoration: hiddenSeries.has(entry.dataKey as string)
                        ? "line-through"
                        : "none",
                    }}
                  >
                    {value}
                  </span>
                )}
              />
              {SERIES.map(({ key, label, color }) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={label}
                  stroke={color}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                  hide={hiddenSeries.has(key)}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
