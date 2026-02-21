import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

type Log = {
  id: string
  url: string
  status: "blocked" | "warned" | "allowed"
  timestamp: string
  category: string
}

type HistoryTableProps = {
  logs: Log[]
}

function formatTimestamp(timestamp: string) {
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return timestamp
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date)
}

function getStatusBadge(status: "blocked" | "warned" | "allowed") {
  const config = {
    blocked: {
      label: "Blocked",
      className: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
      icon: AlertTriangle,
    },
    warned: {
      label: "Warned",
      className: "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20",
      icon: AlertCircle,
    },
    allowed: {
      label: "Allowed",
      className: "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20",
      icon: CheckCircle2,
    },
  }

  const { label, className, icon: Icon } = config[status]
  return { label, className, Icon }
}

export function HistoryTable({ logs }: HistoryTableProps) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-slate-800 hover:bg-slate-800/50">
            <TableHead className="text-slate-400 font-semibold">Status</TableHead>
            <TableHead className="text-slate-400 font-semibold">URL</TableHead>
            <TableHead className="text-slate-400 font-semibold">Category</TableHead>
            <TableHead className="text-slate-400 font-semibold text-right">Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-slate-400 text-center py-8"
              >
                No activity recorded.
              </TableCell>
            </TableRow>
          ) : (
            logs.map((log) => {
              const { label, className, Icon } = getStatusBadge(log.status)
              return (
                <TableRow
                  key={log.id}
                  className="border-slate-800 hover:bg-slate-800/50 transition-colors"
                >
                  <TableCell className="py-4">
                    <Badge className={className}>
                      <Icon className="size-3 mr-1" aria-hidden="true" />
                      {label}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs text-slate-50 font-mono text-sm">
                    <div className="flex items-center gap-2">
                      <span className="truncate">{log.url}</span>
                      <ExternalLink className="size-3 text-slate-500 flex-shrink-0" />
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-400 text-sm">
                    {log.category}
                  </TableCell>
                  <TableCell className="text-slate-400 text-sm text-right">
                    {formatTimestamp(log.timestamp)}
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}