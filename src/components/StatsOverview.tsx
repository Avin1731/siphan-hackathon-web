import {
  AlertTriangle,
  Shield,
  ShieldCheck,
  Clock,
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Stat = {
  id: string
  value: number
  label: string
  unit?: string
  icon: string
  colorClass: string
}

type StatsOverviewProps = {
  stats: Stat[]
}

const iconMap = {
  AlertTriangle,
  Shield,
  ShieldCheck,
  Clock,
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const IconComponent = iconMap[stat.icon as keyof typeof iconMap]
        return (
          <Card
            key={stat.id}
            className="border-slate-800 bg-slate-900 hover:border-slate-700 transition-colors"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">
                {stat.label}
              </CardTitle>
              {IconComponent && (
                <IconComponent
                  className={`size-5 ${stat.colorClass}`}
                  aria-hidden="true"
                />
              )}
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-slate-50">
                {stat.value}
                {stat.unit && <span className="text-lg ml-1">{stat.unit}</span>}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}