"use client"

import { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"

/** Routes (or prefixes) where the global Guest Header & Footer are hidden */
const GUEST_LAYOUT_EXCLUDED = ["/login", "/dashboard", "/profile"]

export function RootLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const showGuestLayout = !GUEST_LAYOUT_EXCLUDED.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  )

  return (
    <>
      {showGuestLayout && <Header />}
      {children}
      {showGuestLayout && <Footer />}
    </>
  )
}

