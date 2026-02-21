"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"

export default function Template({
  children,
}: {
  children: ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ ease: "easeInOut", duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}
