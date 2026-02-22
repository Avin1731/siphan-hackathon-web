"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Session } from "@/types/backend"

interface Props {
  sessions: Session[]
}

function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(iso))
}

function formatDuration(start: string, end: string | null): string {
  if (!end) return "—"
  const ms = new Date(end).getTime() - new Date(start).getTime()
  const minutes = Math.floor(ms / 60_000)
  if (minutes < 60) return `${minutes} menit`
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  return `${hours}j ${remainingMinutes}m`
}

export function SessionHistory({ sessions }: Props) {
  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-slate-50">
          Riwayat Sesi
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sessions.length === 0 ? (
          <p className="text-sm text-slate-500 py-4 text-center">
            Belum ada riwayat sesi.
          </p>
        ) : (
          <div className="max-h-[400px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 hover:bg-transparent">
                  <TableHead className="text-slate-400">Mulai</TableHead>
                  <TableHead className="text-slate-400">Selesai</TableHead>
                  <TableHead className="text-slate-400">Durasi</TableHead>
                  <TableHead className="text-slate-400 text-right">Halaman</TableHead>
                  <TableHead className="text-slate-400 text-right">Tidak Aman</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((s) => (
                  <TableRow key={s.id} className="border-slate-800">
                    <TableCell className="text-slate-300 text-xs whitespace-nowrap">
                      {formatTime(s.started_at)}
                    </TableCell>
                    <TableCell className="text-xs whitespace-nowrap">
                      {s.is_active || !s.ended_at ? (
                        <Badge
                          variant="outline"
                          className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                        >
                          Aktif
                        </Badge>
                      ) : (
                        <span className="text-slate-400">
                          {formatTime(s.ended_at)}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-slate-400 text-sm">
                      {formatDuration(s.started_at, s.ended_at)}
                    </TableCell>
                    <TableCell className="text-slate-300 text-right font-mono">
                      {s.pages_count}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      <span className={s.unsafe_count > 0 ? "text-red-400" : "text-slate-500"}>
                        {s.unsafe_count}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
