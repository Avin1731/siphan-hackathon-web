"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TopDomain } from "@/types/backend"

interface Props {
  topDomains: TopDomain[]
}

export function DomainRanking({ topDomains }: Props) {
  const data = topDomains.slice(0, 10).map((d) => ({
    domain: d.domain.length > 25 ? d.domain.slice(0, 22) + "..." : d.domain,
    fullDomain: d.domain,
    deteksi: d.count,
  }))

  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-slate-50">
          Top Domain Terdeteksi
        </CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">
            Belum ada data domain.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={Math.max(250, data.length * 40)}>
            <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis
                type="number"
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
              />
              <YAxis
                type="category"
                dataKey="domain"
                stroke="#64748b"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                width={160}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #1e293b",
                  borderRadius: "0.75rem",
                  color: "#f1f5f9",
                }}
                formatter={(value) => [
                  `${(value as number).toLocaleString("id-ID")} deteksi`,
                  "Jumlah",
                ]}
                labelFormatter={(label, payload) => {
                  const item = payload?.[0]?.payload as { fullDomain?: string } | undefined
                  return item?.fullDomain ?? label
                }}
              />
              <Bar dataKey="deteksi" fill="#6366f1" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
