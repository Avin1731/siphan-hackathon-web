"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronDown, ExternalLink } from "lucide-react"
import { TEAM_DATA, type TeamMember } from "@/constants/team"


function ContributorCard({ data, index }: { data: TeamMember; index: number }) {
  const [showDetail, setShowDetail] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      onClick={() => window.open(`https://github.com/${data.githubUsername}`, "_blank", "noopener,noreferrer")}
      className="flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-900 p-6 cursor-pointer hover:border-blue-500/50 transition-colors"
    >
      {/* Avatar + Role Badge */}
      <div className="relative flex flex-col items-center mb-7">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://github.com/${data.githubUsername}.png?size=200`}
          alt={`@${data.githubUsername}`}
          className="rounded-full w-24 h-24 object-cover"
          onError={(e) => {
            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.githubUsername)}&background=4f46e5&color=fff&size=200`
          }}
        />
        {/* Role badge overlapping bottom-center of avatar */}
        <span className="absolute -bottom-3 bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
          {data.badge}
        </span>
      </div>

      {/* Username + Role */}
      <div className="text-center mb-4">
        <span className="font-bold text-white text-sm">
          @{data.githubUsername}
        </span>
        <p className="text-indigo-400 text-sm font-medium mt-1">{data.roleTitle}</p>
      </div>

      {/* "Lihat Peran" toggle */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          setShowDetail((v) => !v)
        }}
        className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
      >
        Lihat Peran
        <ChevronDown
          className={`size-3.5 transition-transform duration-300 ${showDetail ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {showDetail && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full overflow-hidden mt-3"
          >
            <ul className="w-full space-y-1.5 rounded-lg border border-slate-700 bg-slate-800/50 p-3">
              {data.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                  <span className="mt-0.5 text-indigo-400">•</span>
                  {task}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function ContributorsPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24">
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-400">
            REFACTORY HACKATHON CAMPUS ROADSHOW
          </div>
          <h1 className="mb-4 text-4xl font-bold text-slate-50 sm:text-5xl">
            Tim Kontributor
          </h1>
          <p className="mx-auto max-w-xl text-slate-400">
            Proyek ini dibuat dalam rangka program{" "}
            <span className="font-semibold text-slate-200">Refactory Hackathon Campus Roadshow</span>
            {" "}— membangun solusi digital untuk kesejahteraan remaja Indonesia.
          </p>
          <div className="mt-6">
            <Button
              asChild
              variant="outline"
              className="gap-2 border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:text-blue-300 hover:border-blue-400 transition-colors"
            >
              <a href="https://hackathon.refactory.id/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" />
                Kunjungi Refactory Hackathon
              </a>
            </Button>
          </div>
        </motion.div>

        {/* 4-column contributor grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start"
        >
          {TEAM_DATA.map((member, i) => (
            <ContributorCard key={member.id} data={member} index={i} />
          ))}
        </motion.div>

        {/* Back link */}
        <div className="mt-12 text-center">
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
            ← Kembali ke Beranda
          </Link>
        </div>
        </div>
      </section>
    </div>
  )
}
