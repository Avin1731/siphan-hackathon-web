"use client"

import { ReactNode } from "react"
import { Header } from "@/components/Header"

export function RootLayoutContent({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  )
}
