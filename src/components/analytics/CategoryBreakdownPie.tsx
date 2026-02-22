"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { StatsOverview } from "@/types/backend"

interface Props {
  overview: StatsOverview | null
}

const CATEGORIES = [
  { key: "pornCount" as const, label: "Porn", color: "#ef4444" },
  { key: "hentaiCount" as const, label: "Hentai", color: "#a855f7" },
  { key: "sexyCount" as const, label: "Sexy", color: "#f59e0b" },
]

export function CategoryBreakdownPie({ overview }: Props) {
  const data = CATEGORIES.map(({ key, label, color }) => ({
    name: label,
    value: overview?.[key] ?? 0,
    color,
  })).filter((d) => d.value > 0)

  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-slate-50">
          Distribusi Kategori
        </CardTitle>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            Belum ada data deteksi.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }: { name?: string; percent?: number }) =>
                  `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                labelLine={{ stroke: "#64748b" }}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #1e293b",
                  borderRadius: "0.75rem",
                  color: "#f1f5f9",
                }}
                formatter={(value) => [
                  `${(value as number).toLocaleString("id-ID")} deteksi`,
                  "",
                ]}
              />
              <Legend
                wrapperStyle={{ color: "#94a3b8", fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
