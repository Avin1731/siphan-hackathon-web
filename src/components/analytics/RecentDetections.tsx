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
import type { RecentDetection } from "@/types/backend"

interface Props {
  detections: RecentDetection[]
}

const CATEGORY_STYLES: Record<string, string> = {
  Porn: "bg-red-500/20 text-red-400 border-red-500/30",
  Hentai: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Sexy: "bg-amber-500/20 text-amber-400 border-amber-500/30",
}

function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(iso))
}

export function RecentDetections({ detections }: Props) {
  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-slate-50">
          Deteksi Terbaru
        </CardTitle>
      </CardHeader>
      <CardContent>
        {detections.length === 0 ? (
          <p className="text-sm text-slate-500 py-4 text-center">
            Belum ada deteksi.
          </p>
        ) : (
          <div className="max-h-[400px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 hover:bg-transparent">
                  <TableHead className="text-slate-400">Kategori</TableHead>
                  <TableHead className="text-slate-400">Confidence</TableHead>
                  <TableHead className="text-slate-400">Domain</TableHead>
                  <TableHead className="text-slate-400">Tipe</TableHead>
                  <TableHead className="text-slate-400">Waktu</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detections.map((d, i) => (
                  <TableRow key={i} className="border-slate-800">
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          CATEGORY_STYLES[d.category] ??
                          "bg-slate-500/20 text-slate-400 border-slate-500/30"
                        }
                      >
                        {d.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-300 font-mono">
                      {(d.confidence * 100).toFixed(1)}%
                    </TableCell>
                    <TableCell className="text-slate-400 font-mono text-xs max-w-[200px] truncate">
                      {d.domain ?? "—"}
                    </TableCell>
                    <TableCell className="text-slate-400 text-sm">
                      {d.element_type ?? "—"}
                    </TableCell>
                    <TableCell className="text-slate-500 text-xs whitespace-nowrap">
                      {formatTime(d.detected_at)}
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
