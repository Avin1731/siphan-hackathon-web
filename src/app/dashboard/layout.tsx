import { ReactNode } from "react"
import { Sidebar } from "@/components/Sidebar"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <main className="ml-64 min-h-screen bg-slate-950 text-white">
        {children}
      </main>
    </div>
  )
}
