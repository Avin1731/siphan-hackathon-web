"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Cpu,
  Lock,
  Pause,
  Zap,
  BarChart3,
  Shield,
  Chrome,
  ArrowRight,
  ChevronDown,
} from "lucide-react"
import { FAQ_ITEMS } from "@/constants/faq"

function FaqAccordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/50 transition-colors"
      >
        <span>{q}</span>
        <ChevronDown
          className={`size-4 shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <p className="border-t border-slate-800 px-5 py-4 text-sm text-slate-400">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const user = localStorage.getItem("siphan_user")
    setIsLoggedIn(!!user)
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 pt-20">

      {/* ── HERO ── */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center gap-8 px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <h1 className="max-w-4xl text-5xl font-bold text-slate-50 sm:text-6xl">
              SIPHAN: Sistem Pengendali Hawa Nafsu
            </h1>
            <p className="max-w-2xl text-lg text-slate-400 sm:text-xl">
              Ekstensi browser AI untuk harm reduction &amp; kesejahteraan digital remaja. 
              Deteksi konten NSFW secara real-time dengan privasi 100% lokal.
            </p>
          </motion.div>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="gap-2 bg-slate-50 text-slate-950 hover:scale-105 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-95 transition-all duration-200"
            >
              <Link href="/install">
                <Chrome className="size-5" />
                Tambahkan ke Chrome - Gratis
              </Link>
            </Button>
            {isLoggedIn && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="gap-2 border-slate-700 text-slate-50 hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-colors duration-200"
              >
                <Link href="/dashboard">
                  Lihat Dashboard
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* ── TENTANG PRODUK ── */}
      <motion.section
        id="tentang"
        className="px-6 py-20 sm:px-10 lg:px-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left: Text */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold text-slate-50 sm:text-4xl">
                Beri Ruang untuk Refleksi, Bukan Adiksi
              </h2>
              <p className="text-lg text-slate-400">
                SIPHAN tidak memata-matai Anda. Sistem kami memberikan &apos;cognitive pause&apos; 
                saat algoritma menyodorkan konten pemicu, berjalan mulus bahkan di laptop standar 
                berkat arsitektur multi-layer.
              </p>
              <p className="text-slate-400">
                Dengan teknologi Edge Computing terdepan, kami memastikan bahwa setiap keputusan 
                perlindungan terjadi lokal di perangkat Anda. Tidak ada aliran data, tidak ada 
                tracking, hanya kontrol diri yang diperkuat teknologi.
              </p>
            </div>

            {/* Right: Placeholder Illustration */}
            <div className="flex items-center justify-center">
              <div className="aspect-square w-full max-w-md rounded-2xl border-2 border-dashed border-slate-700 bg-slate-900/50 flex items-center justify-center hover:scale-[1.02] hover:-rotate-1 transition-transform duration-500 ease-out">
                <span className="text-center text-slate-500 text-sm">
                  ilustrasi teknologi AI<br />(placeholder)
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── FITUR UNGGULAN ── */}
      <motion.section
        id="fitur"
        className="px-6 py-20 sm:px-10 lg:px-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-50 sm:text-4xl">
              Fitur-Fitur Unggulan
            </h2>
            <p className="text-slate-400">
              Dirancang untuk kesejahteraan digital dengan teknologi terdepan
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="group cursor-pointer border-slate-800 bg-slate-900 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
                  <Cpu className="size-6 text-blue-500 group-hover:text-indigo-400 transition-colors duration-300" />
                </div>
                <CardTitle className="text-slate-50">AI Lokal Terkompresi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-400">
                  Model ringan di bawah 5MB, ramah spesifikasi rendah. Berjalan lancar di perangkat apa pun.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer border-slate-800 bg-slate-900 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10">
                  <Lock className="size-6 text-emerald-500 group-hover:text-indigo-400 transition-colors duration-300" />
                </div>
                <CardTitle className="text-slate-50">Privasi 100% Terjamin</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-400">
                  Pemrosesan Edge lokal, tanpa pengiriman data ke server. Data Anda tetap milik Anda.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer border-slate-800 bg-slate-900 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/10">
                  <Pause className="size-6 text-amber-500 group-hover:text-indigo-400 transition-colors duration-300" />
                </div>
                <CardTitle className="text-slate-50">Efek Jeda Kognitif</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-400">
                  Otomatis blur konten untuk menginterupsi impulsif &amp; mendorong refleksi diri.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer border-slate-800 bg-slate-900 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10">
                  <Zap className="size-6 text-purple-500 group-hover:text-indigo-400 transition-colors duration-300" />
                </div>
                <CardTitle className="text-slate-50">Performa Anti-Lag</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-400">
                  Berjalan di Web Workers &amp; memprioritaskan Viewport. Pengalaman tanpa hambatan.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer border-slate-800 bg-slate-900 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10">
                  <BarChart3 className="size-6 text-cyan-500 group-hover:text-indigo-400 transition-colors duration-300" />
                </div>
                <CardTitle className="text-slate-50">Analitik Pribadi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-400">
                  Pantau progres kesejahteraan digital secara anonim. Lihat pola &amp; tingkat kesadaran diri.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer border-slate-800 bg-slate-900 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10">
                  <Shield className="size-6 text-red-500 group-hover:text-indigo-400 transition-colors duration-300" />
                </div>
                <CardTitle className="text-slate-50">Proteksi Real-time</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-400">
                  Otomatis menyensor konten di ruang publik maupun privat. Perlindungan 24/7.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.section>

      {/* ── DUKUNG VISI ── */}
      <motion.section
        className="px-6 py-20 sm:px-10 lg:px-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-slate-900 px-8 py-12 text-center sm:px-12 sm:py-16 lg:px-16">
            <h2 className="mb-4 text-3xl font-bold text-slate-50 sm:text-4xl">
              Dukung Visi Harm Reduction
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-400">
              SIPHAN adalah inisiatif non-profit untuk kesejahteraan digital remaja.
              Bantu kami terus memberikan tools gratis dengan mendukung pengembangan berkelanjutan.
            </p>
            <Button
              asChild
              size="lg"
              className="gap-2 bg-slate-50 text-slate-950 hover:scale-105 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-95 transition-all duration-200"
            >
              <Link href="/contributors">
                Dukung SIPHAN
                <ArrowRight className="size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* ── FAQ ── */}
      <motion.section
        id="faq"
        className="px-6 py-20 sm:px-10 lg:px-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-50 sm:text-4xl">
              Pertanyaan Umum
            </h2>
            <p className="text-slate-400">Temukan jawaban atas pertanyaan yang sering ditanyakan</p>
          </div>
          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, i) => (
              <FaqAccordion key={i} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-800 px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-slate-50">Informasi</h3>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><Link href="/#tentang" className="hover:text-slate-200 transition-colors">Tentang SIPHAN</Link></li>
                <li><Link href="/#fitur" className="hover:text-slate-200 transition-colors">Fitur</Link></li>
                <li><Link href="/contributors" className="hover:text-slate-200 transition-colors">Kontributor</Link></li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-slate-50">Legal</h3>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><Link href="/privacy" className="hover:text-slate-200 transition-colors">Kebijakan Privasi</Link></li>
                <li><Link href="/terms" className="hover:text-slate-200 transition-colors">Syarat &amp; Ketentuan</Link></li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-slate-50">Dukungan</h3>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><Link href="/#faq" className="hover:text-slate-200 transition-colors">FAQ</Link></li>
                <li><Link href="/install" className="hover:text-slate-200 transition-colors">Unduhan</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
            <p>&copy; 2026 SIPHAN. Dikembangkan untuk kesejahteraan digital remaja Indonesia.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
